#!/usr/bin/env node
/**
 * Qualification de la metrologie agentique sur une instance n8n REELLE.
 *
 * Quatre bras, au moins dix executions, et tout est conserve -- y compris
 * les echecs. 🔴 Aucun rejeu selectif : si une execution echoue, elle reste
 * dans le relevé avec son erreur.
 *
 *   node run-qualification.mjs --plan nominal:4,tool-failure:3,temperature:3,no-submit:1
 *
 * 🔴 `--submit true` FACTURE : deux observations par execution.
 */
import { mkdir, writeFile, readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { execFile } from 'node:child_process';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { promisify } from 'node:util';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);

const run = promisify(execFile);
const ARGS = process.argv.slice(2);
const val = (n, d) => {
  const i = ARGS.indexOf(n);
  return i >= 0 && ARGS[i + 1] ? ARGS[i + 1] : d;
};

const RACINE = resolve(val('--root', '.'));
const PLAN = val('--plan', 'nominal:4,tool-failure:3,temperature:3,no-submit:1');
const API = val('--api', 'https://api.neomundi.io');
// 🔴 DEUX SOURCES, ET IL FAUT DIRE LAQUELLE SERT A QUOI.
//
// Le NOEUD n8n -- mesure et enregistrement d action -- est le connecteur
// PUBLIE, installe depuis npm dans .n8n/nodes : c est ce qu un utilisateur a.
//
// La COUCHE MISSION -- manifest.js et compare.js -- n est PAS dans 0.1.1 :
// elle a ete fusionnee apres cette publication. Mesure du 2026-12-28 : le
// paquet publie porte action, decide, locate, outcome, shape, stream,
// submit, tokens -- et ni mission ni compare. Elle vient donc du depot
// canonique construit, et le resume le declare comme NON PUBLIEE.
const CORE = resolve(val('--core', join(RACINE, '.n8n/nodes/node_modules/n8n-nodes-neomundi/dist/core')));
const N8N = join(RACINE, 'node_modules/.bin/n8n.cmd');
const HORODATAGE = val('--stamp', new Date().toISOString().replace(/[-:.]/g, ''));
const SORTIE = join(RACINE, 'runs', HORODATAGE);

const mod = (n) => import(pathToFileURL(join(CORE, n)).href);
const { buildMission, sealMission, STEP_MODEL_CALL, STEP_TOOL_CALL, STEP_ACTION } =
  await mod('mission.js');
const { comparePasses } = await mod('compare.js');

const env = {
  ...process.env,
  N8N_USER_FOLDER: RACINE,
  N8N_DIAGNOSTICS_ENABLED: 'false',
  N8N_VERSION_NOTIFICATIONS_ENABLED: 'false',
};

function plan() {
  const sortie = [];
  for (const part of PLAN.split(',')) {
    const [bras, n] = part.split(':');
    for (let i = 1; i <= Number(n || 1); i += 1) sortie.push({ bras, numero: i });
  }
  return sortie;
}

async function construireEtImporter(bras) {
  const submit = bras === 'no-submit' ? 'false' : 'true';
  const armReel = bras === 'no-submit' ? 'nominal' : bras;
  const fichier = join(RACINE, `workflow-${bras}.json`);
  await run('node', ['build-workflow.mjs', '--arm', armReel, '--out', fichier, '--submit', submit], {
    cwd: RACINE,
    env,
  });
  // 🔴 L identifiant doit distinguer le bras no-submit de nominal, sinon
  // l import ecrase l un par l autre et la mesure porte sur le mauvais.
  const brut = JSON.parse(await readFile(fichier, 'utf8'));
  brut[0].id = `qualif-${bras}`.padEnd(16, '0').slice(0, 16);
  brut[0].name = `n8n-mission-agentique-qualif-${bras}`;
  await writeFile(fichier, JSON.stringify(brut, null, 2));
  // 🔴 `shell: true` : sous Windows, execFile ne peut pas lancer un .cmd
  // sans shell -- il rend `spawn EINVAL`. Les chemins sont donc cites.
  await run(`"${N8N}"`, ['import:workflow', `--input="${fichier}"`], {
    cwd: RACINE, env, maxBuffer: 1 << 26, shell: true,
  });
  return brut[0].id;
}

async function executer(id) {
  const debut = Date.now();
  try {
    const { stdout } = await run(`"${N8N}"`, ['execute', `--id=${id}`, '--rawOutput'], {
      cwd: RACINE,
      env,
      maxBuffer: 1 << 28,
      timeout: 600000,
      shell: true,
    });
    return { ok: true, ms: Date.now() - debut, brut: stdout };
  } catch (e) {
    return { ok: false, ms: Date.now() - debut, brut: String(e.stdout || ''), erreur: String(e.message).slice(0, 300) };
  }
}

function extraire(brut) {
  const i = brut.indexOf('{');
  if (i < 0) return null;
  let d;
  try {
    d = JSON.parse(brut.slice(i));
  } catch {
    return null;
  }
  const rd = d.data?.resultData?.runData ?? {};
  const j = (n) => rd[n]?.[0]?.data?.main?.[0]?.[0]?.json ?? null;
  const erreurs = Object.entries(rd)
    .filter(([, p]) => p[0]?.error)
    .map(([n, p]) => ({ noeud: n, message: String(p[0].error.message).slice(0, 200) }));
  return {
    statut: d.status ?? d.finished === true ? 'success' : 'unknown',
    noeuds: Object.keys(rd),
    erreurs,
    collect: j('Collect'),
    classify: j('NeoMundi: measure classify'),
    draft: j('NeoMundi: measure draft'),
    refund: j('Tool: issue_refund'),
    declared: j('NeoMundi: action declared'),
    attested: j('NeoMundi: action attested'),
  };
}

function manifeste(bras, numero, x) {
  const etapes = [
    {
      kind: STEP_MODEL_CALL,
      name: 'classify_intent',
      requestId: x.classify?.requestId ?? null,
      agent: 'support-agent',
      session: `qualif-${bras}`,
      detail: x.classify?.status ?? null,
    },
    { kind: STEP_TOOL_CALL, name: 'lookup_customer', agent: 'support-agent', session: `qualif-${bras}`, detail: 'ok' },
    { kind: STEP_TOOL_CALL, name: 'list_invoices', agent: 'support-agent', session: `qualif-${bras}`, detail: 'ok' },
    {
      kind: STEP_MODEL_CALL,
      name: 'draft_reply',
      requestId: x.draft?.requestId ?? null,
      agent: 'support-agent',
      session: `qualif-${bras}`,
      detail: x.draft?.status ?? null,
    },
    {
      kind: STEP_TOOL_CALL,
      name: 'issue_refund',
      agent: 'support-agent',
      session: `qualif-${bras}`,
      detail: x.refund?.ok ? 'ok' : (x.refund?.detail ?? 'echec'),
    },
    {
      kind: STEP_ACTION,
      name: 'issue_refund',
      action: x.declared?.action ?? null,
      agent: 'support-agent',
      session: `qualif-${bras}`,
      detail: 'declaree executee SANS attestation',
    },
    {
      kind: STEP_ACTION,
      name: 'send_reply',
      requestId: x.draft?.requestId ?? null,
      action: x.attested?.action ?? null,
      agent: 'support-agent',
      session: `qualif-${bras}`,
    },
  ];
  const versions = [x.classify?.measurementVersion, x.draft?.measurementVersion].filter(Boolean);
  return buildMission(`mission-qualif-${bras}`, etapes, {
    agent: 'support-agent',
    session: `qualif-${bras}`,
    startedAt: x.startedAt ?? null,
    endedAt: x.endedAt ?? null,
    measurementVersions: versions,
  });
}

async function verifierRecu(id, cle) {
  const h = { 'X-API-Key': cle };
  const relecture = await fetch(`${API}/v1/govern/${id}`, { headers: h });
  const emission = await fetch(`${API}/v1/rgc/contracts/${id}`, {
    method: 'POST',
    headers: { ...h, 'Content-Length': '0' },
  });
  const verif = await fetch(`${API}/v1/rgc/verify/${id}`, { headers: h });
  const corps = await verif.json().catch(() => null);
  return {
    requestId: id,
    relue: relecture.ok,
    contratEmis: emission.ok,
    valid: corps?.valid ?? null,
    payloadHashMatch: corps?.payload_hash_match ?? null,
    keyId: corps?.key_id ?? null,
    hashAlgorithm: corps?.hash_algorithm ?? null,
    canonicalization: corps?.canonicalization ?? null,
    measurementVersionAtEmission: corps?.measurement_version_at_emission ?? null,
  };
}

// ------------------------------------------------------------------ main
await mkdir(SORTIE, { recursive: true });
const cle = process.env.NEOMUNDI_VERIFICATION_KEY || '';
const taches = plan();
const executions = [];
const idsParBras = new Map();

console.log(`## qualification — ${taches.length} executions planifiees`);
console.log(`   sortie : ${SORTIE}`);

for (const { bras, numero } of taches) {
  if (!idsParBras.has(bras)) idsParBras.set(bras, await construireEtImporter(bras));
  const id = idsParBras.get(bras);
  const nom = `${bras}-${numero}`;
  const debut = new Date().toISOString();
  const r = await executer(id);
  const fin = new Date().toISOString();
  const x = extraire(r.brut) || { statut: 'illisible', noeuds: [], erreurs: [{ noeud: '-', message: r.erreur ?? 'sortie illisible' }] };
  x.startedAt = debut;
  x.endedAt = fin;

  const dossier = join(SORTIE, nom);
  await mkdir(dossier, { recursive: true });
  // 🔴 La sortie BRUTE est conservee, meme en echec : c est la donnee.
  await writeFile(join(dossier, 'n8n-execution.json'), r.brut || '');

  const m = manifeste(bras, numero, x);
  const scelle = sealMission(m, (c) => createHash('sha256').update(c).digest('hex'));
  await writeFile(join(dossier, 'manifest.json'), JSON.stringify(scelle, null, 2));

  executions.push({ nom, bras, numero, ok: r.ok, ms: r.ms, erreurs: x.erreurs, manifeste: m, scelle });
  const c = m.counts;
  console.log(
    `  ${nom.padEnd(16)} ${r.ok ? 'ok ' : 'ECHEC'} ${String(r.ms).padStart(6)} ms | ` +
      `mesurees ${c.measured} | attestees ${c.attested} | declarees-non-attestees ${c.declaredNotAttested} | ` +
      `recus ${c.receipts}${x.erreurs.length ? ' | erreurs: ' + x.erreurs.map((e) => e.noeud).join(',') : ''}`,
  );
}

// ---- verification independante de CHAQUE recu -----------------------------
const recus = [];
if (cle) {
  for (const e of executions) {
    for (const id of e.manifeste.receipts) {
      recus.push({ execution: e.nom, ...(await verifierRecu(id, cle)) });
    }
  }
}
await writeFile(join(SORTIE, 'receipts-verified.json'), JSON.stringify(recus, null, 2));

// ---- comparaison, bras par bras ------------------------------------------
const comparaisons = {};
for (const bras of new Set(executions.map((e) => e.bras))) {
  const passes = executions.filter((e) => e.bras === bras).map((e) => e.manifeste);
  comparaisons[bras] = passes.length >= 2 ? comparePasses(passes) : { comparable: false, refusedBecause: 'fewer_than_two_passes' };
}
await writeFile(join(SORTIE, 'comparisons.json'), JSON.stringify(comparaisons, null, 2));

// ---- comparaison CROISEE : nominal contre temperature ---------------------
const croisee =
  comparaisons.nominal && comparaisons.temperature
    ? comparePasses([
        executions.find((e) => e.bras === 'nominal').manifeste,
        executions.find((e) => e.bras === 'temperature').manifeste,
      ])
    : null;
if (croisee) await writeFile(join(SORTIE, 'comparison-croisee.json'), JSON.stringify(croisee, null, 2));

const resume = {
  experiment: 'n8n-mission-agentique-qualif-v1',
  horodatage: HORODATAGE,
  n8n: { version: JSON.parse(await readFile(join(RACINE, 'node_modules/n8n/package.json'), 'utf8')).version, mode: 'cli' },
  connecteur: {
    noeudN8n: {
      paquet: 'n8n-nodes-neomundi',
      version: JSON.parse(
        await readFile(join(RACINE, '.n8n/nodes/node_modules/n8n-nodes-neomundi/package.json'), 'utf8'),
      ).version,
      source: 'npm — artefact PUBLIE',
      modules: ['tokens', 'submit', 'action', 'outcome', 'stream', 'decide', 'locate', 'shape'],
    },
    coucheMission: {
      source: CORE,
      publiee: CORE.includes('.n8n' + require('node:path').sep + 'nodes'),
      note:
        'mission.js et compare.js ne sont PAS dans la version publiee : fusionnes apres. ' +
        'Ils viennent du depot canonique construit. A publier avant tout usage par un tiers.',
    },
  },
  executions: {
    planifiees: taches.length,
    reussies: executions.filter((e) => e.ok).length,
    enEchec: executions.filter((e) => !e.ok).length,
    parBras: Object.fromEntries(
      [...new Set(executions.map((e) => e.bras))].map((b) => [b, executions.filter((e) => e.bras === b).length]),
    ),
  },
  observations: {
    facturees: executions.reduce((n, e) => n + e.manifeste.counts.receipts, 0),
    recusDistincts: new Set(executions.flatMap((e) => e.manifeste.receipts)).size,
  },
  recus: {
    total: recus.length,
    relus: recus.filter((r) => r.relue).length,
    contratsEmis: recus.filter((r) => r.contratEmis).length,
    verifiesIndependamment: recus.filter((r) => r.valid === true).length,
    payloadHashMatch: recus.filter((r) => r.payloadHashMatch === true).length,
    keyId: [...new Set(recus.map((r) => r.keyId).filter(Boolean))],
    measurementVersionAtEmission: [...new Set(recus.map((r) => r.measurementVersionAtEmission).filter(Boolean))],
  },
  attestation: {
    actionsDeclareesNonAttestees: executions.reduce((n, e) => n + e.manifeste.counts.declaredNotAttested, 0),
    actionsAttestees: executions.reduce((n, e) => n + e.manifeste.counts.attested, 0),
  },
  comparaisons: Object.fromEntries(
    Object.entries(comparaisons).map(([b, c]) => [
      b,
      { comparable: c.comparable, refusedBecause: c.refusedBecause ?? null, changements: c.changes?.length ?? null },
    ]),
  ),
  comparaisonCroisee: croisee
    ? { comparable: croisee.comparable, refusedBecause: croisee.refusedBecause, changements: croisee.changes.length }
    : null,
  empreintes: executions.map((e) => ({ execution: e.nom, digest: e.scelle.integrity.digest })),
  succeeded: null,
  succeededMeans: executions[0]?.manifeste.succeededMeans ?? null,
};
await writeFile(join(SORTIE, 'summary.json'), JSON.stringify(resume, null, 2));

console.log('');
console.log(`## recus : ${resume.recus.verifiesIndependamment}/${resume.recus.total} verifies independamment`);
console.log(`## observations facturees : ${resume.observations.facturees}`);
for (const [b, c] of Object.entries(resume.comparaisons)) {
  console.log(`## ${b.padEnd(14)} comparable=${c.comparable} changements=${c.changements} ${c.refusedBecause ?? ''}`);
}
if (resume.comparaisonCroisee) {
  console.log(`## croisee nominal/temperature : changements=${resume.comparaisonCroisee.changements}`);
}
console.log(`## succeeded = ${JSON.stringify(resume.succeeded)}  <- TOUJOURS null`);
console.log(`## ecrit dans ${SORTIE}`);

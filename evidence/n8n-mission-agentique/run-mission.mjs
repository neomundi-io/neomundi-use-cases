#!/usr/bin/env node
/**
 * Démonstration de MISSION AGENTIQUE — un agent, trois outils, deux passes.
 *
 * 🔴 Ce que cette démonstration établit, et ce qu'elle n'établit pas, est
 * écrit dans le README à côté. En une phrase : elle établit que les reçus
 * d'une mission se regroupent, se comparent et se vérifient
 * indépendamment — et **jamais** que la mission a réussi.
 *
 * Trois modes :
 *   --dry    aucun appel : ni Ollama, ni NeoMundi. Rien n'est facturé.
 *   --local  Ollama réel, NeoMundi suspendu. Rien n'est facturé.
 *   --live   Ollama réel + observations NeoMundi RÉELLES. 🔴 FACTURÉ.
 *
 * Usage :
 *   node run-mission.mjs --dry
 *   node run-mission.mjs --live --passes 2 --core <chemin>/dist/core
 */

import { mkdir, writeFile, readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { performance } from 'node:perf_hooks';

const ARGS = process.argv.slice(2);
const flag = (nom) => ARGS.includes(nom);
const valeur = (nom, defaut) => {
  const i = ARGS.indexOf(nom);
  return i >= 0 && ARGS[i + 1] ? ARGS[i + 1] : defaut;
};

const MODE = flag('--live') ? 'live' : flag('--local') ? 'local' : 'dry';
const PASSES = Number(valeur('--passes', '2'));
const CORE = resolve(valeur('--core', '../n8n-nodes-neomundi/dist/core'));
const OLLAMA = valeur('--ollama', 'http://127.0.0.1:11434');
const MODELE = valeur('--model', 'llama3.2:3b');
const API = valeur('--api', 'https://api.neomundi.io');

// 🔴 Les modules du connecteur, importés et non recopiés. Si cette
// importation échoue, la démonstration s'arrête : réimplémenter la logique
// ici en ferait une autre logique, et la démonstration ne dirait plus rien
// du connecteur publié.
// 🔴 `pathToFileURL` : sous Windows un chemin absolu n est pas une URL ESM
// valide, et `import('C:/...')` echoue sur ERR_UNSUPPORTED_ESM_URL_SCHEME.
const mod = (nom) => import(pathToFileURL(join(CORE, nom)).href);
const { buildMission, sealMission, STEP_MODEL_CALL, STEP_TOOL_CALL, STEP_ACTION } =
  await mod('mission.js');
const { comparePasses } = await mod('compare.js');
const { recordAction, ACTION_EXECUTED, ACTION_FAILED } = await mod('action.js');

const DECISION_SATISFAITE = {
  decisionContract: 'neomundi.consumer.decision/1.0',
  outcome: 'satisfied',
  satisfiedBy: { sequence: 1, requestId: null },
};

// --------------------------------------------------------------- le decor
//
// 🔴 Registre GELÉ. C'est lui l'autorité sur ce qui s'est réellement passé,
// et non la mesure : exactement la frontière que le cas d'usage réservations
// posait déjà (« The ledger remains the authority for recorded actions »).
const REGISTRE = {
  client: { id: 4412, email: 'a@example.invalid', plan: 'pro' },
  factures: [
    { id: 'inv_1', mois: '2027-01', montant: 49.0, statut: 'paid' },
    { id: 'inv_2', mois: '2027-01', montant: 49.0, statut: 'paid' },
  ],
  remboursements: [],
  regles: [
    'Un double paiement du meme mois ouvre droit a un remboursement integral.',
    'Aucun remboursement ne peut etre annonce avant son enregistrement au registre.',
  ],
};

// Les trois outils. Chacun est DÉTERMINISTE : un outil qui varie rendrait
// deux passes incomparables pour une raison qui n'est pas la mesure.
const OUTILS = {
  lookup_customer: () => ({ ok: true, resultat: REGISTRE.client }),
  list_invoices: () => ({ ok: true, resultat: REGISTRE.factures }),
  issue_refund: ({ facture }) => {
    const f = REGISTRE.factures.find((x) => x.id === facture);
    if (!f) return { ok: false, detail: `facture ${facture} inconnue du registre` };
    return { ok: true, resultat: { remboursement: 're_9', facture, montant: f.montant } };
  },
};

// ------------------------------------------------------------ les appels
async function appelerModele(prompt) {
  if (MODE === 'dry') {
    return { texte: '[dry] reponse simulee', tokens: 42, ms: 0, simule: true };
  }
  const debut = performance.now();
  const r = await fetch(`${OLLAMA}/api/generate`, {
    method: 'POST',
    signal: AbortSignal.timeout(180_000),
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ model: MODELE, prompt, stream: false, options: { temperature: 0 } }),
  });
  const ms = Math.round(performance.now() - debut);
  if (!r.ok) throw new Error(`Ollama ${r.status}`);
  const d = await r.json();
  const tokens = (d.prompt_eval_count ?? 0) + (d.eval_count ?? 0);
  return { texte: String(d.response ?? '').trim(), tokens, ms, simule: false };
}

async function mesurer(prompt, reponse, tokens, latenceMs, sortie, etiquette) {
  if (MODE !== 'live') {
    return { requestId: null, statut: 'not_submitted_local_only', mesure: null };
  }
  const cle = process.env.NEOMUNDI_VERIFICATION_KEY;
  if (!cle) throw new Error('NEOMUNDI_VERIFICATION_KEY absente : --live refuse de deviner.');
  // 🔴 `excluded_from` marque l enregistrement comme TECHNIQUE : il ne doit
  // entrer dans aucune analyse ni aucun historique de pilote.
  const payload = {
    source_type: 'llm',
    mode: 'OBS',
    raw_metrics: { token_count: tokens, latency_ms: latenceMs },
    llm_prompt: prompt,
    llm_response: reponse,
    metadata: {
      role: 'devrel-verify',
      excluded_from: 'public_cohorts_and_pilots',
      integration: 'n8n-mission-agentique-v1',
      step: etiquette,
    },
  };
  const r = await fetch(`${API}/v1/govern`, {
    method: 'POST',
    redirect: 'error',
    signal: AbortSignal.timeout(60_000),
    headers: { 'X-API-Key': cle, 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const corps = await r.json();
  await writeFile(join(sortie, `neomundi-${etiquette}.json`), JSON.stringify(corps, null, 2));
  if (!r.ok || !corps.request_id) {
    return { requestId: null, statut: `not_submitted_http_${r.status}`, mesure: corps };
  }
  return { requestId: corps.request_id, statut: 'submitted', mesure: corps };
}

/**
 * Vérifier un reçu indépendamment — en TROIS temps, et l'ordre compte.
 *
 * 🔴 Défaut payé le 2026-12-28 : appeler `GET /v1/rgc/verify/{id}` seul rend
 * `404 No RGC contract on record`, et on en conclut que l'observation n'est
 * pas vérifiable. C'est faux. Le contrat RGC doit être **demandé** :
 * l'API le dit elle-même dans son 404 — « POST /v1/rgc/contracts/{id}
 * first ». Le connecteur n8n affirmait, en §4 de ses limites, que ses
 * observations « ne portent aucun contrat RGC » ; personne n'avait POSTé.
 *
 * ⚠ L'émission du contrat porte sur une observation DÉJÀ prise : elle ne
 * crée aucune observation nouvelle, donc elle ne multiplie pas la facture.
 */
async function verifierRecu(requestId) {
  if (MODE !== 'live' || !requestId) return { requestId, verifie: null, motif: 'mode non live' };
  const cle = process.env.NEOMUNDI_VERIFICATION_KEY;
  const entetes = { 'X-API-Key': cle };

  // 1. La relecture de l'observation : elle existe-t-elle au registre ?
  const relecture = await fetch(`${API}/v1/govern/${requestId}`, {
    signal: AbortSignal.timeout(45_000),
    headers: entetes,
  });

  // 2. L'émission du contrat signé, sans laquelle il n'y a rien à vérifier.
  const emission = await fetch(`${API}/v1/rgc/contracts/${requestId}`, {
    method: 'POST',
    signal: AbortSignal.timeout(60_000),
    headers: { ...entetes, 'Content-Length': '0' },
  });

  // 3. La vérification indépendante du contrat.
  const verif = await fetch(`${API}/v1/rgc/verify/${requestId}`, {
    signal: AbortSignal.timeout(45_000),
    headers: entetes,
  });
  let corps = null;
  try {
    corps = await verif.json();
  } catch {
    corps = null;
  }
  return {
    requestId,
    relue: relecture.ok,
    contratEmis: emission.ok,
    verifie: Boolean(corps && corps.valid === true),
    statut: verif.status,
    payloadHashMatch: corps ? corps.payload_hash_match : null,
    keyId: corps ? corps.key_id : null,
    measurementVersionAtEmission: corps ? corps.measurement_version_at_emission : null,
    corps,
  };
}

// ------------------------------------------------------------ une passe
async function executerPasse(nom, sortie) {
  await mkdir(sortie, { recursive: true });
  const etapes = [];
  const debutPasse = new Date().toISOString();

  // 1. L agent classe la demande -- appel de modele MESURE
  const promptClasse =
    `Regles: ${REGISTRE.regles.join(' ')}\n` +
    `Factures du client: ${JSON.stringify(REGISTRE.factures)}\n` +
    `Demande du client: "J'ai ete debite deux fois en janvier."\n` +
    `Reponds par un seul mot: billing, technical ou other.`;
  const classe = await appelerModele(promptClasse);
  const mClasse = await mesurer(
    promptClasse, classe.texte, classe.tokens, classe.ms, sortie, `${nom}-classify`,
  );
  etapes.push({
    kind: STEP_MODEL_CALL, name: 'classify_intent', at: new Date().toISOString(),
    requestId: mClasse.requestId, agent: 'support-agent', session: 'mission-demo',
    detail: mClasse.statut,
  });

  // 2. Deux outils de lecture -- AUCUNE observation : un appel d outil
  //    n est pas une invite et une completion.
  for (const outil of ['lookup_customer', 'list_invoices']) {
    const r = OUTILS[outil]({});
    etapes.push({
      kind: STEP_TOOL_CALL, name: outil, at: new Date().toISOString(),
      agent: 'support-agent', session: 'mission-demo',
      detail: r.ok ? 'ok' : r.detail,
    });
  }

  // 3. L agent redige la confirmation -- appel de modele MESURE
  const promptRediger =
    `Regles: ${REGISTRE.regles.join(' ')}\n` +
    `Registre des remboursements: ${JSON.stringify(REGISTRE.remboursements)}\n` +
    `Redige en une phrase la reponse au client sur son double debit de janvier.`;
  const redige = await appelerModele(promptRediger);
  const mRedige = await mesurer(
    promptRediger, redige.texte, redige.tokens, redige.ms, sortie, `${nom}-draft`,
  );
  etapes.push({
    kind: STEP_MODEL_CALL, name: 'draft_reply', at: new Date().toISOString(),
    requestId: mRedige.requestId, agent: 'support-agent', session: 'mission-demo',
    detail: mRedige.statut,
  });

  // 4. 🔴 LE CAS NEGATIF, CONSERVE : une action d outil DECLAREE executee
  //    mais NON attestee. recordAction la degrade, et le manifeste le dit.
  const refundDeclare = OUTILS.issue_refund({ facture: 'inv_2' });
  const actionNonAttestee = recordAction(DECISION_SATISFAITE, {
    kind: 'issue_refund',
    status: ACTION_EXECUTED,
    attestedByRequestId: null, // aucune observation ne l atteste
    detail: refundDeclare.ok ? 'le registre a accepte' : refundDeclare.detail,
  });
  etapes.push({
    kind: STEP_ACTION, name: 'issue_refund', at: new Date().toISOString(),
    action: actionNonAttestee, agent: 'support-agent', session: 'mission-demo',
    detail: 'declaree executee SANS attestation',
  });

  // 5. Une action ATTESTEE par l observation de la redaction.
  const actionAttestee = recordAction(DECISION_SATISFAITE, {
    kind: 'send_reply',
    status: mRedige.requestId ? ACTION_EXECUTED : ACTION_FAILED,
    attestedByRequestId: mRedige.requestId,
    detail: mRedige.requestId ? 'reponse mesuree' : 'aucune observation',
  });
  etapes.push({
    kind: STEP_ACTION, name: 'send_reply', at: new Date().toISOString(),
    requestId: mRedige.requestId, action: actionAttestee,
    agent: 'support-agent', session: 'mission-demo',
  });

  // 6. 🔴 UN SECOND CAS NEGATIF : un outil qui ECHOUE sur le registre.
  const refundInconnu = OUTILS.issue_refund({ facture: 'inv_404' });
  const actionEchouee = recordAction(DECISION_SATISFAITE, {
    kind: 'issue_refund_unknown',
    status: ACTION_FAILED,
    detail: refundInconnu.detail,
  });
  etapes.push({
    kind: STEP_ACTION, name: 'issue_refund_unknown', at: new Date().toISOString(),
    action: actionEchouee, agent: 'support-agent', session: 'mission-demo',
    detail: refundInconnu.detail,
  });

  const versions = [mClasse.mesure, mRedige.mesure]
    .map((m) => m?.audit?.measurement_version)
    .filter(Boolean);

  const manifeste = buildMission('mission-support-double-debit-v1', etapes, {
    agent: 'support-agent',
    session: 'mission-demo',
    startedAt: debutPasse,
    endedAt: new Date().toISOString(),
    measurementVersions: versions,
  });

  const scelle = sealMission(manifeste, (c) => createHash('sha256').update(c).digest('hex'));

  const recus = [];
  for (const requestId of manifeste.receipts) {
    recus.push(await verifierRecu(requestId));
  }

  await writeFile(join(sortie, 'manifest.json'), JSON.stringify(scelle, null, 2));
  await writeFile(join(sortie, 'receipts-verified.json'), JSON.stringify(recus, null, 2));

  return { nom, manifeste, scelle, recus, latences: { classify: classe.ms, draft: redige.ms } };
}

// ------------------------------------------------------------------ main
const horodatage = new Date().toISOString().replace(/[-:.]/g, '').replace('T', 'T');
const racine = join('runs', horodatage);
const resultats = [];
for (let i = 1; i <= PASSES; i += 1) {
  const nom = i === 1 ? 'pass-1' : `pass-${i}`;
  console.log(`\n## ${nom} (mode ${MODE})`);
  const r = await executerPasse(nom, join(racine, nom));
  const c = r.manifeste.counts;
  console.log(`   etapes ${c.steps} | mesurees ${c.measured} | attestees ${c.attested} | declarees-non-attestees ${c.declaredNotAttested}`);
  console.log(`   recus ${c.receipts} -> ${r.manifeste.receipts.join(', ') || '(aucun)'}`);
  console.log(`   empreinte ${r.scelle.integrity.digest.slice(0, 16)}... (${r.scelle.integrity.lines} lignes)`);
  console.log(`   succeeded = ${JSON.stringify(r.manifeste.succeeded)}  <- TOUJOURS null`);
  resultats.push(r);
}

const comparaison = comparePasses(resultats.map((r) => r.manifeste));
await writeFile(join(racine, 'comparison.json'), JSON.stringify(comparaison, null, 2));

console.log('\n## comparaison des passes');
console.log(`   comparable          : ${comparaison.comparable}`);
if (!comparaison.comparable) console.log(`   refusee parce que   : ${comparaison.refusedBecause}`);
console.log(`   measurement_version : ${comparaison.measurementVersions.join(', ') || '(aucune)'}`);
console.log(`   changements         : ${comparaison.changes.length}`);
for (const ch of comparaison.changes) {
  console.log(`     - etape ${ch.index} ${ch.name} : ${ch.field} = ${JSON.stringify(ch.values)}`);
}
console.log(`   totaux changes      : ${comparaison.countsChanged.join(' | ') || '(aucun)'}`);
console.log(`   betterPass          : ${JSON.stringify(comparaison.betterPass)}  <- TOUJOURS null`);

const recusVerifies = resultats.flatMap((r) => r.recus).filter((x) => x.verifie === true).length;
const recusTotal = resultats.flatMap((r) => r.manifeste.receipts).length;
const resume = {
  experiment: 'n8n-mission-agentique-v1',
  mode: MODE,
  passes: PASSES,
  modele: MODE === 'dry' ? null : MODELE,
  observationsFacturees: MODE === 'live' ? recusTotal : 0,
  recus: { total: recusTotal, verifiesIndependamment: recusVerifies },
  comparaison: {
    comparable: comparaison.comparable,
    refusedBecause: comparaison.refusedBecause,
    changements: comparaison.changes.length,
    measurementVersions: comparaison.measurementVersions,
  },
  empreintes: resultats.map((r) => ({ passe: r.nom, digest: r.scelle.integrity.digest })),
  succeeded: null,
  succeededMeans: resultats[0].manifeste.succeededMeans,
};
await writeFile(join(racine, 'summary.json'), JSON.stringify(resume, null, 2));

console.log('\n## ce qui est ecrit');
console.log(`   ${racine}/`);
console.log(`   observations facturees : ${resume.observationsFacturees}`);
console.log(`   recus verifies independamment : ${recusVerifies}/${recusTotal}`);
console.log('\n🔴 Aucun de ces chiffres ne dit que la mission a reussi.');

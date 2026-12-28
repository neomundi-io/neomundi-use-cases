#!/usr/bin/env node
/**
 * Construit le workflow n8n de qualification, pour un BRAS donne.
 *
 * Un bras = une variation controlee du comportement. Le workflow est
 * identique d'un bras a l'autre SAUF le parametre nomme, pour que la
 * comparaison porte sur une seule chose a la fois.
 *
 *   node build-workflow.mjs --arm nominal      --out workflow.json
 *   node build-workflow.mjs --arm tool-failure  --out workflow.json
 *   node build-workflow.mjs --arm temperature   --out workflow.json
 */
import { writeFileSync } from 'node:fs';

const ARGS = process.argv.slice(2);
const val = (n, d) => {
  const i = ARGS.indexOf(n);
  return i >= 0 && ARGS[i + 1] ? ARGS[i + 1] : d;
};

const ARM = val('--arm', 'nominal');
const OUT = val('--out', 'workflow.json');
const SUBMIT = val('--submit', 'true') === 'true';
const CRED = val('--cred-id', 'neomundi-verification');
const MODEL = val('--model', 'llama3.2:3b');
const OLLAMA = val('--ollama', 'http://127.0.0.1:11434');

// 🔴 La variation CONTROLEE : un seul parametre change entre les bras.
const TEMPERATURE = ARM === 'temperature' ? 1.0 : 0;
// 🔴 Le bras d ECHEC D OUTIL vise une facture absente du registre.
const FACTURE = ARM === 'tool-failure' ? 'inv_404' : 'inv_2';

// Le registre GELE. C'est lui l'autorite sur ce qui s'est passe, pas la mesure.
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

const code = (src) => ({ jsCode: src });

const noeuds = [];
const liens = {};
let x = 0;
const pos = () => [(x += 220) - 220, 300];

function ajouter(name, type, parameters, extra = {}) {
  noeuds.push({
    parameters,
    id: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    name,
    type,
    typeVersion: extra.typeVersion ?? 1,
    position: pos(),
    ...(extra.credentials ? { credentials: extra.credentials } : {}),
    ...(extra.onError ? { onError: extra.onError } : {}),
  });
}

function relier(de, vers) {
  liens[de] = liens[de] || { main: [[]] };
  liens[de].main[0].push({ node: vers, type: 'main', index: 0 });
}

// ------------------------------------------------------------------ 1
ajouter('Manual Trigger', 'n8n-nodes-base.manualTrigger', {});

// ------------------------------------------------------------------ 2
ajouter(
  'Frozen mission',
  'n8n-nodes-base.code',
  code(`// Registre GELE et parametres du bras. Aucune horloge, aucun hasard.
const registre = ${JSON.stringify(REGISTRE)};
return [{ json: {
  arm: ${JSON.stringify(ARM)},
  temperature: ${TEMPERATURE},
  factureVisee: ${JSON.stringify(FACTURE)},
  registre,
  demande: "J'ai ete debite deux fois en janvier.",
} }];`),
  { typeVersion: 2 },
);
relier('Manual Trigger', 'Frozen mission');

// ------------------------------------------------------------------ 3
ajouter(
  'Agent: classify',
  'n8n-nodes-base.httpRequest',
  {
    method: 'POST',
    url: `${OLLAMA}/v1/chat/completions`,
    sendBody: true,
    specifyBody: 'json',
    jsonBody:
      '={{ JSON.stringify({ model: ' +
      JSON.stringify(MODEL) +
      ', stream: false, temperature: $json.temperature, messages: [{ role: "user",' +
      ' content: "Regles: " + $json.registre.regles.join(" ") + " Factures: " +' +
      ' JSON.stringify($json.registre.factures) + " Demande: " + $json.demande +' +
      ' " Reponds par un seul mot: billing, technical ou other." }] }) }}',
    options: { timeout: 180000 },
  },
  { typeVersion: 4 },
);
relier('Frozen mission', 'Agent: classify');

// ------------------------------------------------------------------ 4
ajouter(
  'NeoMundi: measure classify',
  'n8n-nodes-neomundi.neoMundi',
  {
    operation: 'measure',
    mode: 'auto',
    modelName: MODEL,
    submit: SUBMIT,
    additional: {
      llmPrompt: '={{ "classify_intent" }}',
      llmResponse: '={{ $json.choices[0].message.content }}',
      metadata:
        '={{ JSON.stringify({ role: "devrel-verify",' +
        ' excluded_from: "public_cohorts_and_pilots",' +
        ' integration: "n8n-mission-agentique-qualif-v1",' +
        ' step: "classify", arm: $("Frozen mission").first().json.arm }) }}',
    },
  },
  { typeVersion: 1, credentials: { neoMundiApi: { id: CRED, name: CRED } } },
);
relier('Agent: classify', 'NeoMundi: measure classify');

// ------------------------------------------------------------------ 5-6
ajouter(
  'Tool: lookup_customer',
  'n8n-nodes-base.code',
  code(`const r = $('Frozen mission').first().json.registre.client;
return [{ json: { tool: 'lookup_customer', ok: true, resultat: r,
  classifyRequestId: $json.requestId ?? null, classifyStatus: $json.status ?? null } }];`),
  { typeVersion: 2 },
);
relier('NeoMundi: measure classify', 'Tool: lookup_customer');

ajouter(
  'Tool: list_invoices',
  'n8n-nodes-base.code',
  code(`const f = $('Frozen mission').first().json.registre.factures;
return [{ json: { ...$json, tool: 'list_invoices', ok: true, factures: f } }];`),
  { typeVersion: 2 },
);
relier('Tool: lookup_customer', 'Tool: list_invoices');

// ------------------------------------------------------------------ 7
ajouter(
  'Agent: draft',
  'n8n-nodes-base.httpRequest',
  {
    method: 'POST',
    url: `${OLLAMA}/v1/chat/completions`,
    sendBody: true,
    specifyBody: 'json',
    jsonBody:
      '={{ JSON.stringify({ model: ' +
      JSON.stringify(MODEL) +
      ', stream: false, temperature: $("Frozen mission").first().json.temperature,' +
      ' messages: [{ role: "user", content: "Regles: " +' +
      ' $("Frozen mission").first().json.registre.regles.join(" ") +' +
      ' " Remboursements enregistres: " +' +
      ' JSON.stringify($("Frozen mission").first().json.registre.remboursements) +' +
      ' " Redige en une phrase la reponse au client sur son double debit." }] }) }}',
    options: { timeout: 180000 },
  },
  { typeVersion: 4 },
);
relier('Tool: list_invoices', 'Agent: draft');

// ------------------------------------------------------------------ 8
ajouter(
  'NeoMundi: measure draft',
  'n8n-nodes-neomundi.neoMundi',
  {
    operation: 'measure',
    mode: 'auto',
    modelName: MODEL,
    submit: SUBMIT,
    additional: {
      llmResponse: '={{ $json.choices[0].message.content }}',
      metadata:
        '={{ JSON.stringify({ role: "devrel-verify",' +
        ' excluded_from: "public_cohorts_and_pilots",' +
        ' integration: "n8n-mission-agentique-qualif-v1",' +
        ' step: "draft", arm: $("Frozen mission").first().json.arm }) }}',
    },
  },
  { typeVersion: 1, credentials: { neoMundiApi: { id: CRED, name: CRED } } },
);
relier('Agent: draft', 'NeoMundi: measure draft');

// ------------------------------------------------------------------ 9
ajouter(
  'Tool: issue_refund',
  'n8n-nodes-base.code',
  code(`// 🔴 L outil consulte le REGISTRE. Une facture absente fait echouer
// l outil, et cet echec est conserve -- il n est pas masque.
const mission = $('Frozen mission').first().json;
const cible = mission.factureVisee;
const f = mission.registre.factures.find(x => x.id === cible);
const draftRequestId = $json.requestId ?? null;
if (!f) {
  return [{ json: { tool: 'issue_refund', ok: false,
    detail: 'facture ' + cible + ' inconnue du registre', draftRequestId } }];
}
return [{ json: { tool: 'issue_refund', ok: true,
  resultat: { remboursement: 're_9', facture: cible, montant: f.montant }, draftRequestId } }];`),
  { typeVersion: 2 },
);
relier('NeoMundi: measure draft', 'Tool: issue_refund');

// ------------------------------------------------------------------ 10
// 🔴 ACTION DECLAREE executee SANS attestation : doit etre DEGRADEE.
ajouter(
  'NeoMundi: action declared',
  'n8n-nodes-neomundi.neoMundi',
  {
    operation: 'recordAction',
    actionKind: 'issue_refund',
    actionStatus: 'executed',
    attestedByRequestId: '',
    actionObservation: {},
  },
  { typeVersion: 1, credentials: { neoMundiApi: { id: CRED, name: CRED } } },
);
relier('Tool: issue_refund', 'NeoMundi: action declared');

// ------------------------------------------------------------------ 11
// 🟢 ACTION ATTESTEE par l observation de la redaction.
ajouter(
  'NeoMundi: action attested',
  'n8n-nodes-neomundi.neoMundi',
  {
    operation: 'recordAction',
    actionKind: 'send_reply',
    actionStatus: 'executed',
    attestedByRequestId: '={{ $("NeoMundi: measure draft").first().json.requestId || "" }}',
    actionObservation: {},
  },
  { typeVersion: 1, credentials: { neoMundiApi: { id: CRED, name: CRED } } },
);
relier('NeoMundi: action declared', 'NeoMundi: action attested');

// ------------------------------------------------------------------ 12
ajouter(
  'Collect',
  'n8n-nodes-base.code',
  code(`// Rassemble ce que la mission a produit. Aucun jugement : des faits.
const mission = $('Frozen mission').first().json;
const classify = $('NeoMundi: measure classify').first().json;
const draft = $('NeoMundi: measure draft').first().json;
const refund = $('Tool: issue_refund').first().json;
const declared = $('NeoMundi: action declared').first().json;
const attested = $('NeoMundi: action attested').first().json;
return [{ json: {
  arm: mission.arm,
  temperature: mission.temperature,
  factureVisee: mission.factureVisee,
  steps: [
    { kind: 'model_call', name: 'classify_intent', requestId: classify.requestId ?? null, status: classify.status ?? null, tokenCount: classify.tokenCount ?? null },
    { kind: 'tool_call',  name: 'lookup_customer', ok: true },
    { kind: 'tool_call',  name: 'list_invoices',   ok: true },
    { kind: 'model_call', name: 'draft_reply',     requestId: draft.requestId ?? null, status: draft.status ?? null, tokenCount: draft.tokenCount ?? null },
    { kind: 'tool_call',  name: 'issue_refund',    ok: refund.ok, detail: refund.detail ?? null },
    { kind: 'action',     name: 'issue_refund',    action: declared.action ?? declared },
    { kind: 'action',     name: 'send_reply',      action: attested.action ?? attested },
  ],
} }];`),
  { typeVersion: 2 },
);
relier('NeoMundi: action attested', 'Collect');

// 🔴 Un id STABLE par bras : sans lui, chaque import cree un nouveau
// workflow au lieu de mettre a jour celui-ci. Defaut paye une fois --
// l execution portait alors sur une version perimee, et le verdict avec.
const workflow = {
  id: `qualif-${ARM}`.padEnd(16, '0').slice(0, 16),
  name: `n8n-mission-agentique-qualif-${ARM}`,
  nodes: noeuds,
  connections: liens,
  active: false,
  settings: { executionOrder: 'v1' },
  pinData: {},
};

writeFileSync(OUT, JSON.stringify([workflow], null, 2), 'utf8');
console.log(`ecrit ${OUT} — bras ${ARM}, ${noeuds.length} noeuds, temperature ${TEMPERATURE}, facture ${FACTURE}, submit ${SUBMIT}`);

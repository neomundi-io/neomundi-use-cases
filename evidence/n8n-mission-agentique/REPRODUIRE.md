# Reproduire cette mission

🔴 **Trois modes, et seul le troisième facture.** Commencer par `--dry`, qui
n'appelle rien du tout.

## Prérequis

| | |
|---|---|
| Node.js | **24** (24.22.1 sur la machine de ce relevé) |
| le connecteur, construit | `neomundi-io/n8n-nodes-neomundi` à `6cc472e` ou plus récent |
| Ollama, pour `--local` et `--live` | `llama3.2:3b` servi sur `127.0.0.1:11434` |
| une clé NeoMundi, pour `--live` seulement | ⚠ **le compte de service de vérification**, et son garde-fou passé d'abord |

```sh
git clone https://github.com/neomundi-io/n8n-nodes-neomundi.git
cd n8n-nodes-neomundi && npm ci && npm run build
```

🔴 Le runner **importe** `dist/core/{mission,compare,action}.js` du connecteur ;
il ne recopie aucune de ces logiques. Si l'import échoue, il s'arrête : une
réimplémentation locale ne dirait plus rien du connecteur publié.

## 1. À sec — aucun appel, aucun coût

```sh
node run-mission.mjs --dry --passes 2 --core ../n8n-nodes-neomundi/dist/core
```

Attendu : 7 étapes par passe, `declarees-non-attestees 1`, `recus 0`,
`comparable true`, `changements 0`, `succeeded null`.

## 2. Local — modèle réel, NeoMundi suspendu

```sh
node run-mission.mjs --local --passes 2 --core ../n8n-nodes-neomundi/dist/core
```

Les appels à Ollama sont réels ; aucune observation n'est soumise.
**`observations facturees : 0`.**

⚠ Les textes du modèle varient d'une exécution à l'autre : `temperature: 0`
réduit la variation sans la supprimer. Ce qui ne varie pas, et ce que la
démonstration mesure, c'est la **structure** de la mission.

## 3. Live — 🔴 observations réelles, facturées

```sh
python3 <chemin>/govern-v3/scripts/verification_account_guard.py   # AUTORISE attendu
export NEOMUNDI_VERIFICATION_KEY=...                                # compte de SERVICE
node run-mission.mjs --live --passes 2 --core ../n8n-nodes-neomundi/dist/core
```

🔴 **4 observations facturées** pour deux passes. Il n'existe aucun tarif de
mission : vingt étapes mesurées = vingt observations facturées.

⚠ **Ne jamais pointer ce script sur un compte pilote.** Le garde-fou existe
parce que trois clés de vérification ont été émises sur le compte d'un pilote
le 2026-11-21, et que son export d'audit en porte encore la trace.

## 4. Vérifier les reçus d'un run déjà exécuté

```sh
node verifier-recus.mjs runs/<horodatage>
```

Émet le contrat RGC puis le vérifie, pour chaque reçu. **Aucune observation
nouvelle n'est créée** : l'émission porte sur une observation déjà prise.

Attendu, par reçu : `relue=true contrat=true valid=true hashMatch=true 3.8.0`.

🔴 **L'ordre compte.** `GET /v1/rgc/verify` seul rend `404 No RGC contract on
record` — le contrat doit être **demandé** par un `POST /v1/rgc/contracts/{id}`
d'abord. C'est le défaut que ce relevé a corrigé, et l'API le dit elle-même
dans son propre 404.

## Ce qui ne se reproduit pas à l'identique

- **Les empreintes.** Elles scellent des instants réels : deux exécutions
  rendent deux empreintes. C'est voulu — le comparateur, lui, compare le
  contenu.
- **Les `request_id`.** Chaque exécution en crée de nouveaux.
- **Le texte du modèle.** Voir le mode local ci-dessus.

Ce qui **doit** se reproduire : 7 étapes, 1 action déclarée non attestée, 1
outil en échec, `comparable: true`, `succeeded: null`, et `betterPass: null`.

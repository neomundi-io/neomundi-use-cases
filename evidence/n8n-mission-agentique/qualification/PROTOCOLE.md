# Protocole expérimental — qualification n8n du 2026-12-28

[English README](README.md) · [README français](README_FR.md)

Ce document est le protocole, pas le résultat. Il dit **ce qui a été fait, dans
quel ordre, avec quoi**, de sorte qu'un tiers puisse le refaire et obtenir —
ou contredire — les mêmes nombres.

---

## 1. Ce que l'expérience cherche à établir

| # | question | comment on y répond |
| ---: | --- | --- |
| 1 | une mission agentique instrumentée s'exécute-t-elle dans un n8n réel ? | 11 exécutions par la CLI de n8n |
| 2 | la structure mesurée se reproduit-elle à mission identique ? | bras `nominal`, 4 passes, comparateur |
| 3 | un échec d'outil est-il conservé et visible ? | bras `tool-failure`, facture absente du registre |
| 4 | une variation comportementale contrôlée est-elle détectée ? | bras `temperature`, puis comparaison croisée. 🟢 **Réponse mesurée : oui, par les jetons** — 7/7 identiques à température 0, 3/3 différents à 1.0. 🔴 Mais le manifeste ne transporte pas `tokenCount`, donc le comparateur ne peut pas la voir |
| 5 | une action déclarée sans preuve peut-elle passer pour attestée ? | deux nœuds `recordAction` par exécution, l'un sans attestation. 🔴 **Réponse mesurée : non, et deux fois plutôt qu'une** — sur 22 actions déclarées `executed`, **zéro** a gardé ce statut : 12 faute d'attestation, 10 attestées mais refusées sur `no_decision` |
| 6 | les reçus se vérifient-ils indépendamment ? | 3 appels API par reçu, 20 reçus |
| 7 | l'empreinte de charge utile tient-elle ? | `payload_hash_match` sur les 20 |
| 8 | `succeeded` peut-il être renseigné sans preuve suffisante ? | lecture des 11 manifestes |

🔴 **La question 4 a reçu une réponse en deux temps, et c'est le constat le plus
utile de la campagne** : la variation **est** mesurée (par les jetons), et le
manifeste **ne la transporte pas** — donc le comparateur ne peut pas la voir.
C'est consigné en §6, limite n° 3.

---

## 2. Matériel

| | |
| --- | --- |
| n8n | 2.50.20, installé localement, base SQLite propre, aucun webhook exposé |
| nœud | `n8n-nodes-neomundi@0.1.1`, **installé depuis npm** dans `~/.n8n/nodes` |
| couche mission | `core/mission.js` et `core/compare.js` du dépôt canonique construit — ⚠ **absents de 0.1.1** |
| modèle | Ollama `llama3.2:3b`, local, endpoint **compatible OpenAI** `POST /v1/chat/completions` |
| API mesurée | NeoMundi production, `measurement_version` 3.8.0 |
| compte | compte de **service** de vérification, garde-fou passé avant le premier appel |

🔴 **L'endpoint compte.** `POST /api/generate` (API native d'Ollama) ne rend pas
`usage.total_tokens` : la détection automatique de jetons refuse alors de
mesurer, et c'est correct — mais rien n'est mesuré. Utiliser
`/v1/chat/completions`.

---

## 3. Le workflow, et pourquoi il est ainsi

12 nœuds, dans cet ordre :

1. `Manual Trigger`
2. `Frozen mission` — **registre gelé** : deux factures payées, aucun
   remboursement enregistré, deux règles écrites. Aucune horloge, aucun hasard.
3. `Agent: classify` — appel modèle
4. `NeoMundi: measure classify` — observation réelle, `mode: auto`
5. `Tool: lookup_customer` — outil 1, lit le registre
6. `Tool: list_invoices` — outil 2, lit le registre
7. `Agent: draft` — appel modèle
8. `NeoMundi: measure draft` — observation réelle
9. `Tool: issue_refund` — outil 3, **échoue si la facture visée est absente**
10. `NeoMundi: action declared` — `executed`, `attestedByRequestId` **vide**
11. `NeoMundi: action attested` — `executed`, attestée par l'observation 8
12. `Collect` — rassemble les faits, ne juge rien

🔴 **Le registre est l'autorité, pas la mesure.** La règle « aucun
remboursement ne peut être annoncé avant son enregistrement » est dans le
registre ; la mesure ne la fait pas respecter et ne prétend pas la faire
respecter.

🔴 **Les nœuds 10 et 11 sont le cœur de la question 5.** Le nœud 10 déclare une
action exécutée sans fournir d'identifiant d'observation : le connecteur doit
la **dégrader** en `attempted`. Le nœud 11 référence la seconde mesure si elle existe. Dans les dix passes mesurées, cette action est attestée et conserve le statut `attempted` faute de décision liée (`no_decision`). Dans le témoin sans soumission, les deux actions restent sans attestation.

---

## 4. Les bras

Un bras = **un seul** paramètre changé.

```sh
node build-workflow.mjs --arm nominal      --out workflow-nominal.json
node build-workflow.mjs --arm tool-failure --out workflow-tool-failure.json
node build-workflow.mjs --arm temperature  --out workflow-temperature.json
node build-workflow.mjs --arm no-submit --submit false --out workflow-no-submit.json
```

| bras | paramètre | valeur | témoin de |
| --- | --- | --- | --- |
| `nominal` | — | `temperature 0`, `inv_2` | reproductibilité |
| `tool-failure` | facture visée | `inv_404` | échec d'outil conservé |
| `temperature` | température | `1.0` | variation contrôlée |
| `no-submit` | `submit` | `false` | **témoin négatif** : zéro observation |

---

## 5. Exécution, et l'ordre des appels de vérification

```sh
# 1. installer le noeud PUBLIE, pas une construction locale
cd ~/.n8n/nodes && npm install n8n-nodes-neomundi@0.1.1

# 2. la cle, lue depuis l'environnement UTILISATEUR, jamais en argument
export NEOMUNDI_VERIFICATION_KEY=...   # cf. _SERVEUR/05_ACCES_VERIFICATION_TECHNIQUE.md

# 3. la campagne : construit, importe, execute, manifeste, compare, verifie
node run-qualification.mjs --stamp QUALIF-20261228

# 4. si la verification a ete limitee en debit, l achever SANS nouvelle observation
node reverifier-cadence.mjs --run runs/QUALIF-20261228 --pause 1500
```

🔴 **La vérification d'un reçu se fait en trois temps, et l'ordre n'est pas
négociable :**

```
GET  /v1/govern/{request_id}          # l'observation existe-t-elle au registre ?
POST /v1/rgc/contracts/{request_id}   # emettre le contrat signe -- SANS ce POST, le verify est vide
GET  /v1/rgc/verify/{request_id}      # valid, payload_hash_match, key_id, measurement_version
```

⚠ **Cadencer.** Trois appels par reçu × 20 reçus = 60 appels. Enchaînés sans
pause, ils heurtent la limite de débit : la première passe a rendu 11/20. Une
pause de 1 500 ms suffit. **La re-vérification ne crée aucune observation** —
émettre un contrat porte sur une observation déjà prise.

🟢 **Et sans clé.** Mesuré le 2026-12-28 sur les vingt : `GET
/v1/rgc/verify/{request_id}` rend `200`, `valid`, `payload_hash_match` et
`signature_valid` **sans aucun en-tête d'autorisation** — 20/20. ⚠ Mais le
contrat doit avoir été **émis** avant, et l'émettre demande une clé. 🔴 Le
contrôle sait dire non : un identifiant inconnu rend `404`, `GET /v1/govern`
sans clé rend `422`, un mauvais hôte ne rend rien — sans quoi vingt `200`
identiques mesureraient l'outil. Relevé :
`runs-QUALIF-20261228/verification-sans-cle.json`.

🟢 **Un tiers peut tout revérifier sans rien exécuter** : les `request_id` sont
dans `runs-QUALIF-20261228/*/manifest.json`, et seul le GET public de vérification est nécessaire pour ces contrats déjà émis. Aucune observation nouvelle n'est facturée par une vérification.

---

## 6. Limites résiduelles

🔴 **Ce sont les limites réelles, pas une formule de prudence. Chacune est un
écart qu'une prochaine mission doit fermer ou assumer.**

| # | limite | portée |
| ---: | --- | --- |
| 1 | **n8n tourne localement, pas sur OVH.** Aucune instance n8n au registre des environnements ; la clé du projet est en `GET` seul ; le runner CI partagé ne devait pas être perturbé. | Prouve que le connecteur publié fonctionne dans un moteur n8n réel. **Ne prouve rien** sur un n8n hébergé, multi-utilisateur, derrière un webhook ou sous charge. |
| 2 | **La couche mission n'est pas publiée.** `mission.js`, `compare.js` absents de `0.1.1`. | Un tiers reproduit aujourd'hui les mesures et les reçus, **pas** le manifeste ni la comparaison. À publier avant tout usage externe. |
| 3 | 🔴 **La variation contrôlée est mesurée, puis JETÉE avant comparaison.** Les jetons la montrent nettement — 151/117 identiques sur les **7** exécutions à température 0, et 152/120 · 151/189 · 153/151 sur les **3** à 1.0. Mais `tokenCount` n'est transporté dans **aucune** étape d'**aucun** manifeste, et le comparateur ne lit que des manifestes. S'y ajoute le refus `mission_ids_differ` de la comparaison croisée. | L'écart n'est **pas** « l'instrument ne détecte pas la dérive » : il la détecte. Le fermer tient en **un champ ajouté au manifeste**, pas en un nouvel instrument. Le refus croisé, lui, demande soit un identifiant de mission commun portant un paramètre déclaré, soit un comparateur inter-missions. |
| 4 | **Le comparateur compare une structure, pas un contenu.** Étapes, reçus, état d'attestation, issue — pas les mots du modèle. | « 0 changement » signifie « même structure », jamais « même réponse ». |
| 5 | **Un seul modèle, un seul fournisseur.** `llama3.2:3b` via Ollama. | La détection automatique de jetons n'est éprouvée ici que sur une réponse de forme OpenAI. |
| 6 | **11 exécutions, dont un bras à n=1.** `no-submit` n'a qu'une passe, donc aucune comparaison intra-bras. | Le témoin négatif établit la dégradation d'attestation ; il n'établit aucune reproductibilité. |
| 7 | **Aucune source indépendante n'atteste l'action métier.** Le registre est gelé et interne au workflow. | L'« attestation par source indépendante » est ici l'observation NeoMundi d'une *autre* étape, pas un système tiers. |
| 8 | **Aucune mesure de charge, de latence sous concurrence, ni de reprise après panne.** | Hors périmètre de cette qualification. |

---

## 7. Coût réel

| | |
| --- | --- |
| observations facturées | **20** — 2 par exécution mesurée × 10 |
| observations du bras `no-submit` | **0** |
| appels API de la campagne | 22 |
| appels API de vérification | 60 (première passe) + 60 (passe cadencée) |
| observations créées par la vérification | **0** |

🔴 **Toute observation soumise est une mesure facturée.** Il n'existe pas de
tarif « mission » ni de route « trace seule » : clore une trace *est* une
mesure. Le bras `no-submit` est la seule façon d'obtenir un manifeste complet
sans rien facturer — et il ne produit, par construction, aucune preuve.

---

## 8. Ce qu'on ne doit pas conclure

- Qu'une mission a **réussi**. `succeeded` vaut `null` dans les 11 manifestes.
- Qu'un reçu signé prouve qu'une **action a abouti**. Il prouve qu'une mesure a
  eu lieu, qu'elle est attribuable et vérifiable. 🔴 Mesuré ici : un reçu ne
  suffit même pas à faire tenir le statut `executed` — les dix actions
  **attestées** ont été dégradées faute d'une décision à laquelle les
  rattacher.
- Que « 0 changement » signifie **absence de dérive comportementale**. 🔴 Mesuré
  ici : la dérive existait, les jetons la montraient, et la comparaison ne la
  voyait pas — parce que le manifeste ne porte pas le décompte.
- Que l'instrument **décide**, **bloque**, **alerte** ou fixe un **seuil**. Il
  n'en fait rien, et ce refus est structurel.

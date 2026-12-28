# Qualification sur une instance n8n réelle — 11 exécutions, 20 reçus, 20 vérifiés

[English](README.md) · [Protocole](PROTOCOLE.md) · [La démonstration précédente](../README_FR.md) · [Connecteur](https://github.com/neomundi-io/neomundi-integrations/tree/main/integrations/n8n)

Le 28 décembre 2026, la même mission agentique a été exécutée **onze fois dans
un moteur n8n réel**, sur quatre bras, avec le nœud communautaire **publié**,
installé depuis npm. Chaque appel de modèle a produit une observation NeoMundi
réelle ; chaque reçu a été vérifié indépendamment.

| | |
| --- | --- |
| n8n | **2.50.20**, exécuté par sa propre CLI (`mode: cli`) |
| connecteur | `n8n-nodes-neomundi` **0.1.1**, installé depuis **npm** |
| exécutions | **11 prévues, 11 réussies, 0 échec** |
| observations facturées | **20** |
| reçus vérifiés indépendamment | 🟢 **20 / 20** — `valid: true`, `payload_hash_match: true` |
| `measurement_version` à l'émission | **3.8.0**, identique sur les vingt |
| 🔴 mission réussie ? | **`null`** dans les onze manifestes, et le type l'y oblige |
| 🔴 actions ayant gardé le statut « exécutée » revendiqué | **0 sur 22** — un reçu est nécessaire, pas suffisant |

---

## 🔴 À lire d'abord : ce qui n'est PAS établi

**Aucune mission n'est déclarée réussie.** `succeeded` vaut `null` dans **11
manifestes sur 11**. Un reçu signé atteste qu'une *mesure* a eu lieu, qu'elle
est attribuable et vérifiable par un tiers. Que le remboursement ait réellement
été émis, c'est le **registre** qui le dit.

**L'instance n8n est locale et isolée, pas OVH.** Aucune instance n8n n'existe
dans le registre des environnements, et en créer une sur OVH demande une
élévation validée par un humain — la clé API du projet est en **`GET` seul**.
Faire tourner n8n sur le runner CI partagé existant l'aurait perturbé, ce que
le cadrage interdisait. L'exécution s'est donc faite sur une instance locale
isolée. **Ce que cela prouve et ne prouve pas est dans `PROTOCOLE.md`.**

**La couche mission n'est pas publiée.** `mission.js` et `compare.js` ne sont
**pas** dans `n8n-nodes-neomundi@0.1.1` — ils ont été fusionnés après. Le nœud
n8n éprouvé ici *est* l'artefact publié ; le manifeste et le comparateur
viennent de la construction du dépôt canonique. 🔴 **Un tiers ne peut pas
reproduire aujourd'hui la couche manifeste depuis npm.**

---

## Les quatre bras, et pourquoi quatre

| bras | n | ce qui varie | à quoi il sert |
| --- | ---: | --- | --- |
| `nominal` | 4 | rien | **répétition de missions identiques** — la structure mesurée se reproduit-elle ? |
| `tool-failure` | 3 | le remboursement vise `inv_404`, absente du registre | **un outil qui échoue**, et dont l'échec est conservé |
| `temperature` | 3 | `temperature: 1.0` au lieu de `0` | **variation comportementale contrôlée** |
| `no-submit` | 1 | `submit: false` | **témoin négatif** : aucun reçu, donc aucune attestation possible |

🔴 **Un seul paramètre change par bras.** Comparer deux choses à la fois n'en
mesure aucune.

---

## Ce que les onze exécutions ont établi

### 1. La structure mesurée se reproduit, exactement

```
nominal        comparable=true  changements=0
tool-failure   comparable=true  changements=0
temperature    comparable=true  changements=0
```

🟢 **« Rien n'a changé » est un résultat**, pas une absence de résultat.

### 2. 🟢 La variation contrôlée EST mesurée — puis jetée avant la comparaison

C'est le constat que la première version de cette page manquait. La variation
n'est pas non mesurable. Elle est mesurée, dans les jetons, et nettement :

| bras | température | jetons lus (classify / draft) |
| --- | ---: | --- |
| `nominal` ×4 | 0 | **151 / 117** — identiques sur les quatre |
| `tool-failure` ×3 | 0 | **151 / 117** — identiques sur les trois |
| `temperature` ×3 | 1.0 | **152 / 120** · **151 / 189** · **153 / 151** — chaque passe différente |

🟢 **Sept exécutions à température 0 ont rendu des décomptes strictement
identiques ; trois à 1.0 en ont rendu trois différents.** L'instrument a bien
capté la variation comportementale. Le nœud a lu ces décomptes automatiquement,
sans aucune déclaration.

🔴 **Et c'est le manifeste de mission qui jette le nombre.** `tokenCount`
n'apparaît dans **aucune** étape d'**aucun** manifeste — le champ n'est tout
simplement pas transporté. Le comparateur, qui lit des manifestes, est donc
structurellement incapable de voir la seule grandeur qui a varié. S'y ajoute un
refus net de la comparaison croisée, pour une autre raison :

```
comparable: false   refusedBecause: mission_ids_differ   changements: 0
```

⚠ Le `0` à côté de ce refus n'est **pas** une absence de dérive mesurée — c'est
le compte de changements d'une comparaison qui n'a pas eu lieu.

🔴 **L'écart est donc précis, et bien plus étroit que « ne détecte pas la
dérive » : le décompte est mesuré, puis jeté avant comparaison.** Le fermer tient
en un champ ajouté au manifeste, pas en un nouvel instrument. C'est la limite
n° 3 du `PROTOCOLE.md`.

À l'intérieur d'un bras — où l'identifiant de mission est le même — la
comparaison s'exécute bien, et rend 0 changement sur tout ce qu'elle compare :
étapes, reçus, état d'attestation, issue.

### 3. 🔴 Aucune des vingt-deux actions n'a gardé le statut que son workflow revendiquait

Les 22 actions enregistrées ont toutes été **déclarées** `executed`. Le statut
réellement retenu est `attempted` pour les **vingt-deux**. **Zéro** est restée
`executed`, parce que l'instrument pose **deux** questions et qu'une action doit
passer les deux :

| verrou | n'y passent pas | motif |
| --- | ---: | --- |
| existe-t-il une mesure relisible qui l'atteste ? | **12** | aucun identifiant d'observation n'a été fourni |
| peut-on la rattacher à une décision ? | **10** | elles portaient un vrai reçu, et ont été refusées sur `no_decision` — « on ne saurait pas de quelle décision cette action découle » |

🔴 **Un reçu est nécessaire et il ne suffit pas.** C'est tout l'enjeu :
*déclarée* n'est pas *attestée*, et *attestée* n'est pas *aboutie*.

⚠ **Une version antérieure de cette page disait « 12 dégradées faute
d'attestation ; 10 étaient attestées », ce qui laissait croire que ces dix
avaient passé.** Les deux nombres étaient justes, l'implication était fausse.
Trouvé par **contradiction** entre deux mesures — un recomptage indépendant des
manifestes rendait 22/0 là où le résumé disait 12/10 — et non par relecture.

🟢 **Et le témoin négatif reste le plus clair des onze.** Dans
`no-submit`, `submit: false` fait qu'aucune observation n'existe — les **deux**
actions déclarées échouent donc au premier verrou, contre une dans chaque bras
mesuré. **L'attestation ne se fabrique pas sans reçu.**

### 4. Les preuves se vérifient indépendamment — en trois temps, et l'ordre compte

```
GET  /v1/govern/{request_id}          -> 200, l'observation est au registre
POST /v1/rgc/contracts/{request_id}   -> 200, le contrat signé est émis
GET  /v1/rgc/verify/{request_id}      -> valid: true, payload_hash_match: true
```

`canonicalization: sorted-json-utf8`, `hash_algorithm: sha256`,
`key_id: neomundi-rgc-2026-01` — sur les vingt.

### 5. 🔴 La première passe de vérification a rendu 11/20, et elle est conservée

Trois appels par reçu, enchaînés sans pause, ont heurté la **limite de débit**
de l'API. Les observations étaient bien au registre — relues `200` quelques
instants plus tard. La passe cadencée (1 500 ms entre appels) a rendu **20/20**.

**Les deux fichiers sont publiés** : `receipts-verified.json` (11/20) et
`receipts-verified-cadence.json` (20/20). ⚠ La re-vérification n'a créé
**aucune observation nouvelle** : émettre un contrat agit sur une observation
déjà prise. C'est l'achèvement d'une étape limitée en débit, **pas** un rejeu
sélectif des tests.

### 6. 🟢 Et la troisième étape ne demande aucune clé — mesuré, pas supposé

Les vingt reçus ont été recontrôlés sur `GET /v1/rgc/verify/{request_id}`
**sans aucun en-tête d'autorisation** :

| | |
| --- | --- |
| HTTP 200 | **20 / 20** |
| `valid` · `payload_hash_match` · `signature_valid` | **20 / 20** chacun |
| `reprojection_status: match` | **20 / 20** |

⚠ **Ce que cela veut dire, et ne veut pas dire.** Relire l'**observation**
demande toujours une clé — `GET /v1/govern/{request_id}` rend `422` sans elle.
Contrôler le **contrat**, non. Mais le contrat doit avoir été **émis**, et
l'émettre demande une clé : la route sans clé ne répond donc que pour des reçus
que quelqu'un a déjà scellés. Personne ne fait apparaître une preuve pour une
mesure que nul n'a scellée.

🔴 **Et la sonde sait dire non**, seule raison pour laquelle vingt `200`
identiques signifient quelque chose : un `request_id` bien formé mais inconnu
rend **404** sur cette même route, et un mauvais hôte ne rend rien. Relevé :
[`runs-QUALIF-20261228/verification-sans-cle.json`](runs-QUALIF-20261228/verification-sans-cle.json).

---

## 🔴 Deux défauts que cette qualification a trouvés dans le connecteur

### La détection automatique de jetons ne lit pas l'API native d'Ollama

Contre `POST /api/generate`, chaque mesure rendait
`not_submitted_no_token_count` : Ollama répond `prompt_eval_count` et
`eval_count`, pas `usage.{prompt_tokens, completion_tokens, total_tokens}`.
**Le nœud a refusé plutôt qu'inventé** — c'est correct — mais un auteur n8n
qui câble l'endpoint natif n'obtient aucune mesure, sans raison évidente.

🟢 Contre l'endpoint **compatible OpenAI** `POST /v1/chat/completions`, la
détection fonctionne : **151** et **117** jetons lus sans aucune déclaration.
Les workflows publiés ici utilisent cet endpoint.

### Un workflow n8n sans `id` est dupliqué à chaque import

`n8n import:workflow` **crée** un workflow au lieu de mettre à jour quand le
JSON ne porte pas d'`id`. Mesuré ici : deux lignes de même nom, et une
exécution qui a porté sur la version **périmée** — et le verdict avec. Le
constructeur émet désormais un `id` stable par bras.

---

## Le coût, dit simplement

| | |
| --- | --- |
| observations facturées | **20** (2 par exécution mesurée × 10) |
| re-vérification | **0** observation nouvelle |
| appels API | 22 pour la campagne, puis 60 pour la première passe de vérification et 60 pour la passe cadencée |

Toute observation soumise est une mesure facturée, et **il n'existe pas de
tarif « mission »**. Le bras `no-submit` produit un manifeste complet avec
**zéro** observation facturée.

---

Les mesures ont été prises avec le **compte de service de vérification**, son
garde-fou passé au préalable (verdict `AUTORISÉ`, hors ligne), et chaque
enregistrement porte `excluded_from: public_cohorts_and_pilots`.

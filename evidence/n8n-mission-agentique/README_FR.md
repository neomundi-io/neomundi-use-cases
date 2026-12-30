# Une mission agentique mesurée : un agent, trois outils, deux passes

[English](README.md) · [Reproduire](REPRODUIRE.md) · 🟢 [**Qualification sur un n8n réel : 11 exécutions, 20 reçus vérifiés**](qualification/README_FR.md) · [Cas réservations](../n8n-neomundi-reservations/README_FR.md) · [Connecteur](https://github.com/neomundi-io/neomundi-integrations/tree/main/integrations/n8n)

Pour utiliser le connecteur aujourd’hui, consultez le [guide du correctif 0.2.1 et la version disponible sur npm](https://github.com/neomundi-io/n8n-nodes-neomundi/blob/main/README_FR.md#neomundi-agentic-metrology).

Le 28 décembre 2026, la même mission de support a été exécutée **deux fois** :
un appel de modèle de classement, trois appels d'outils contre un registre
gelé, un appel de modèle de rédaction, et trois actions consignées. Chaque
appel de modèle a produit une **observation NeoMundi réelle** ; chaque reçu a
été **vérifié indépendamment**.

| | |
| --- | --- |
| étapes par passe | **7** |
| appels de modèle mesurés | **2 par passe**, 4 observations facturées au total |
| reçus vérifiés indépendamment | 🟢 **4 / 4** — `valid: true`, `payload_hash_match: true` |
| `measurement_version` à l'émission | **3.8.0**, identique sur les quatre |
| passes comparables | 🟢 oui — même version de mesure |
| changements de comportement entre passes | **0** |
| 🔴 la mission a-t-elle réussi ? | **`null`** — et le type interdit autre chose |

---

## 🔴 Ce que ce relevé n'établit PAS, d'abord

**Il n'établit pas que la mission a réussi.** `succeeded` vaut `null` dans
chaque manifeste, par construction du type. Un reçu signé atteste qu'une
**mesure** a eu lieu, qu'elle est attribuable et qu'un tiers peut la vérifier.
Si le remboursement a réellement été émis, c'est le **registre** qui le dit —
la même frontière que posait déjà le cas réservations : *« le registre reste
l'autorité sur les actions enregistrées »*.

**Il ne tourne pas dans n8n.** La mission exerce les modules du cœur du
connecteur — ceux publiés dans `n8n-nodes-neomundi` — contre un modèle local
réel et l'API NeoMundi réelle. n8n **n'était pas installé** sur la machine de
ce relevé : le moteur n8n, son graphe et sa plomberie d'identifiants ne sont
donc **pas** exercés ici. C'est le cas réservations qui a tourné dans n8n ; ce
relevé-ci est celui qui exerce la couche mission.

---

## Ce qu'il établit

**1. Les étapes d'une mission sont traçables et typées.** Sept étapes par
passe. **2 sur 7 portent une observation** : un appel d'outil n'est pas une
invite et une complétion. C'est le même constat qu'avait atteint, de son côté,
l'exemple multi-agents du connecteur Fiddler.

**2. Les reçus se regroupent, et le groupe est scellé** par une empreinte
SHA-256 sur les lignes canoniques du manifeste. ⚠ Les deux empreintes diffèrent
**parce que les instants diffèrent** : l'empreinte scelle *une* passe ;
comparer deux passes est le travail du comparateur.

🔴 L'empreinte atteste que la **liste** des observations n'a pas changé. Elle
n'atteste **ni** le contenu des observations — le serveur le signe de son
côté — **ni** la réussite de la mission.

**3. Une action déclarée n'est pas une action attestée.** `issue_refund` est
déclarée `executed` **sans attestation** : `recordAction` la dégrade en
`attempted` et dit pourquoi ; le manifeste compte `declaredNotAttested: 1` et
nomme `attestation` dans `whatIsMissing`. 🔴 **Elle est conservée à dessein** :
une démonstration où tout est attesté n'apprend rien.

**4. Deux exécutions se comparent, et « rien n'a changé » est un résultat.**
`comparable: true`, `changes: []`, `measurementVersions: ["3.8.0"]`.
🔴 `betterPass` vaut **toujours** `null` : dire ce qui a changé est une mesure,
dire si c'est une régression est un jugement — et le jugement appartient au
consommateur. Et le comparateur **refuse** de comparer deux passes sous des
versions de mesure différentes.

**5. Les preuves se vérifient indépendamment, en trois temps.**

```
GET  /v1/govern/{request_id}          -> 200, l observation est au registre
POST /v1/rgc/contracts/{request_id}   -> 200, le contrat signe est emis
GET  /v1/rgc/verify/{request_id}      -> valid: true, payload_hash_match: true
```

🔴 **Un défaut que ce relevé a corrigé.** Appeler `GET /v1/rgc/verify` seul rend
`404 No RGC contract on record`, et on en conclut facilement que l'observation
n'est pas vérifiable. C'est faux : l'API le dit elle-même dans son propre 404 —
*« POST /v1/rgc/contracts/{id} first. »* Le §4 des limites du connecteur n8n
affirmait que ses observations « ne portent aucun contrat RGC » ; personne
n'avait POSTé.

Vérifié sur les quatre reçus : `canonicalization: sorted-json-utf8`,
`hash_algorithm: sha256`, `key_id: neomundi-rgc-2026-01`.

⚠ L'émission du contrat porte sur une observation **déjà prise** : elle ne crée
aucune observation nouvelle et ne multiplie donc pas la facture.

---

## Coût, dit franchement

**4 observations facturées** pour ce relevé. Chaque observation soumise est une
mesure facturée, et il n'existe **aucun tarif de mission** : vingt étapes
mesurées feraient vingt observations facturées.

`--dry` et `--local` produisent un manifeste et une comparaison complets
**sans aucun appel NeoMundi** — c'est ainsi qu'on dimensionne une fenêtre avant
de la payer.

---

## Les résultats négatifs, conservés

- **1 action déclarée exécutée sans attestation**, dégradée et comptée.
- **1 appel d'outil en échec** contre le registre (`inv_404` inconnue),
  consigné comme `failed` et non masqué.
- 🔴 **La première tentative de vérification a rendu 404 sur les quatre
  reçus.** La cause était la nôtre, elle est nommée ci-dessus, et le relevé est
  publié avec sa séquence en deux temps plutôt que rejoué pour paraître propre.

Les mesures ont été prises avec le **compte de service de vérification**, son
garde-fou passé d'abord, et chaque enregistrement porte
`excluded_from: public_cohorts_and_pilots`.

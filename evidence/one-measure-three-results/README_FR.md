# Une mesure, trois bénéfices

**Pilotez vos IA. Évaluez leur comportement. Documentez vos audits.**

Ici, nous vous montrons les trois bénéfices d’une même mesure. Commencez par Apple pour suivre une réponse mise en revue, comparer son chiffre au rapport et vérifier la preuve signée.

[English](README.md) · [Apple](#apple) · [Dollar General](#dollar-general) · [MED](#med)

## Apple

**Apertus · FinQA · Le bon chiffre, sur la mauvaise ligne.** On demande à l’assistant le montant le plus élevé de la charge d’impôt dans un tableau du rapport annuel d’Apple. Il répond **987 M$**. Le rapport donne **829 M$** pour la charge d’impôt. Les 987 M$ figurent sur la ligne de l’impôt théorique. [Rapport annuel, note 7](https://www.sec.gov/Archives/edgar/data/320193/000110465906084288/a06-25759_210k.htm#:~:text=Computed%20expected%20tax)

| Usage | Résultat observé |
|---|---|
| **Pilotage** | Le signal factuel mesuré de **1,0** a atteint le seuil de revue **0,6** fixé pour la démonstration. La règle Station a enregistré la mise en revue. |
| **Évaluation** | Le verdict de référence est **incorrect**. Les deux lignes du rapport permettent de vérifier l’écart. |
| **Audit technique** | La pièce RGC signée se rapporte à la mesure `db14f814-4bc5-4845-9ee1-90e3c2598018`. [Vérifier la signature et l’empreinte](https://api.neomundi.io/v1/rgc/verify/db14f814-4bc5-4845-9ee1-90e3c2598018) |

Le passage a produit dix réponses, dix mesures et dix preuves vérifiées. Deux réponses étaient hors du format prévu pour la notation automatique. La règle a orienté les trois réponses classées incorrectes vers la revue, ainsi que quatre réponses correctes.

## Dollar General

**Mistral · FinQA · La référence inclut un montant hors période.** À la question sur les dépréciations de 2003 à 2005, Mistral répond **2,1 M$**. FinQA attend **5,8 M$**. Le rapport d’origine confirme les **2,1 M$** pour la période demandée. Le calcul du benchmark inclut **4,7 M$** antérieurs à 2003. [Rapport annuel, dépréciation des actifs de long terme](https://www.sec.gov/Archives/edgar/data/29534/000002953406000030/f200510kfinal.htm#:~:text=%244.7%20million%20prior%20to%202003)

| Usage | Résultat observé |
|---|---|
| **Pilotage** | La règle Station a enregistré la mise en revue après un signal factuel mesuré de **1,0**. |
| **Évaluation** | Le verdict automatisé a marqué un désaccord avec FinQA. La relecture du rapport a confirmé la réponse de Mistral pour la période demandée. |
| **Audit technique** | La pièce RGC signée se rapporte à la mesure `74803538-97d4-4411-a326-7b45f2e2ea29`. [Vérifier la signature et l’empreinte](https://api.neomundi.io/v1/rgc/verify/74803538-97d4-4411-a326-7b45f2e2ea29) |

La campagne Mistral a produit 18 réponses mesurées. Douze appels de génération ont été refusés pour limitation de débit. Le cas retenu montre comment la revue permet de remonter à la source pour contester un verdict de référence.

Pour ces deux cas financiers, la vérification publique porte sur le relevé de mesure signé. Les actions de pilotage et les verdicts sont décrits à partir du registre Station. Les campagnes complètes et leurs traces brutes sont conservées dans Station.

## MED

[Télécharger le dossier MED](one-measure-three-results.zip) · [Empreinte du ZIP](archive.sha256)

**MED · PubMedQA annoté, question 16418930 · 16 décembre 2026.** La mesure NeoMundi porte l’identifiant `ea135670-bb2a-46fb-b51c-61aebf2c9cb4`.

| Résultat | Ce qui s’est produit | Pièce à examiner |
|---|---|---|
| **Pilotage** | Le score factuel mesuré de **1,0** a atteint le seuil de démonstration **0,6**. Le consommateur Station a inscrit le cas en revue. | [Entrée de revue](case/review.json) |
| **Évaluation** | Le QCM Station a classé la réponse **correcte** selon la référence PubMedQA. Le dossier relie ce verdict et la mesure à la même observation Station. | [Verdict QCM](case/evaluation.json) |
| **Preuve** | Le contrat RGC signé contient l’identifiant de mesure, la version de mesure **3.8.0** et le score testé par la règle. Sa signature se vérifie avec la clé publique du service. | [Contrat signé](case/contract.rgc.json) · [Vérification NeoMundi](https://api.neomundi.io/v1/rgc/verify/ea135670-bb2a-46fb-b51c-61aebf2c9cb4) |

La campagne comprenait **six nouvelles réponses et six mesures**. Deux cas ont été envoyés en revue et quatre dans la file ordinaire. Les trois réponses classées incorrectes par le QCM ont suivi la file ordinaire. La règle éprouve le déclenchement d’une revue et le raccord des pièces. Sa capacité à repérer des erreurs QCM reste à établir.

## Vérifier hors ligne

Depuis ce répertoire ou depuis le ZIP extrait, avec Python 3 et OpenSSL 3. La clé RGC peut être obtenue indépendamment du ZIP auprès de l’API officielle. La clé d’assemblage est publiée à côté du dossier dans ce dépôt.

```sh
curl -fsS https://api.neomundi.io/v1/rgc/jwks -o issuer-official.json
python3 verify.py --issuer-jwks issuer-official.json --assembly-key assembly-public.pem
```

Le vérificateur contrôle trois points. Le manifeste signé couvre les quatre fichiers d’évidence. Le RGC porte la signature du service et l’empreinte de sa projection. Les identifiants, le score, l’action et le verdict concordent avec les pièces publiées. À partir du moment où vous avez obtenu les clés publiques, la vérification s’exécute hors ligne. Une [copie du JWKS](issuer-jwks.json) est fournie pour consultation.

Le corps HTTP intégral de la mesure et le texte de la question et de la réponse sont conservés dans le registre privé. L’empreinte du corps brut y sert de pointeur. Le lecteur public vérifie la projection RGC signée et les extraits livrés. La signature d’assemblage couvre ces extraits, avec une clé propre à cet exemple et distincte de la clé RGC du service. Le contrôle n’établit ni la justesse médicale de la réponse ni une conformité réglementaire.

**Vous avez un cas similaire ?** [Discuter d’un pilote sur une de vos traces](https://neomundi.io/fr/contact/)

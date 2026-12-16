# Une mesure, trois résultats

[English](README.md) · [Télécharger le dossier](one-measure-three-results.zip) · [Empreinte du ZIP](archive.sha256)

**Une réponse IA est envoyée en revue. Pouvez-vous retrouver le signal qui a déclenché la revue, le verdict d’évaluation et la pièce d’audit qui les relie ?** Dans ce cas réel, NeoMundi a mesuré la réponse une fois. La même mesure est identifiable dans les trois résultats.

## Un cas réel dans Station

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

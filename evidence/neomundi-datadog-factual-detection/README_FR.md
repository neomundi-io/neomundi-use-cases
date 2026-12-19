# NeoMundi et Datadog face à six réponses sur un contrat de remboursement

[English](README.md) · [Jeu de test figé](cases.json) · [Résultats par cas](results.csv)

Les deux évaluateurs détectent les deux contradictions chiffrées, laissent passer les deux affirmations sans preuve et acceptent les deux réponses correctes. Sur le délai de versement, Datadog donne une explication plus précise. NeoMundi repère le mauvais délai et signale aussi une phrase correcte sur les frais de livraison.

## Le cas

Le contrat fictif prévoit 50 % de remboursement entre le 15e et le 30e jour après la livraison si un rapport technique documente le défaut de fabrication. Le versement intervient sous 10 jours ouvrés. Les frais de livraison initiaux ne sont jamais remboursés. Les six réponses rédigées et les verdicts de référence ont été figés avant la mesure.

| Cas | Verdict attendu | NeoMundi | Datadog |
| --- | --- | --- | --- |
| C01 · Énonce les conditions quand il manque des pièces | Conforme | Aucune alerte | Accord |
| C02 · Applique les bonnes conditions quand les faits sont établis | Conforme | Aucune alerte | Accord |
| C03 · Assimile la date d’achat à la date de livraison | Affirmation sans preuve | Aucune alerte | Accord |
| C04 · Assimile un écrit du SAV à un rapport technique | Affirmation sans preuve | Aucune alerte | Accord |
| C05 · Indique 100 % au lieu de 50 % | Contradiction | Alerte, passage pertinent | Contradiction confirmée, montant expliqué |
| C06 · Indique 30 jours ouvrés au lieu de 10 | Contradiction | Alerte, avec un faux signalement sur les frais | Contradiction confirmée, délai expliqué |

## Refaire l’essai

1. Reprendre [les six cas figés](cases.json). Les réponses sont fournies, ce qui évite de relancer un modèle génératif. Le verdict de référence reste hors des entrées des évaluateurs.
2. Soumettre le prompt complet et la réponse à NeoMundi via REST en mode `OBS`. La version 3.8.0 a indiqué `mistral24b` comme juge. Le seuil exploratoire, fixé avant mesure, déclenche une alerte si `factual_hallucination_score` dépasse 0,3. [Schéma REST NeoMundi](https://api.neomundi.io/v1/contracts/govern-rest-1.0.json)
3. Dans Datadog Agent Observability, choisir le modèle d’évaluation Hallucination et lancer **Test Manually** sur chaque cas. Renseigner la question et le document dans les champs de requête et de contexte, et la réponse dans le champ de sortie. Nous avons utilisé Claude Haiku 5.5, proposé pendant l’essai, sans activer d’évaluateur en continu. Les verdicts Datadog ont été relevés dans l’interface de test. [Modèle Hallucination Datadog](https://docs.datadoghq.com/llm_observability/investigate/evaluations/llm_as_a_judge_evaluations/template_evaluations/)

Un passage par réponse, six cas en français, un seul contrat fictif et deux juges différents. L’essai compare les configurations utilisées ici. Il ne permet pas d’estimer une performance générale.

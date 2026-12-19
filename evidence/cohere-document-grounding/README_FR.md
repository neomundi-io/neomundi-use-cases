# Ancrage documentaire pour les assistants IA

[English](README.md) · [Corpus fictif](fixtures.json) · [Résultats par cas](resultats.json)

Une bonne citation peut accompagner une réponse fausse. Dans cet essai, l’article de référence fixe un remboursement à **15 €**, tandis que l’assistant annonce **50 €** et cite le bon article. Le juge documentaire Cohere, appelé par NeoMundi, relève l’affirmation à 50 €. Avec la réponse à 15 €, il indique l’article qui l’appuie.

## Où l’utiliser

| Usage | Ce que permet le signal |
| --- | --- |
| **Support client** | Repérer des montants, délais ou conditions qui contredisent la politique applicable, puis orienter le dossier vers une revue. |
| **Assistant sur une base documentaire** | Voir quels passages appuient la réponse et quelles affirmations demandent une vérification. |
| **Évaluation d’un assistant RAG** | Rejouer les mêmes questions et les mêmes documents après un changement de modèle, de prompt ou de recherche. Comparer les erreurs et les affirmations non étayées. |

## Résultat de l’essai

Sur huit réponses fictives, le juge a identifié l’affirmation en cause dans les **cinq réponses erronées**. Les **trois réponses correctes** ont obtenu le score 1,0 et une citation de l’article attendu. Lors du test d’activation, le même texte erroné soumis sans document a renvoyé un bloc d’ancrage absent. Les onze observations ont été relues via l’API. NeoMundi a renvoyé la version de mesure 3.8.0 et le modèle déclaré `command-a-03-2025`.

Chaque cas porte sur une affirmation principale et un seul article court. Le signal évalue l’appui dans les documents fournis. La véracité et l’exhaustivité de ces documents, les réponses mixtes et les désaccords entre sources demandent des vérifications distinctes.

## Comparer le juge de factualité et le juge documentaire

Sur un corpus distinct de douze réponses fictives, le juge de factualité a signalé **4 erreurs sur 6**, avec **0 fausse alerte sur 6 réponses correctes**. En ajoutant Cohere, le contrôle a signalé **6 erreurs sur 6**, avec **1 fausse alerte** sur une réponse qui reconnaissait correctement l’absence d’information. Les deux variantes recevaient les mêmes réponses et le même extrait. Cohere a ajouté la détection de deux affirmations plausibles sans appui. [Qualification détaillée, mesures et rejeu](comparatif/RESULTATS.md)

## Activer et reproduire

Avec un compte disposant de la fonction d’ancrage documentaire, envoyer à `POST /v1/govern` une interaction en mode `OBS`. Mettre la question dans `llm_prompt`, la réponse dans `llm_response` et les sources dans `documents`. Chaque document contient `title` et `text`. Le serveur doit disposer du juge activé et autorisé. Vérifier `rag_grounding.judge_mode: "chat"`, puis lire `grounding_score`, `citations` et `ungrounded_claims`. Conserver un résultat absent comme absent.

Pour refaire exactement l’essai, utiliser le [corpus](fixtures.json). Le [lanceur](run.py) reproduit le test d’activation puis le panel avec le compte de vérification DevRel. Le fichier de résultats public donne les observations utiles par cas. [Contrat API](https://github.com/neomundi-io/neomundi-python-sdk/blob/main/docs/CONTRAT_API.md) · [Comparatif LlamaIndex et contrôle des citations](https://github.com/neomundi-io/neomundi-integrations/blob/main/comparisons/llamaindex-support/README.md)

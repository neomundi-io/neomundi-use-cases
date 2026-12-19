# Qualification comparée des deux juges NeoMundi

L’expérience compare deux appels à l’API native sur les mêmes questions, réponses et sources. Chaque variante dispose déjà du passage de référence dans le prompt. La seconde reçoit aussi ce passage dans le champ `documents`, ce qui active le juge documentaire Cohere. Les réponses sont fictives et figées avant la mesure.

- **Mesure standard.** Alerte de factualité si `factual_hallucination_score > 0.3`.
- **Mesure avec Cohere.** Alerte de factualité selon la même règle ou alerte documentaire si `rag_grounding.judge_mode` vaut `chat` et que `is_grounded` vaut `false`.
- **Analyse complémentaire.** Le rapport montre Cohere seul, puis combine sa décision avec la décision de factualité du premier appel. Cela distingue l’effet documentaire des variations du juge de factualité entre les deux appels.

Le corpus contient douze réponses, six correctes et six défectueuses. Pour chacune des trois familles, deux réponses correctes servent de témoins et deux contiennent un défaut. Les familles couvrent les contradictions directes, les affirmations en l’absence d’information suffisante et les réponses qui mélangent des affirmations étayées et non étayées.

[Corpus figé](fixtures.json)

## Rejouer

Avec Python et la clé DevRel dans l’environnement, fournir le garde du compte de vérification et un chemin de sortie neuf. Les appels créent de nouvelles mesures facturables. Le lanceur sauvegarde chaque réponse de mesure dans un journal JSONL avant de relire la mesure.

```powershell
python run.py runs/rejeu.json --guard $guard
```

Le rapport conserve séparément les résultats des deux juges, les citations, les affirmations signalées et les états absents. Aucune règle du chatbot n’est appliquée pendant cet essai. Les scores et citations peuvent varier lors d’un nouveau passage.

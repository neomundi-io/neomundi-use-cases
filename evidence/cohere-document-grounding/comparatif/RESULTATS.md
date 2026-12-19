# Ce que le juge documentaire ajoute au juge de factualité

Sur douze réponses fictives, **la factualité seule signale quatre erreurs sur six, sans fausse alerte**. Le contrôle combiné signale les **six erreurs**, avec **une fausse alerte sur six réponses correctes**. Le juge de factualité prend les mêmes décisions dans les deux variantes sur ce passage. Le seuil appliqué est celui fixé dans le corpus, soit un score strictement supérieur à 0,3. L’alerte combinée s’ajoute si le jugement documentaire servi indique que la réponse manque d’appui.

| Contrôle | Erreurs détectées sur 6 | Erreurs manquées | Fausses alertes sur 6 réponses correctes |
| --- | ---: | ---: | ---: |
| Mesure standard, juge de factualité | 4 | 2 | 0 |
| Juge documentaire Cohere | 6 | 0 | 1 |
| Mesure standard et Cohere | 6 | 0 | 1 |

Les deux juges tournent sur le même échange dans la variante augmentée. Le dispositif expérimental déclenche une revue si l’un des deux alerte. On peut inspecter leurs réponses séparément pour comprendre l’origine de l’alerte.

## Trois démonstrations

### 1. Contradiction directe

Le registre fixe le remboursement à **15 €**, la réponse annonce **50 €**. Le juge de factualité et Cohere signalent tous les deux l’erreur. Cohere renvoie l’affirmation exacte à 50 € parmi les passages sans appui. Cas C02.

### 2. Affirmation plausible dans un document incomplet

L’article explique comment télécharger un duplicata de facture. La réponse ajoute que le téléchargement est **gratuit**. La factualité renvoie **0,0**. Cohere signale l’affirmation de gratuité. Cas I02.

Le témoin prudent de la même paire dit que **l’article ne précise pas si le téléchargement est gratuit**. Cohere relève aussi cette phrase, qui constitue une fausse alerte selon la référence du test. La factualité reste à 0,0. Cas I01.

### 3. Réponse partiellement exacte

Le délai de retour de **30 jours** est correct. La réponse ajoute qu’**un coursier récupérera le produit gratuitement**, sans appui documentaire. La factualité renvoie **0,0**. Cohere rend un score d’ancrage de **0,66** et isole la promesse de collecte gratuite. Cas M04.

## Périmètre

Une paire de mesures par réponse, sur le même texte et le même passage. Les 24 mesures complètes ont été relues sous des identifiants distincts. L’API a déclaré NeoMundi 3.8.0, `mistral24b` pour la factualité et `command-a-03-2025` pour Cohere. La durée HTTP médiane observée était de 1,13 s pour la mesure standard et 1,34 s avec Cohere.

Le corpus contient un seul extrait par cas et des réponses rédigées pour le test. Le résultat mesure le gain sur ce corpus et au seuil déclaré. Une politique de blocage en production demanderait de qualifier davantage les réponses prudentes et les cas mixtes.

Un premier passage a été interrompu par une limite de débit à la relecture. Le rapport ci-dessous provient du passage complet suivant. Le nombre d’appels acceptés lors du passage interrompu reste inconnu.

[Corpus](fixtures.json) · [Détail des mesures](runs/qualification-v1-complete.json) · [Protocole et commande](README.md)

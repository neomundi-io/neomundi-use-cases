# OpenGateLLM — quatre cas d’usage administratifs

[English](README.md) · [Connecteur et protocole](https://github.com/neomundi-io/neomundi-opengatellm-connector)

NeoMundi a testé une instance auto-hébergée d’OpenGateLLM avec des questions synthétiques. Le connecteur lit les métadonnées des appels réussis. Un banc d’essai séparé examine les réponses et signale les affirmations à vérifier. Le service institutionnel Albert API est hors du périmètre.

## Résultats

| Question | Ce que l’essai a mis en évidence |
| --- | --- |
| **RSA · Quelles pièces fournir ?** | Sur huit réponses à la même question, six ont été signalées. La lecture des réponses a confirmé que trois d’entre elles donnaient des numéros Cerfa différents pour un même formulaire. [Données](https://github.com/neomundi-io/neomundi-opengatellm-connector/tree/main/experiments/20261224_stability/) |
| **France Travail · Quels droits et quels montants ?** | Trente réponses sur cinq situations synthétiques. Pour le cumul emploi-chômage, six réponses à la même question ont donné des indications incompatibles, dont une annonçant la suppression de l’allocation. [Données](https://github.com/neomundi-io/neomundi-opengatellm-connector/tree/main/experiments/20261224_france_travail/) |
| **Impôts · Une affirmation est-elle étayée par la source ?** | Trente réponses ont été signalées. Sur un cas de prélèvement à la source, l’évaluateur documentaire a isolé une date et une référence de décret que le document fourni n’étayait pas. [Données](https://github.com/neomundi-io/neomundi-opengatellm-connector/tree/main/experiments/20261225_impots/) |
| **Santé · Un remboursement est-il expliqué de façon cohérente ?** | Trente réponses ont été signalées. Une même réponse sur les indemnités journalières donnait trois plafonds contradictoires. Certains résultats d’ancrage étaient partiels. [Données](https://github.com/neomundi-io/neomundi-opengatellm-connector/tree/main/experiments/20261225_sante/) |

## Ce que NeoMundi améliore

Sur une réponse France Travail déjà identifiée comme problématique, l’évaluation générique a produit un score de factualité. Avec le texte de référence, l’évaluateur documentaire a isolé **dix affirmations non étayées**, avec des extraits à vérifier. Un relecteur peut ainsi retrouver ce qu’il doit contrôler. L’essai mesure ce gain de diagnostic. Il n’évalue pas une correction des réponses du modèle. [Comparaison avec et sans référence](https://github.com/neomundi-io/neomundi-opengatellm-connector/blob/main/docs/EXPERIMENTATION_MATRIX.md#7-activating-cohere-document-grounding--sharper-cited-detection)

Un signal mérite une relecture. Ces essais bornés documentent un modèle et une instance de test. Les textes de réponse passent par le banc d’essai séparé : le connecteur `usage` lit uniquement les métadonnées disponibles. [Limites et portée](https://github.com/neomundi-io/neomundi-opengatellm-connector/blob/main/LIMITATIONS.md)

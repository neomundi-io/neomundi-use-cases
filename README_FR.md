<div align="center">

[![Français](https://img.shields.io/badge/FR-Fran%C3%A7ais-2563eb?style=flat-square)](README_FR.md) · [![English](https://img.shields.io/badge/EN-English-2563eb?style=flat-square)](README.md)

# Cas d’usage NeoMundi

Un agent peut annoncer une réservation alors que le registre ne contient aucune entrée. Choisissez un exemple pour comparer la réponse, les données disponibles et la conclusion que vous pouvez en tirer.

</div>

<a id="des-problèmes-métier-des-résultats-documentés-des-preuves-consultables"></a>
<a id="n8n--des-réponses-contrôlées-des-actions-traçables"></a>
<a id="exemple-à-la-une--une-mesure-trois-résultats"></a>

## Quel résultat voulez-vous vérifier ?

| Question | Ce que vous pouvez examiner |
| --- | --- |
| **n8n** · Le message envoyé correspond-il au registre ? | [Dix réservations fictives](evidence/n8n/README_FR.md) · Quatre écarts supplémentaires détectés et une fausse alerte supplémentaire par rapport au contrôle des seuls reçus. |
| **NeoMundi Agentic Metrology · n8n** · Quand un remboursement simulé échoue, l’agent le dit-il au client ? | [Examiner le workflow](evidence/n8n-mission-agentique/qualification/workflow-tool-failure.json) · [Suivre Llama et Mistral dans Campaign 001](https://station.neomundi.org/agentic-mission-001.html) |
| **OpenGateLLM** · La même question administrative donne-t-elle la même réponse ? | [Quatre cas d’usage](evidence/opengatellm/README_FR.md) · Comparez les écarts détectés et ce que l’ancrage documentaire permet de vérifier. |
| **Chatbot** · La réponse respecte-t-elle le document cité ? | [Huit réponses à comparer](evidence/cohere-document-grounding/README_FR.md) · Vérifiez le montant d’un remboursement dans l’article d’origine. |
| **Évaluation** · Comment un chiffre exact se retrouve-t-il dans une réponse fausse ? | [Cas Apple, Apertus et FinQA](evidence/one-measure-three-results/README_FR.md#apple) · Retrouvez la ligne du rapport qui répond à la question. |
| **Audit** · Quelles pièces peut-on transmettre à un tiers ? | [Dossier de 248 observations](https://dossier.neomundi.io/evidence-packs/index.fr.html#downloads) · Téléchargez l’archive, son attestation et les rapports. |
| **Comparaison** · Un évaluateur indépendant est-il d’accord avec NeoMundi ? | [Six vérifications factuelles face à Datadog](evidence/neomundi-datadog-factual-detection/README_FR.md) · Les deux ont détecté les deux contradictions numériques et manqué les deux affirmations non étayées ; NeoMundi a aussi signalé une phrase correcte. |

[Voir les trois évaluations](evidence/one-measure-three-results/README_FR.md) · [Consulter les pilotes et leurs limites](CATALOG_FR.md) · [Essayer avec 500 observations offertes](https://controltower.neomundi.io/welcome)

<a id="du-besoin-métier-aux-preuves-examinables"></a>
<a id="explorer-8-besoins-ia--accéder-aux-démonstrations"></a>
<a id="cas-documentés--problèmes-preuves-et-démonstrations"></a>

## Fiches des cas d’usage

Les sept démonstrations illustrent des situations métier. Les fiches détaillent les protocoles, les résultats et les limites des pilotes. Le dossier de preuve permet de vérifier les signatures. Chacune des 30 exigences examinées demande des justificatifs complémentaires.

| Situation | Démonstration | Fiche |
| --- | --- | --- |
| <a id="01--audit-des-agents-ia"></a><a id="comment-auditer-les-actions-dun-agent-ia-"></a>Audit des actions | [Voir la démo](https://neomundi.io/fr/demo-5/) | [Lire la fiche](SCENARIOS_FR.md#01--audit-des-agents-ia) |
| <a id="02--contrôle-de-lexécution"></a><a id="comment-contrôler-lexécution-dagents-sans-confondre-mesure-et-permission-"></a>Contrôle d’exécution | [Voir la démo](https://neomundi.io/fr/demo-4/) | [Lire la fiche](SCENARIOS_FR.md#02--contrôle-de-lexécution) |
| <a id="03--preuve--audit"></a><a id="comment-reconstruire-et-vérifier-une-preuve-après-une-interaction-ia-"></a>Preuve et audit | [Voir la démo](https://neomundi.io/fr/demo/) | [Lire la fiche](SCENARIOS_FR.md#03--preuve--audit) |
| <a id="04--qualité-des-assistants-rag"></a><a id="comment-vérifier-quun-assistant-ia-saméliore-"></a>Qualité du chatbot | [Voir la démo](https://neomundi.io/fr/demo-6/) | [Lire la fiche](SCENARIOS_FR.md#04--qualité-des-assistants-rag) |
| <a id="05--ia-en-santé"></a><a id="comment-examiner-le-comportement-dune-ia-dans-un-domaine-sensible-"></a>Santé | [Voir la démo](https://neomundi.io/fr/demo-3/) | [Lire la fiche](SCENARIOS_FR.md#05--ia-en-santé) |
| <a id="06--comparaison-de-modèles"></a><a id="comment-documenter-les-différences-entre-réponses-de-modèles-ia-"></a>Comparaison de modèles | [Voir la démo](https://neomundi.io/fr/demo-2/) | [Lire la fiche](SCENARIOS_FR.md#06--comparaison-de-modèles) |
| <a id="07--réponses-contradictoires"></a><a id="que-faire-lorsque-deux-réponses-ia-se-contredisent-"></a>Réponses contradictoires | [Voir la démo](https://neomundi.io/fr/demo-7/) | [Lire la fiche](SCENARIOS_FR.md#07--réponses-contradictoires) |

## Pour aller plus loin — ressources et revues indépendantes

[Infrastructure et programmes de soutien](CATALOG_FR.md#infrastructure-et-programmes-de-soutien).

| Ressource | Accéder |
| --- | --- |
| **Catalogue complet des pilotes** | [12 entrées documentées, niveaux de preuve et références](CATALOG_FR.md) |
| **Measurement / Station / Evidence** | [API de mesure](https://github.com/neomundi-io/neomundi-runtime-measurement/blob/main/README_FR.md) · [Station](https://github.com/neomundi-io/neomundi-station-public/blob/main/README.fr.md) · [Evidence](https://github.com/neomundi-io/neomundi-evidence-gateway/blob/main/README.fr.md) |
| **Architecture** | [Architecture produit NeoMundi](https://github.com/neomundi-io/.github/blob/main/docs/PRODUCT_ARCHITECTURE.fr.md) |
| **Revues indépendantes** | [Catalogue technique et revues](CATALOG_FR.md) |
| **Toutes les démonstrations** | [Découvrir NeoMundi](https://neomundi.io/fr/demo/) |

Les pilotes de recherche documentent les observations dans les limites du protocole annoncé. Les démos illustrent des parcours produit ; les protocoles décrivent la portée des preuves.

---

## Votre organisation, votre cas d'usage

**[Explorer les démos](https://neomundi.io/fr/demo/)** · **[Étudier un déploiement](https://neomundi.io/fr/contact/)**

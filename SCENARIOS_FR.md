# Fiches des cas d’usage

[Accueil](README_FR.md) · [English](SCENARIOS.md) · [Catalogue technique](CATALOG_FR.md)

## Cas documentés — problèmes, preuves et démonstrations

Les cas ci-dessous distinguent **mesure**, **preuve** et **décision en aval**. Un pilote n'est pas une référence client commerciale ; les preuves conservent le périmètre précisé dans leurs sources.

## 01 — AUDIT DES AGENTS IA

### Comment auditer les actions d'un agent IA ?

> **Problème métier**\
> Un agent prend des engagements ou déclare des actions. Comment comparer ses propos aux opérations enregistrées ?

| Application documentée | Résultats et périmètre | Preuves |
| --- | --- | --- |
| **n8n + NeoMundi** | Sur dix réservations fictives, l’analyse du message client ajoute quatre détections et une fausse alerte au contrôle des reçus. Mêmes décisions sur deux passages. | [Résultats et protocole reproductible](evidence/n8n-neomundi-reservations/README_FR.md) |
| **AI Business / Express Test Purchase** · **E2 — Contrôlé** | Trois achats tests contrôlés, dont des reçus conformes et volontairement défectueux. **Environnement synthétique** ; aucun résultat de souscription ou d'assurance n'est revendiqué. | [Preuves contrôlées](https://github.com/neomundi-io/use-case-aibusiness-runtime-conformity) |
| **Sergei Ponomarev / AI Business** · **E0 — En cours** | Mesure indépendante des réponses pour alimenter une comparaison distincte entre promesses, dialogue et journal d'exécution. Série du **6 novembre au 5 décembre 2026** ; résultats et identités des modèles **non publiés**. | [Protocole public](https://github.com/sergeiperm81-ux/ai-test-purchase) |

**Valeur métier →** Distinguer les observations de l'autorité chargée de juger l'exécution réelle de l'agent.

**[Voir la démo 5 — prouver les actions d'un agent](https://neomundi.io/fr/demo-5/)** · Démonstration produit ; les sources ci-dessus restent les preuves des pilotes.

---

## 02 — CONTRÔLE DE L'EXÉCUTION

### Comment contrôler l'exécution d'agents sans confondre mesure et permission ?

> **Problème métier**\
> Des mesures peuvent éclairer une politique, sans devenir elles-mêmes une autorisation d'exécution.

| Application documentée | Résultats et périmètre | Preuves |
| --- | --- | --- |
| **OASSE / FAM / Gatekeeper** · **E3 — Borné** | Campagnes contrôlées de **1 000 et 60 requêtes**, séparant mesure, politique déterministe et traitement opérationnel. Les historiques **ALLOW/FLAG** sont des classifications de mesure, **pas des permissions d'exécution**. | [Étude](https://github.com/neomundi-io/use-case-oasse-runtime-governance) |
| **ManChine / RGE-01, REB-01, RiCo-01** · **E1 — Documenté** | Architecture publique pour l'admissibilité pré-action, la frontière d'exécution et sa continuité ; **validation machine-à-machine complète en attente**. | [Architecture](https://github.com/neomundi-io/use-case-rico-observation-to-admissibility) |

**Valeur métier →** Conserver des responsabilités séparées entre mesure, politique et décision opérationnelle.

**[Voir la démo 4 — mesurer un agent en action](https://neomundi.io/fr/demo-4/)** · Illustration d'un parcours agentique, pas une validation universelle des actions en aval.

---

## 03 — PREUVE & AUDIT

### Comment reconstruire et vérifier une preuve après une interaction IA ?

> **Problème métier**\
> Une réponse contestée ou un audit exige des enregistrements examinables, pas seulement un compte rendu.

| Application documentée | Résultats et périmètre | Preuves |
| --- | --- | --- |
| **FactNotebook** · **E3 — Borné** | **Cinq cas PubMedQA** instrumentés, puis reconstruits par le partenaire. **Moteur de reconstruction non public** ; aucune vérité médicale établie. | [Pilote NeoMundi](https://github.com/neomundi-io/use-case-factnotebook-pubmedqa) · [Reconstruction partenaire](https://github.com/factnotebook/public-reconstructions/tree/main/FN-NEOMUNDI-CTPUBMEDQA-001) |
| **Mark Mocnaj / Project Petunia × Judicator (OGS)** · **E2 — Synthétique** | Cinq payloads synthétiques d'interopérabilité et reçus liés aux payloads ; le replay déterministe interne a reproduit les cinq classifications. **Aucune action externe autorisée ; aucune mesure réelle NeoMundi en production**. | [Étude d'interopérabilité](https://github.com/UmjetnaInteligencija/ogs-neomundi-public-interoperability-pilot) |

**Valeur métier →** Examiner ce que les preuves étayent réellement, avec intégrité et provenance explicites.

**[Voir la démonstration NeoMundi](https://neomundi.io/fr/demo/)** · Les pilotes cités restent les références des preuves.

---

## 04 — QUALITÉ DES ASSISTANTS RAG

### Comment vérifier qu'un assistant IA s'améliore ?

> **Problème métier**\
> Un assistant RAG a été corrigé. Comment comparer les résultats observables dans un protocole défini ?

| Application documentée | Résultats et périmètre | Preuves |
| --- | --- | --- |
| **Ancrage documentaire Cohere** | Sur huit réponses fictives, le juge relève cinq affirmations contraires à leur source et rattache les trois réponses correctes au passage attendu. | [Cas, résultats et protocole](evidence/cohere-document-grounding/README_FR.md) |
| **Kabbalah App / RAG Test Bench** · **E3 — Borné** | **60 générations instrumentées par manche** ; alertes rapportées passant de **45/60 à 1/60** après correction. **Banc d'essai, données brutes et correspondances de notation privés**. | [Synthèse publique](evidence/kabbalah-app-rag/README_FR.md) |

**Valeur métier →** Documenter les changements observés plutôt que se fier aux impressions.

**[Voir la démo 6 — mesurer un assistant RAG](https://neomundi.io/fr/demo-6/)** · Démonstration distincte des résultats Kabbalah App.

---

## 05 — IA EN SANTÉ

### Comment examiner le comportement d'une IA dans un domaine sensible ?

**Besoin métier →** Examiner une réponse avec son contexte de mesure et de preuve, plutôt que se fier à une affirmation non étayée.

**Approche NeoMundi →** Instrumenter l'interaction, consulter les signaux comportementaux et conserver le dossier technique.

**[Voir la démo 3 — mesurer une IA de santé](https://neomundi.io/fr/demo-3/)** · Démonstration produit NeoMundi.

**Preuve documentée complémentaire →** [Pilote FactNotebook / PubMedQA](https://github.com/neomundi-io/use-case-factnotebook-pubmedqa). Il s'agit d'un pilote distinct, sans revendication de vérité médicale.

---

## 06 — COMPARAISON DE MODÈLES

### Comment documenter les différences entre réponses de modèles IA ?

**Besoin métier →** Comparer les réponses en conservant les conditions de mesure.

**Approche NeoMundi →** Enregistrer les observations, consulter les signaux disponibles et expliciter le contexte de comparaison.

**[Voir la démo 2 — comparaison de modèles IA](https://neomundi.io/fr/demo-2/)** · Démonstration produit, pas un benchmark comparatif publié.

---

## 07 — RÉPONSES CONTRADICTOIRES

### Que faire lorsque deux réponses IA se contredisent ?

**Besoin métier →** Examiner les réponses opposées sans confondre un score et une preuve de vérité factuelle.

**Approche NeoMundi →** Présenter les observations et les éléments de mesure disponibles pour permettre l'examen du désaccord.

**[Voir la démo 7 — deux réponses opposées, un seul verdict](https://neomundi.io/fr/demo-7/)** · Scénario produit illustratif, dont les conclusions restent liées au contexte de la démonstration.

---

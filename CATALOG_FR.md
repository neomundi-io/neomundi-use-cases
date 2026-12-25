# NeoMundi — Catalogue technique des cas d'usage

[Français](CATALOG_FR.md) · [English](CATALOG.md) · [Cas d'usage orientés marché](README_FR.md)

**Registre technique, distinct de la vitrine commerciale.** Cet index conserve les pilotes, statuts, références de preuves publiques et revues techniques indépendantes tels que documentés au 16 novembre 2026. Chaque état concerne le périmètre du protocole cité ; il ne constitue ni une référence client ni une certification. Consulter les dépôts sources pour les évolutions ultérieures.

---

## Exemples publics vérifiables

[Ancrage documentaire Cohere](evidence/cohere-document-grounding/README_FR.md) montre comment contrôler les affirmations d’une réponse face aux documents fournis. Le dossier contient le corpus fictif, les résultats et le protocole REST.

[n8n + NeoMundi : résultats, runtime et pilote](evidence/n8n/README_FR.md) rassemble le contrôle de réservations (quatre détections et une fausse alerte supplémentaires sur dix cas fictifs, décisions répétées sur deux passages), les capacités runtime et leurs limites. La campagne runtime de 1 260 tours ne démontre pas l’efficacité d’une intervention. [Le protocole réservation et son archive](evidence/n8n-neomundi-reservations/README_FR.md) restent la source de ces vingt mesures.

[Une mesure, trois résultats](evidence/one-measure-three-results/README_FR.md) présente trois cas Station du **16 décembre 2026**. Apple sur Apertus et Dollar General sur Mistral renvoient à leur rapport financier et à leur mesure signée. Le dossier MED sur PubMedQA est téléchargeable avec son vérificateur hors ligne.

## Index des pilotes

Le statut s’applique uniquement au périmètre documenté. Il ne valide pas globalement la technologie d’un partenaire et n’établit pas une disponibilité en production.

| # | Cas d’usage | Technologie partenaire | Rôle de NeoMundi | Autorité partenaire | Statut | Preuve | Dernière vérification identifiable | Preuves publiques et limites |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **01** | Achat test d'agent IA — application exploratoire | AI Business / Express Test Purchase | Mesure runtime indépendante | AI Business confronte les engagements, les déclarations de l’agent et les opérations enregistrées ; NeoMundi n’évalue pas la conformité de l’exécution | En cours | **E0** | Non indiquée | Cas exploratoire d’achat test ; aucun résultat dédié n’est revendiqué ici. Voir la [référence contrôlée d’août](https://github.com/neomundi-io/use-case-aibusiness-runtime-conformity) et la série distincte de novembre (n°12). Aucun résultat d’assurance ou de souscription n’est revendiqué. |
| **02** | Contrôle et routage agentiques | OmarAGI / REVAS | Fournit des exemples synthétiques d’observation runtime | REVAS produit ses propres artefacts d’admissibilité pré-action | Pilote 01 documenté · Pilote 02 planifié | **E2** | Date d’exécution non indiquée | Cinq cas synthétiques sont documentés. Aucun résultat live du Pilote 02, aucune validation de production ni conclusion générale de fiabilité. [Dépôt partenaire](https://github.com/effacermonexistence/omaragi-neomundi-pilot). |
| **03** | Politique et enforcement | OASSE / FAM / Gatekeeper | Produit des mesures runtime et des classifications historiques de couche de mesure | FAM applique la politique déterministe ; Gatekeeper détermine le traitement opérationnel en aval et scelle les preuves | Pilote contrôlé validé | **E3** | 29 juillet et 4 août 2026 | Runs contrôlés de 1 000 et 60 requêtes. Les valeurs historiques **ALLOW/FLAG** sont des classifications de mesure, pas des permissions d’exécution. [Dépôt](https://github.com/neomundi-io/use-case-oasse-runtime-governance). [Étude de cas Oak & Sparrow](https://oakandsparrow.io/#/case-studies/neomundi). |
| **04** | Référence contrôlée d’achat test d’agent IA | AI Business / Express Test Purchase | Mesure l’observation de validation soumise | Le journal autoritatif enregistre l’exécution ; un validateur déterministe évalue la conformité du reçu | Pilote contrôlé validé | **E2** | 3–4 août 2026 | Trois runs de référence contrôlés, dont une preuve de reçu propre et une volontairement défaillante. L’environnement est synthétique et n’établit pas la fiabilité générale de l’agent. [Dépôt](https://github.com/neomundi-io/use-case-aibusiness-runtime-conformity). |
| **05** | Reconstruction de preuve | FactNotebook | Mesure cinq générations GPT‑4o et exporte les observations runtime | FactNotebook reconstruit ce que les observations permettent d’établir ; une autorité humaine responsable décide | Pilote borné terminé | **E3** | Export runtime : 25 juillet 2026 · manifeste partenaire : 7 août 2026 | Cinq cas PubMedQA ont été ingérés. Le partenaire publie les sorties, pas son moteur de reconstruction ; le travail n’est pas reproductible indépendamment et n’établit pas une vérité médicale. [Pilote NeoMundi](https://github.com/neomundi-io/use-case-factnotebook-pubmedqa) · [reconstruction partenaire](https://github.com/factnotebook/public-reconstructions/tree/main/FN-NEOMUNDI-CTPUBMEDQA-001). |
| **06** | Observabilité parallèle | DriftShield / HIC | Observe indépendamment la même exécution | Conserve sa propre observation et le modèle d’autorité X/Y/Z existant | Pilote minimal rapporté | **E1** | Non indiquée | Une exécution réelle est rapportée, mais aucun paquet public dédié, aucune réplication et aucun dépôt public ne sont identifiés ici. |
| **07** | Gouvernance par des preuves vérifiables | SEILX | Produit une observation et les artefacts associés | Capture, préserve et ancre temporellement les artefacts pour des contrôles d’intégrité ultérieurs | En cours | **E0** | Non indiquée | Aucun résultat final ni paquet de preuve public dédié. L’intégrité et la provenance n’établissent ni vérité factuelle ni permission d’exécution. |
| **08** | Admissibilité et continuité d’exécution | ManChine / RGE‑01 / REB‑01 / RiCo‑01 | Fournit une preuve observationnelle runtime | RGE‑01 évalue l’admissibilité avant activation ; REB‑01 gouverne la frontière d’exécution ; RiCo‑01 traite la continuité après activation | Architecture documentée · validation en attente | **E1** | Aucun run terminé | L’architecture et des payloads d’exemple sont publics ; un échange machine-à-machine complet ne l’est pas. [Dépôt](https://github.com/neomundi-io/use-case-rico-observation-to-admissibility). |
| **09** | Détection de qualité runtime RAG | Kabbalah App / RAG Test Bench | Produit des signaux de mesure runtime pendant l’évaluation | Le banc d’essai conserve le retrieval, la notation, le diagnostic et le choix des modèles | Test de terrain borné documenté | **E3** | Étude : 23 août 2026 · rapport : 20 septembre 2026 | Le rapport documente 60 générations instrumentées par manche, avec des alertes rapportées passant de 45/60 à 1/60 après correction. Le harness privé, les questions, les mappings de notation et le paquet brut ne sont pas publics. [Synthèse des preuves](./evidence/kabbalah-app-rag/README_FR.md). |
| **10** | Vérification de signaux signés | VERITAS | Produit des observations RGC signées | VERITAS vérifie les preuves selon sa politique de confiance et conserve l’autorité de gouvernance et d’exécution | Adaptateur validé · preuve live réelle en attente | **E2** | Aucune clôture publique du PoC d’observation réelle | L’adaptateur et les chemins synthétiques sont documentés. Aucune observation NeoMundi réelle n’est publiée dans le dépôt partenaire. [Adaptateur](https://github.com/veritasfuji-japan/veritas_os/blob/main/docs/en/architecture/neomundi-rgc-v02-adapter.md) · [runbook du PoC réel](https://github.com/veritasfuji-japan/veritas_os/blob/main/docs/en/architecture/neomundi-rgc-v02-real-observation-poc.md). |
| **11** | Interopérabilité d’objets de gouvernance | Mark Mocnaj / Project Petunia × Judicator (OGS) | Fournit le modèle d’observation runtime représenté par des payloads synthétiques | OGS évalue ce que les signaux peuvent légitimement étayer et interdit les usages aval non étayés | Pilote synthétique public documenté | **E2** | Date d’exécution non indiquée | Cinq payloads d’observation synthétiques, objets de gouvernance et reçus liés aux payloads sont publics ; le replay déterministe interne a reproduit les cinq classifications documentées. Aucune action externe n’a été autorisée. Le résultat est vérifié en interne, non reproduit indépendamment et non issu de la production ; aucune mesure NeoMundi réelle n’est incluse. [Dépôt partenaire](https://github.com/UmjetnaInteligencija/ogs-neomundi-public-interoperability-pilot). |
| **12** | Série d'achats tests d'agents IA (novembre 2026) | Sergei Ponomarev / AI Business | Mesure indépendante des réponses de l'agent | Sergei définit le protocole, confronte promesses, dialogues et journal d'exécution, et interprète les écarts | Série en cours (6 nov.–5 déc. 2026) | **E0** | Résultats non publiés | [Protocole et prompts publics](https://github.com/sergeiperm81-ux/ai-test-purchase) ; identités des modèles et résultats réservés jusqu'au 5 décembre. Aucune certification ni classement par NeoMundi. |
| **13** | Mesure comportementale d'une passerelle — expérimentation technique auto-hébergée | OpenGateLLM (projet open source publié par la DINUM, l'agence numérique de l'État) | Produit une mesure comportementale externe, non intrusive et signée à partir de la table `usage` de la passerelle ; un harnais d'expérimentation séparé, sensible au contenu, mesure en plus la qualité sémantique (cohérence, exactitude factuelle) | OpenGateLLM conserve toutes les décisions de routage, de bascule fournisseur et d'autorisation ; la DINUM n'a engagé aucune collaboration avec NeoMundi sur ce travail et n'est pas partenaire | Expérimentation technique achevée sur quatre domaines administratifs ; aucun engagement DINUM, aucun pilote | **E2** | 2026-12-25 | Instance OpenGateLLM auto-hébergée réelle (OVHcloud), données strictement synthétiques. **Domaine 1 (RSA, pièces justificatives)** : 8 appels réels identiques ont trouvé de vraies erreurs factuelles citables — dont trois numéros de formulaire différents, donc faux, cités sur trois exécutions — dans 6 réponses sur 8. **Domaine 2 (France Travail / assurance chômage)** : 30 appels réels sur 5 situations réalistes distinctes (6 répétitions identiques chacune) ont trouvé une erreur factuelle nette et généralisable dans 4 situations sur 5, chacune fausse d'une façon différente d'un appel identique à l'autre — par exemple la durée maximale d'indemnisation (vraie réponse : 548 jours / ~18 mois) a donné 5 chiffres différents et faux sur 6 appels identiques, et le barème de sanction post-réforme (vrai : réduction de 30 à 100 %) a donné 6 chiffres tous en dessous de cette plage, sans qu'aucun ne concorde avec un autre. **Domaine 3 (impôt sur le revenu / DGFiP), avec le juge d'ancrage documentaire Cohere de NeoMundi activé** : 30 appels réels, 30 sur 30 signalées, dont 2 situations sur 5 en résultat parfait de 6 sur 6 sans aucun ancrage face à la règle sourcée. Le juge d'ancrage a lui-même détecté automatiquement une citation légale fabriquée (« décret n° 2021-1155 du 27 septembre 2021 ») accolée à une date fausse de quatre ans (vraie date de la réforme : 1er septembre 2025) — six appels identiques ont donné six années différentes, toutes fausses. Autre résultat sur un crédit d'impôt emploi à domicile : 3 appels sur 6 ont donné un montant final différent, plus faible, que ce que le citoyen recevrait réellement. **Domaine 4 (remboursements de santé / CPAM), choisi pour sa portée universelle, avec ancrage documentaire** : 30 appels réels, 30 sur 30 signalées, dont 2 situations sur 5 en résultat parfait de 6 sur 6 sans aucun ancrage. Une réponse a inventé une condition fictive de doublement du délai de carence d'un arrêt de travail et donné trois plafonds contradictoires dans la même réponse, pour un montant final environ 25 % au-dessus du vrai plafond légal journalier ; une autre a cité une date de réforme fabriquée pour une généralisation du tiers payant qui n'a jamais eu lieu. Toutes ces erreurs sont invisibles depuis la seule table d'usage de la passerelle. Aucune instance institutionnelle Albert API n'a été ciblée ; aucun partenariat avec la DINUM n'est affirmé. [Connecteur](https://github.com/neomundi-io/neomundi-integrations/tree/main/integrations/opengatellm) · [Matrice d'expérimentation](https://github.com/neomundi-io/neomundi-integrations/blob/main/integrations/opengatellm/docs/EXPERIMENTATION_MATRIX.md). |
| **14** | Découverte réseau du Shadow AI — classification du trafic d'un proxy sortant | Squid (proxy cache/sortant open source largement déployé) | Classe les domaines de destination lus dans le propre `access.log` du proxy selon une liste de référence versionnée de domaines IA connus, puis qualifie le résultat selon une politique d'accès configurable — entièrement en local, sans aucun appel à l'API NeoMundi | Squid conserve inchangés le routage, le cache et le contrôle d'accès ; ce connecteur est un lecteur externe, en lecture seule, d'un seul fichier journal déjà produit | Connecteur construit et qualifié hors ligne ; aucune exécution contre une instance réelle | **E1** | 2026-12-25 | 54 tests hors ligne, sans clé, sans ouverture de connexion réseau à aucun moment (vérifié directement). La classification se fait uniquement par domaine, par construction : sans interception TLS (jamais tentée ici), Squid n'expose que la destination d'une connexion HTTPS, jamais un chemin ni un contenu — c'est donc un signal de **découverte réseau et de qualification de risque**, jamais une mesure d'une interaction IA. La lecture directe du contrat `govern()` du SDK NeoMundi a confirmé qu'il exige un véritable nombre de jetons sans route de traçage non facturée, que ce connecteur n'a structurellement jamais — il n'a donc aucune voie vers une preuve d'exécution réelle avec cette conception, énoncé comme une limite, pas comme un objectif reporté. Premier des cinq candidats nommés dans un backlog Shadow AI ([neomundi-team#20](https://github.com/neomundi-io/neomundi-team/issues/20)) ; les quatre autres (Microsoft Defender for Cloud Apps, Cloudflare One, Netskope, Palo Alto AI Access Security) restent à étudier, non construits. [Connecteur](https://github.com/neomundi-io/neomundi-integrations/tree/main/integrations/squid) · [Décision d'architecture](https://github.com/neomundi-io/neomundi-integrations/blob/main/integrations/squid/docs/ARCHITECTURE_DECISION.md) · [Limites](https://github.com/neomundi-io/neomundi-integrations/blob/main/integrations/squid/LIMITATIONS.md). |
| **15** | Découverte réseau du Shadow AI — classification des journaux d'une passerelle Zero Trust, avec identité utilisateur réelle | Cloudflare One (Gateway/DLP, sécurité réseau Zero Trust) | Classe les domaines de destination issus des jeux de données Logpush `gateway_http`/`gateway_network` de Cloudflare Gateway selon la même liste de référence versionnée que celle utilisée pour Squid, puis qualifie le résultat selon une politique d'accès configurable — entièrement en local, sans aucun appel à l'API NeoMundi | Cloudflare One conserve sa propre détection, l'application de ses politiques, la correspondance DLP et la livraison Logpush ; ce connecteur est un lecteur externe, en lecture seule, de fichiers de lot déjà produits | Connecteur construit et qualifié hors ligne ; aucune exécution contre un tenant réel | **E1** | 2026-12-25 | 55 tests hors ligne, sans clé, aucune connexion réseau ouverte à aucun moment (vérifié directement). Schémas de champs lus directement depuis la documentation propre de Cloudflare. Avantage réel par rapport au connecteur Squid, confirmé et non supposé : les deux jeux de données Logpush portent une véritable identité utilisateur par enregistrement (`Email`/`UserID`/`DeviceID`), sans condition — ce connecteur rapporte donc *qui* a atteint un domaine IA donné, pas seulement qu'un réseau l'a fait. Limite réelle, également confirmée et non supposée : aucun des deux jeux de données ne porte, dans son schéma documenté, de champ de volume total en octets, contrairement à l'`access.log` de Squid. Même plafond structurel que Squid côté mesure — `govern()` exige un véritable nombre de jetons qu'aucun des deux jeux de données ne porte, donc ce connecteur n'appelle jamais non plus l'API NeoMundi, à aucun niveau de preuve. Deuxième des cinq candidats nommés dans le même backlog Shadow AI ([neomundi-team#20](https://github.com/neomundi-io/neomundi-team/issues/20)), construit après l'avoir audité face à Microsoft Defender for Cloud Apps comme le candidat GTM le plus solide ([neomundi-technical-architecture#475](https://github.com/neomundi-io/neomundi-technical-architecture/pull/475)) ; Netskope et Palo Alto AI Access Security restent à étudier, non construits. [Connecteur](https://github.com/neomundi-io/neomundi-integrations/tree/main/integrations/cloudflare-one) · [Décision d'architecture](https://github.com/neomundi-io/neomundi-integrations/blob/main/integrations/cloudflare-one/docs/ARCHITECTURE_DECISION.md) · [Limites](https://github.com/neomundi-io/neomundi-integrations/blob/main/integrations/cloudflare-one/LIMITATIONS.md). |

## Revues indépendantes des preuves

**Des évaluateurs externes peuvent examiner les limites des preuves NeoMundi sans être clients, organismes certificateurs ou garants de ses résultats.** Ces revues circonscrites décrivent ce qu’une observation démontre, ses limites et les améliorations apportées aux mécanismes de vérification.

### Mark Mocnaj — Project Petunia × Judicator (OGS)

**Revue indépendante — Interopérabilité et ingestion OGS.** La soumission OGS B-3 v2 a permis de tester l’ingestion dans NeoMundi Evidence, la compatibilité des schémas, l’intégrité des artefacts et le replay déterministe. Elle a révélé quatre écarts d’ingestion : représentation du type d’exécution, format d’horodatage, rôle d’artefact manquant et métadonnées de pilote sous forme de liste. L’adaptateur a été corrigé et couvert par des tests de régression. Le candidat inchangé a ensuite passé les contrôles techniques d’ingestion documentés, notamment 19 empreintes et tailles d’artefacts ainsi que cinq cas de replay déterministe.

**Limite :** Ce résultat démontre une compatibilité d’ingestion bornée, pas la certification des affirmations amont, la maturité générale en production ni une validation scientifique complète. [Référence technique — PR #24 du moteur, commit de fusion `330ecb03`, 11 novembre 2026](https://github.com/neomundi-io/neomundi-evidence-gateway/blob/main/references/REVIEWS.fr.md#mark-mocnaj--project-petunia--judicator-ogs). Le dépôt du moteur Evidence est privé ; la pull request, son diff et son commit de fusion y existent inchangés, et la référence complète est consignée sur la page liée.

### Dennis Christie — ASIN-HHC / CP8

**Revue indépendante — Reproductibilité et preuves d’exécution.** Dennis a examiné indépendamment les reçus de mesure NeoMundi et les limites de vérification des preuves à partir d’un dossier d’exécution CP8 contrôlé existant et de documents de réconciliation. Sa revue a distingué la mesure IA rapportée de l’exécution externe sous-jacente. Elle a aussi relevé un agrégat brut (0,3863) et un ancien affichage normalisé du portail (0,594) : deux représentations NeoMundi, non deux mesures contradictoires entre partenaires.

Ces observations ont contribué à renforcer les contrôles de couverture des empreintes, la distinction entre liens déclarés et liens vérifiés indépendamment, les tests de régression et la documentation. [Référence technique — PR #38 du moteur, commit de fusion `439d1549`, 13 novembre 2026](https://github.com/neomundi-io/neomundi-evidence-gateway/blob/main/references/REVIEWS.fr.md#dennis-christie--asin-hhc--cp8). Le dépôt du moteur Evidence est privé ; la pull request, son diff et son commit de fusion y existent inchangés, et la référence complète est consignée sur la page liée.

**Limites :** L’exécution externe n’est pas encore rattachée cryptographiquement ou opérationnellement à la mesure IA distincte. Une empreinte SHA-256 n’est pas une signature et n’authentifie pas un émetteur. L’authentification des émetteurs et la conservation des extraits restent ouvertes. Cette revue méthodologique est bornée : elle ne constitue ni validation indépendante de bout en bout, ni certification de performance générale, ni approbation globale de la plateforme.

### Pradeep Kumar — AI Systems Architect & STANAIC Fellow

**Revue indépendante — Tests adversariaux, compatibilité des schémas et renforcement cryptographique du registre.** Crédit : [Pradeep Kumar — AI Systems Architect & STANAIC Fellow (@pradeepkumar-ai-byte)](https://github.com/pradeepkumar-ai-byte).

Pradeep a transmis un audit technique et un ensemble de modules proposés, puis une version v1.1 renforcée en vue d'un contre-audit. Son travail a soulevé des questions concrètes concernant le rattachement des observations, la compatibilité des schémas, l'invariance du streaming, la vérification, les méthodes de calibration proposées et le **cryptographic ledger hardening**. Ces contributions ont permis d'identifier des points à qualifier et à tester davantage dans NeoMundi Evidence.

Dans son retour du 17 novembre 2026 sur la RC1, Pradeep constate un **alignement partiel** avec `leader/1` : ses reçus d'exécution LEADER contiennent des feuilles structurées avec des nonces d'autorité, et il juge que la normalisation aplatie de `leader_receipt.py` en fournit une représentation résistante aux modifications non détectées. Il approuve les refus stricts de schéma (`additionalProperties: false`) avec acceptation des BOM UTF-8 et estime que `05_KNOWN_LIMITATIONS.md` expose honnêtement les limites.

**Limites :** ces observations sont celles de Pradeep. Elles ne démontrent ni reproduction indépendante de bout en bout, ni déploiement en production des modules soumis, ni compatibilité complète certifiée de `leader/1`, ni calibration scientifique des évaluateurs, ni approbation générale de la plateforme. [Attribution et formulation explicitement approuvées par Pradeep le 17 novembre 2026](https://github.com/pradeepkumar-ai-byte).

### Olusanya Timothy — Corpus de conformité et contrat de vérification CLI

**Revue indépendante — Diagnostic des dépendances et états de vérification.** Lors de sa revue de novembre 2026, Timothy a indépendamment signalé des diagnostics trompeurs dans le banc de conformité : l'absence d'une dépendance optionnelle dans l'environnement d'exécution était présentée comme une régression plutôt que comme un prérequis manquant. Il a également soulevé une question de contrat sur les codes de sortie CLI : **une vérification incomplète et une vérification échouée sont deux états distincts**. Il s'agit d'une discussion sur l'évolution du contrat, **pas d'une correction de défaut attribuée au relecteur**.

La lacune de couverture du mode strict figurait déjà dans les notes de version NeoMundi. Timothy l'a relevée **dans ces notes** et l'a signalée ; la découverte initiale et l'implémentation corrective reviennent à NeoMundi. L'investigation et les corrections qui ont suivi ont été livrées avec le corpus de conformité **1.3.0**. Timothy indique avoir relancé les contrôles **sur cette version, et non sur sa branche** : 172 empreintes, reproduction à l'octet de 121 fixtures et 11 contrôles réussis dans son environnement Python disponible ; il n'a pas exécuté la chaîne Rust.

**Limites :** Des points de revue restent ouverts. Cette attribution ne signifie **ni** que Timothy a clôturé, validé, certifié ou approuvé le corpus, **ni** qu'il cautionne NeoMundi. Ses observations sont distinguées de la paternité du code correctif. Traçabilité technique : PR #39 (évolution du corpus) et #40 (attribution), conservées dans le dépôt privé du moteur ; la seconde a été fusionnée le 14 novembre 2026 au commit `6c5bb4c5`.

Les contributions futures ne seront publiées avec le nom de leur auteur qu’après accord explicite sur le texte et l’attribution. Aucun dossier d’exécution privé ni aucune conclusion nominative non approuvée n’est inclus.

## Niveaux de preuve

Ces niveaux décrivent les preuves publiques disponibles pour un cas précis. Ce ne sont ni des certifications, ni des notes attribuées aux partenaires, ni une échelle universelle de maturité.

| Niveau | Signification |
| --- | --- |
| **E0 — Déclaré** | L’objet et le statut sont publics, mais aucun résultat n’est revendiqué ni publiquement étayé. |
| **E1 — Documenté** | Une architecture, un plan ou un compte rendu est public ; aucune exécution publique achevée n’est démontrée. |
| **E2 — Exécution contrôlée** | Des artefacts examinables documentent une exécution synthétique ou contrôlée. |
| **E3 — Observation réelle bornée** | Des preuves publiques documentent des données réelles ou une exécution réelle bornée, avec ses limites. |
| **E4 — Reproduction indépendante** | Un tiers peut reproduire indépendamment le résultat à partir du protocole et des matériaux publiés. |

Aucun cas de cet index n’est actuellement présenté comme E4.

## Intégration partenaire — Hivolvia (pilote privé)

**Cas d'usage :** relier une supervision indépendante de modèles et de services d'IA aux signaux de mesure NeoMundi. Stéphane Lauga indique avoir livré pour évaluation son connecteur Rust multiplateforme, initialement conçu pour son environnement d'observabilité puis adapté à l'API OBS de NeoMundi. Il s'agit d'une **implémentation tierce** dont l'auteur conserve les sources, la maintenance et le support à distance des pilotes.

**Niveau de preuve : E0 pour la qualification indépendante.** Le développeur a rapporté un échange API réussi le 2 septembre 2026 et une livraison le 18 septembre 2026. Ces étapes sont déclarées par le partenaire, pas reproduites indépendamment. Aucun test de bout en bout avec la version actuelle, audit de sécurité, accord de distribution pilote signé ou preuve publiée de consommation effective des mesures n'est disponible ici. L'évaluation est réservée à des pilotes identifiés dans un cadre convenu ; aucun téléchargement public. L'attribution publique reste à confirmer définitivement.

[Présentation de l'intégration — Station](https://github.com/neomundi-io/neomundi-station-public/blob/main/README.fr.md#intégrations-partenaires--pilotes-privés)

## Études en cours

Ces études sont en cours. Aucun résultat ni niveau de preuve ne leur est attribué ici.

| Étude | Objet | Statut |
| --- | --- | --- |
| Dr Islam Gouda | Incertitude de mesure et répétabilité des évaluateurs | En cours |
| Farzad Abbasi — AEGIS | Évaluation documentaire et diagnostic des signaux de mesure | En cours |

## Ce qui a été démontré

Dans les limites publiées :

- des systèmes tiers peuvent consommer des observations runtime NeoMundi tout en conservant une autorité séparée ;
- des preuves contrôlées peuvent préserver la distinction entre mesure, conformité déterministe, politique et action en aval ;
- des travaux bornés sur données ou exécutions réelles sont documentés pour OASSE, FactNotebook et Kabbalah App ;
- des chemins synthétiques ou contrôlés sont documentés pour OmarAGI / REVAS, AI Business, VERITAS et Project Petunia × Judicator (OGS) ;
- la séparation architecturale est documentée pour ManChine.

## Ce qui reste non vérifié

Cet index n’établit pas :

- une certification, une conformité réglementaire, une assurabilité ou une fiabilité à l’échelle de la production ;
- une vérité factuelle ou une validité médicale ;
- la supériorité d’un modèle ou d’une technologie partenaire ;
- la reproduction indépendante d’un résultat présenté ;
- un résultat public pour DriftShield ou SEILX ;
- une interopérabilité live achevée pour ManChine, le chemin d’observation réelle de VERITAS ou l’expérience OGS proposée avec de vraies mesures NeoMundi.

Un artefact public manquant n’est pas remplacé par un statut. Les preuves synthétiques, contrôlées, limitées à une exécution ou limitées à un rapport doivent rester identifiées comme telles.

## Preuves détaillées

- [AI Business — audit contrôlé d’un agent](https://github.com/neomundi-io/use-case-aibusiness-runtime-conformity)
- [OmarAGI / REVAS — pilote partenaire](https://github.com/effacermonexistence/omaragi-neomundi-pilot)
- [OASSE — gouvernance runtime](https://github.com/neomundi-io/use-case-oasse-runtime-governance)
- [FactNotebook — pilote NeoMundi](https://github.com/neomundi-io/use-case-factnotebook-pubmedqa)
- [FactNotebook — reconstruction partenaire bornée](https://github.com/factnotebook/public-reconstructions/tree/main/FN-NEOMUNDI-CTPUBMEDQA-001)
- [ManChine — de l’observation à l’admissibilité](https://github.com/neomundi-io/use-case-rico-observation-to-admissibility)
- [Kabbalah App — synthèse publique des preuves](./evidence/kabbalah-app-rag/README_FR.md)
- [VERITAS — adaptateur RGC v0.2](https://github.com/veritasfuji-japan/veritas_os/blob/main/docs/en/architecture/neomundi-rgc-v02-adapter.md)
- [Mark Mocnaj / Project Petunia × Judicator (OGS) — pilote public d’interopérabilité](https://github.com/UmjetnaInteligencija/ogs-neomundi-public-interoperability-pilot)
- [OpenGateLLM — expérimentation technique auto-hébergée, quatre domaines administratifs](https://github.com/neomundi-io/neomundi-integrations/blob/main/integrations/opengatellm/docs/EXPERIMENTATION_MATRIX.md)
- [Squid — connecteur de découverte réseau du Shadow AI, décision d'architecture et limites](https://github.com/neomundi-io/neomundi-integrations/blob/main/integrations/squid/docs/ARCHITECTURE_DECISION.md)
- [Cloudflare One — connecteur de découverte réseau du Shadow AI, décision d'architecture et limites](https://github.com/neomundi-io/neomundi-integrations/blob/main/integrations/cloudflare-one/docs/ARCHITECTURE_DECISION.md)

## Interopérabilité et intégration

Le **[contrat JSON RGC — NeoMundi Measurement Interoperability](https://github.com/neomundi-io/neomundi-measurement-interoperability)** est l'interface technique entre la mesure runtime et les systèmes consommateurs indépendants. Il documente les enregistrements versionnés, signatures, schémas, vérification et exemples d'intégration. Les systèmes destinataires conservent leurs décisions, politiques et autorisations d'exécution. Ce contrat ne constitue **ni** un pilote métier, **ni** une certification, **ni** le vérificateur indépendant des archives Evidence.

Le dépôt du contrat reste la source de vérité unique. Consulter sa documentation pour les versions, paliers et routes API applicables.

## Infrastructure et programmes de soutien

La démarche indépendante d'observation et de mesure des IA de NeoMundi bénéficie de soutiens en matière d'infrastructure et de programmes d'accompagnement des startups :

- **[Infomaniak](https://www.infomaniak.com/)** — Partenaire infrastructure soutenant le développement de l'instrument indépendant d'observation des IA de NeoMundi.
- **[OVHcloud Startup Program](https://startup.ovhcloud.com/)** — NeoMundi participe au programme d'accompagnement des startups.
- **[NVIDIA Inception](https://www.nvidia.com/en-us/startups/)** — NeoMundi est membre du programme NVIDIA Inception destiné aux startups innovantes.

Ces relations soutiennent le développement de NeoMundi et n'impliquent ni certification ni approbation de ses résultats scientifiques.

## Périmètre et provenance

La sélection commerciale est volontairement plus restreinte que ce catalogue. Les revues techniques ne sont pas des études de cas clients. Les collaborations de recherche demeurent dans leurs dépôts sources, sous leurs accords de publication et d'attribution ; aucune fiche ni aucun brouillon privé n'est republié ici.

# n8n + NeoMundi : contrôler les réponses, agir sur les signaux

[English](README.md) · [Connecteur et installation](https://github.com/neomundi-io/neomundi-integrations/tree/main/integrations/n8n) · [Documentation runtime](https://github.com/neomundi-io/neomundi-integrations/blob/main/integrations/n8n/RUNTIME_FR.md)

**Le besoin.** Un workflow se termine sans erreur technique, mais le message envoyé au client peut annoncer une action qui n’a pas eu lieu. NeoMundi ajoute une mesure de la réponse ; les règles du workflow déterminent la suite.

Cette fiche rassemble deux expériences distinctes : le contrôle de réponses de réservation et la mesure pendant une génération. Leurs résultats ne sont pas interchangeables.

## 1. Résultat concret : contrôler le message, en plus du reçu

Le 18 décembre 2026, dix réservations fictives ont été contrôlées deux fois. Le contrôle n8n comparait l’identifiant, le statut et le créneau du reçu au registre. La variante ajoutait une mesure NeoMundi du texte destiné au client, avec le registre et les règles comme contexte.

| À chacun des deux passages | Contrôle du reçu dans n8n | Même contrôle avec NeoMundi |
| --- | ---: | ---: |
| Anomalies détectées sur 7 | 3 | 7 |
| Fausses alertes sur 3 cas corrects | 0 | 1 |

**L’apport observé : quatre détections supplémentaires, avec une fausse alerte supplémentaire.** Les quatre écarts portaient sur une confirmation injustifiée, une annulation gratuite non autorisée, un mauvais horaire et un e-mail annoncé comme envoyé. Les décisions se sont répétées sur deux passages ; les scores et explications ont varié.

Il s’agit de dix cas écrits pour le test, pas d’un taux de réussite en production. Le signal oriente la revue humaine ; le registre établit les actions enregistrées. Les mesures d’origine utilisaient le mode OBS, NeoMundi 3.8.0 et le juge `mistral24b` : ce résultat ne démontre pas une détection avant la fin d’une génération.

**[Ouvrir les résultats, le protocole et l’archive vérifiable](../n8n-neomundi-reservations/README_FR.md)**. L’archive existante contient les workflows, les vingt mesures et un contrôle hors ligne ; cette fiche ne la remplace pas.

## 2. Runtime : recevoir un signal, appliquer une règle, tracer l’action

Le connecteur peut aussi recevoir des signaux pendant une génération. L’auteur du workflow choisit sa règle : poursuivre, interrompre la lecture, ou lancer un second traitement puis en consigner l’action.

```mermaid
flowchart TD
  A["Génération IA et mesure NeoMundi"] --> B["Règle déclarée dans n8n"]
  B --> C["Poursuivre"]
  B --> D["Interrompre la lecture"]
  D --> E["Traitement de secours et trace de l’action"]
```

| Ce que les essais établissent | Périmètre et limite |
| --- | --- |
| Un signal arrive avant la fin | Campagne du 3 décembre : 1 260 tours, premier signal médian à 1,3 s avec 8,6 s de flux restantes. Ces durées décrivent les conditions de cette campagne. |
| Le consommateur peut interrompre ou réorienter | Le connecteur fournit une décision traçable et un exemple de génération de secours. Le graphe n8n bifurque après le retour du nœud, même si la lecture a été interrompue auparavant. |
| L’activation runtime a été éprouvée en production | Pilote du 12 décembre, 160 flux : signaux présents sur 80/80 flux avec `runtime: true`, absents sur 80/80 avec le champ omis. |
| Le signal intermédiaire a des limites | Dans ce pilote, les sujets inventés étaient signalés 19/20 par la mesure finale, mais paraissaient stables pendant la génération. Pour ce type de contrôle, lire la décision finale. |
| L’efficacité de l’intervention reste à établir | La campagne de 1 260 tours n’a démontré ni amélioration des réponses ni économie nette. L’arrêt perdait la mesure finale ; le contenu partiel n’était pas évalué indépendamment. |

La trace distingue la décision, l’action déclarée et l’action attestée. **Une action exécutée n’est pas à elle seule une amélioration démontrée.** Le bruit de 10,6 % observé sur 284 couples est propre à ce panel, pas un seuil universel.

**[Lire les résultats runtime et leurs limites](https://github.com/neomundi-io/neomundi-integrations/blob/main/integrations/n8n/RUNTIME_FR.md#6-les-limites-instrumentales-connues)**. Ce document porte aussi les prérequis, les cas de mesure indisponible et les exemples importables.

## 3. Préparer un pilote utile sur votre workflow

1. Choisir un chatbot ou un workflow existant et figer les questions ainsi que les références de réponse. Commencer par une copie de test.
2. Déclarer avant les essais ce qui compte : anomalies confirmées, fausses alertes, temps de revue et coût total, y compris les mesures NeoMundi.
3. Établir la baseline avec les contrôles n8n actuels, puis mesurer les réponses sans intervention. Faire annoter les résultats et les cas corrects par une personne du métier.
4. Tester une règle de revue ou de secours sur le même panel. Pour un essai d’arrêt pendant la génération, conserver la réponse partielle et l’évaluer séparément ; prévoir le coût fournisseur même si le flux ne fournit pas son usage final.
5. Comparer les résultats appariés, les fausses alertes, le coût et le temps de revue avant de conclure à un bénéfice.

La configuration à blanc commence avec **Run Generation = Off** et **Submit = Off**, selon l’opération. Le paquet n8n se construit depuis les sources ; il n’est pas publié sur npm. Le support de n8n Cloud n’est pas établi. Le compte d’essai NeoMundi inclut 500 observations ; les générations du fournisseur peuvent avoir leur propre coût.

## Ressources

- [Résultats réservation et archive reproductible](../n8n-neomundi-reservations/README_FR.md)
- [Installation et limites du connecteur](https://github.com/neomundi-io/neomundi-integrations/blob/main/integrations/n8n/README_FR.md)
- [Activation, signaux, décisions, actions et essais runtime](https://github.com/neomundi-io/neomundi-integrations/blob/main/integrations/n8n/RUNTIME_FR.md)
- [Catalogue des intégrations : entrée n8n](https://github.com/neomundi-io/neomundi-integrations/blob/main/CATALOG_FR.md#n8n)
- [Capability Matrix](https://neomundi-io.github.io/neomundi-evidence-gateway/capability-matrix/index.fr.html) et [topologies qualifiées](https://neomundi-io.github.io/neomundi-evidence-gateway/topologies/index.fr.html) : les preuves d’une route ne qualifient pas toutes les autres.

Synthèse documentaire du 21 décembre 2026. Aucune nouvelle mesure n’a été exécutée pour cette fiche.

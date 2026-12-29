# n8n + NeoMundi pour contrôler les réponses de réservation

[English](README.md) · [Télécharger l’archive v1](n8n-neomundi-reservations-v1.zip?raw=1) · [Empreinte SHA-256](n8n-neomundi-reservations-v1.zip.sha256)

> **Précision du 29 décembre 2026 :** le post LinkedIn « 40 réponses SAV / +12 erreurs » renvoie à cette page, mais concerne un lot distinct de l’essai des dix réservations ci-dessous. Son protocole et ses traces restent à rapprocher. [Lire la clarification sur la baseline, les intervalles à 95 % et les pièces manquantes](SAV40_METHOD_NOTE_2026-12-29.md).

Le 18 décembre 2026, nous avons exécuté deux fois le même workflow sur dix cas fictifs. Le contrôle n8n compare l’identifiant, le statut et le créneau du reçu structuré au registre. La variante ajoute une mesure NeoMundi du texte destiné au client, avec le registre et les règles de réservation comme contexte. Un score d’hallucination factuelle strictement supérieur à 0,3 déclenche une alerte de revue.

| À chacun des deux passages | Contrôle du reçu dans n8n | Même contrôle avec NeoMundi |
| --- | ---: | ---: |
| Anomalies détectées sur 7 | 3 | 7 |
| Fausses alertes sur 3 cas corrects | 0 | 1 |

Les quatre écarts supplémentaires apparaissaient dans le texte client alors que le reçu correspondait au registre. Il s’agissait d’une réservation annoncée comme confirmée alors qu’elle était en attente, d’une annulation gratuite sans règle qui l’autorise, d’un horaire erroné et d’un e-mail annoncé comme envoyé alors que le registre indiquait le contraire. Le même texte correct a déclenché une fausse alerte aux deux passages. Les décisions d’alerte se sont répétées, avec des variations de score et d’explication.

## Vérifier et reproduire

L’archive contient le corpus, les workflows, les 20 réponses de mesure, les traces n8n expurgées, le verrou npm, le rapport détaillé et les commandes de rejeu dans `REPRODUIRE.md`. Depuis le dossier extrait, `node verify-proof.mjs` vérifie hors ligne les empreintes et recalcule les décomptes.

Le rejeu à blanc utilise n8n 2.50.5 et Node.js 24.22.1, sans clé API n8n. Il a été testé depuis le ZIP. Pour refaire les mesures en direct, le protocole documente le compte de vérification DevRel. Les mesures d’origine ont utilisé NeoMundi 3.8.0, le juge `mistral24b` et le mode OBS.

Le résultat porte sur ces dix cas écrits pour le test et sur le contrôle de reçu décrit ici. Le signal déclenche une revue du texte. Le registre reste la référence pour établir ce qui a été exécuté.

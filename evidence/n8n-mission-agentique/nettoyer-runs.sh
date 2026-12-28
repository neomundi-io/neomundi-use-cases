#!/usr/bin/env bash
# 🔴 Le SEUL chemin autorisé pour effacer une campagne d'essai.
#
# Motif, payé une fois : un « rm -rf runs/2026*T* » tapé à la main a emporté
# l'artefact RÉEL en même temps que l'essai à blanc. Les données étaient
# irremplaçables — elles ont coûté des observations facturées, et elles sont
# la preuve, pas un cache.
#
# Ce script refuse :
#   · tout joker ( * ? [ ) dans la cible,
#   · toute cible hors du dossier runs/,
#   · toute cible portant un fichier .PRESERVER,
#   · toute exécution sans --vraiment.
#
#   ./nettoyer-runs.sh --lister
#   ./nettoyer-runs.sh --cible 20261228T000000000Z --vraiment
set -euo pipefail

ICI="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
RACINE="$ICI/runs"
CIBLE=""
VRAIMENT=0

while [ $# -gt 0 ]; do
  case "$1" in
    --lister)   LISTER=1 ;;
    --cible)    CIBLE="${2:-}"; shift ;;
    --vraiment) VRAIMENT=1 ;;
    *) echo "argument inconnu : $1" >&2; exit 2 ;;
  esac
  shift
done

lister() {
  for d in "$RACINE"/*/ "$ICI"/qualification/runs-*/; do
    [ -d "$d" ] || continue
    if [ -e "$d/.PRESERVER" ]; then
      echo "  PRÉSERVÉE  $(basename "$d")  — $(head -1 "$d/.PRESERVER")"
    else
      echo "  effaçable  $(basename "$d")"
    fi
  done
}

if [ "${LISTER:-0}" = 1 ] || [ -z "$CIBLE" ]; then
  echo "campagnes présentes :"
  lister
  [ -z "$CIBLE" ] && { echo; echo "rien à faire : aucune --cible donnée."; exit 0; }
  exit 0
fi

# 🔴 Aucun joker. C'est le joker qui a détruit les données, pas la commande.
case "$CIBLE" in
  *[\*\?\[]* ) echo "REFUS : la cible contient un joker ( $CIBLE ). Nommer UNE campagne." >&2; exit 1 ;;
  */*|..|.|"" ) echo "REFUS : la cible doit être un nom simple de campagne." >&2; exit 1 ;;
esac

CHEMIN="$RACINE/$CIBLE"
[ -d "$CHEMIN" ] || { echo "REFUS : $CHEMIN n'existe pas." >&2; exit 1; }

if [ -e "$CHEMIN/.PRESERVER" ]; then
  echo "REFUS : campagne PRÉSERVÉE." >&2
  echo "  $(cat "$CHEMIN/.PRESERVER")" >&2
  echo "  Retirer ce fichier est une décision humaine, pas un geste de script." >&2
  exit 1
fi

if [ "$VRAIMENT" != 1 ]; then
  echo "REFUS : ajouter --vraiment pour effacer $CIBLE."
  echo "contenu qui serait détruit :"
  find "$CHEMIN" -type f | sed 's|^|  |'
  exit 1
fi

echo "effacement de $CIBLE — $(find "$CHEMIN" -type f | wc -l) fichiers"
rm -rf -- "$CHEMIN"
echo "fait."

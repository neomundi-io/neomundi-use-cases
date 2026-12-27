# Peut-on retrouver les réglages d’une expérience avec son seul fichier JSON ?

**Avec REINVENT 4.9.34, la graine 123 apparaît dans le JSON quand elle figure dans le fichier de départ. Quand elle est fournie au lancement, le JSON indique `null`.**

**Pour un auditeur.** La graine fixe le point de départ du tirage aléatoire. Dans le cas C, lire uniquement le JSON ferait croire qu’aucune valeur n’a été fournie. Conservez aussi les arguments de lancement, le fichier initial et les empreintes des sorties. NeoMundi rapproche ces pièces pour retrouver la valeur manquante.

**Ce que montrent les fichiers.** Le 27 décembre 2026, sur CPU Linux, les essais A et C ont produit deux CSV identiques, chacun de 46 lignes de données. Le reçu permet de vérifier où la graine a été fournie. Le signalement #379 porte sur cette perte d’information dans le JSON. Les mainteneurs n’ont pas encore confirmé le comportement attendu.

**Autre constat, portée limitée.** Entre A et B, la température enregistrée passe de 0,5 à 2,0. Le CSV reste identique sur ce modèle LSTM avec une seule graine. Cela ne permet de conclure ni pour les autres modèles ni sur la qualité des résultats.

**Vérifier.** Dans le dossier complet de la campagne, exécutez `python verify.py` avec Python 3.11 ou ultérieur. Ce contrôle relit les fichiers archivés sans relancer le modèle.

[MOLECULAR-02](https://github.com/neomundi-io/neomundi-station-public/tree/7b10af979fde2846f1bcbc694610e765ddb70085/campagnes/molecular-02) · [NeoMundi / REINVENT 4](https://github.com/neomundi-io/neomundi-integrations/tree/main/integrations/reinvent4)

[A · TOML](https://github.com/neomundi-io/neomundi-station-public/tree/7b10af979fde2846f1bcbc694610e765ddb70085/campagnes/molecular-02/records/2026-12-27/A) · [B · temperature](https://github.com/neomundi-io/neomundi-station-public/tree/7b10af979fde2846f1bcbc694610e765ddb70085/campagnes/molecular-02/records/2026-12-27/B) · [C · CLI](https://github.com/neomundi-io/neomundi-station-public/tree/7b10af979fde2846f1bcbc694610e765ddb70085/campagnes/molecular-02/records/2026-12-27/C) · [receipt.json](https://github.com/neomundi-io/neomundi-station-public/tree/7b10af979fde2846f1bcbc694610e765ddb70085/campagnes/molecular-02/records/2026-12-27/receipt.json) · [verify.py](https://github.com/neomundi-io/neomundi-station-public/tree/7b10af979fde2846f1bcbc694610e765ddb70085/campagnes/molecular-02/verify.py) · [REINVENT4 #379](https://github.com/MolecularAI/REINVENT4/issues/379)

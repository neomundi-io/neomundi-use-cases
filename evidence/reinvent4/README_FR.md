# Peut-on retrouver les réglages d’une expérience avec son seul fichier JSON ?

**Avec REINVENT 4.9.34, la graine 123 apparaît dans le JSON quand elle figure dans le fichier de départ. Quand elle est fournie au lancement, le JSON indique `null`.**

**À conserver pour chaque essai**

1. La ligne de commande exacte du lancement, avec tous ses arguments.
2. Le fichier de configuration initial (TOML).
3. La version exacte de REINVENT.
4. Le fichier JSON exporté par REINVENT.
5. Les fichiers de résultats (CSV) et leurs empreintes SHA-256.

Gardez les originaux en lieu sûr. Retirez les secrets et les chemins privés des copies partagées.

**Ce que NeoMundi automatise**

Dans MOLECULAR-02, NeoMundi produit un reçu de lancement (receipt.json). Il conserve les arguments de la commande (args) et la graine inscrite dans le JSON (saved_seed). Dans l’essai C, on retrouve ainsi 123 dans les arguments alors que le JSON indique null. REINVENT seul ne produit pas ce reçu.

**Ce que montrent les fichiers.** Le 27 décembre 2026, sur CPU Linux, les essais A et C ont produit deux CSV identiques, chacun de 46 lignes de données. Le reçu permet de vérifier où la graine a été fournie. Le signalement #379 porte sur cette perte d’information dans le JSON. Les mainteneurs n’ont pas encore confirmé le comportement attendu.

**Un test distinct sur la température**

Les essais A et B ont produit des CSV identiques avec deux températures, 0,5 et 2,0. Dans REINVENT 4.9.34, le code applique ce réglage uniquement aux modèles Transformer. Cet essai portait sur un seul modèle LSTM et une seule graine. Ce résultat est donc attendu et ne fait pas partie du signalement sur la graine. [Voir le code](https://github.com/MolecularAI/REINVENT4/blob/0f075b349ed22015e0406350c6f426701bb0815d/reinvent/runmodes/setup_sampler.py#L34-L54)

**Vérifier.** Dans le dossier complet de la campagne, exécutez `python verify.py` avec Python 3.11 ou ultérieur. Ce contrôle relit les fichiers archivés sans relancer le modèle.

[MOLECULAR-02](https://github.com/neomundi-io/neomundi-station-public/tree/7b10af979fde2846f1bcbc694610e765ddb70085/campagnes/molecular-02) · [NeoMundi / REINVENT 4](https://github.com/neomundi-io/neomundi-integrations/tree/main/integrations/reinvent4)

[A · TOML](https://github.com/neomundi-io/neomundi-station-public/tree/7b10af979fde2846f1bcbc694610e765ddb70085/campagnes/molecular-02/records/2026-12-27/A) · [B · temperature](https://github.com/neomundi-io/neomundi-station-public/tree/7b10af979fde2846f1bcbc694610e765ddb70085/campagnes/molecular-02/records/2026-12-27/B) · [C · CLI](https://github.com/neomundi-io/neomundi-station-public/tree/7b10af979fde2846f1bcbc694610e765ddb70085/campagnes/molecular-02/records/2026-12-27/C) · [receipt.json](https://github.com/neomundi-io/neomundi-station-public/tree/7b10af979fde2846f1bcbc694610e765ddb70085/campagnes/molecular-02/records/2026-12-27/receipt.json) · [verify.py](https://github.com/neomundi-io/neomundi-station-public/tree/7b10af979fde2846f1bcbc694610e765ddb70085/campagnes/molecular-02/verify.py) · [REINVENT4 #379](https://github.com/MolecularAI/REINVENT4/issues/379)

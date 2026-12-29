# SAV40 — clarification méthodologique / methodological clarification

29 décembre / December 2026 · **Rapprochement des pièces en attente / evidence reconciliation pending**

## Français

### Deux expériences distinctes

Le post LinkedIn « Sur 40 réponses SAV, NeoMundi repère 12 erreurs de plus » présente un essai daté du 21 décembre 2026 : 40 cas fictifs distincts (20 réponses erronées, 20 correctes), 8 erreurs détectées sur 20 par le contrôle de référence, 20 sur 20 avec NeoMundi, et aucune fausse alerte sur les 20 réponses correctes dans la carte publiée.

Le lien court du post, `https://lnkd.in/eSb5mgwe`, mène à `README_FR.md` dans ce dossier. Or ce dossier et son archive v1 documentent **un autre essai**, exécuté le **18 décembre 2026 sur dix réservations fictives**, rejoué deux fois : 3/7 anomalies détectées par le contrôle du reçu, 7/7 avec NeoMundi, et respectivement 0/3 et 1/3 fausses alertes à chaque passage. Cette archive ne justifie pas les chiffres du post SAV40. Les deux passages ne sont pas vingt cas distincts.

La campagne `agentic-mission-001` et les qualifications du connecteur n8n sont également des expériences distinctes. Elles ne constituent pas les preuves du lot SAV40.

### Ce que signifie « n8n seul »

Le texte éditorial original du post décrit le contrôle de référence ainsi : « n8n vérifie que le reçu correspond au registre ». La variante ajoute la vérification du texte destiné au client face aux règles du SAV. Il s'agit donc, **selon cette description**, d'un contrôle de reçu configuré dans n8n, et non d'une mesure des capacités de détection de n8n en général.

Le corpus, le workflow exact, les champs comparés, les règles, les versions, les seuils et les sorties individuelles du lot des 40 cas n'ont pas été retrouvés dans les sources consultées lors de cette passe. **La description éditoriale ne remplace pas le protocole exécutable.** Il reste notamment à vérifier si les alertes des deux contrôles étaient combinées et comment les absences de mesure étaient traitées. Ne pas déduire ces paramètres de l'essai des dix réservations.

Les chiffres 8/20, 20/20 et 0/20 sont ici consignés comme **résultats annoncés dans la publication, non recalculés à partir des traces SAV40 dans cette passe**. L'absence de pièces retrouvées ne démontre pas qu'elles n'existent pas ailleurs.

### Incertitude statistique

Pour les décomptes annoncés, les intervalles binomiaux exacts bilatéraux de Clopper–Pearson à 95 % sont :

| Indicateur annoncé | Décompte | Proportion | IC exact à 95 % |
| --- | ---: | ---: | ---: |
| Rappel du contrôle de référence configuré dans n8n | 8/20 | 40 % | 19,1–63,9 % |
| Rappel du workflow avec NeoMundi | 20/20 | 100 % | 83,2–100 % |
| Taux de fausses alertes, pour chaque contrôle annoncé à zéro | 0/20 | 0 % | 0–16,8 % |

Il y a **20 exemples erronés et 20 exemples corrects**, chacun examiné par les deux variantes : ce ne sont pas deux groupes indépendants de vingt cas. Les « +12 » sont une différence de décomptes sur les mêmes cas, pas une estimation universelle du gain. Aucun intervalle ni test du gain apparié n'est établi ici sans les décisions cas par cas.

Ces intervalles caractérisent l'incertitude d'un modèle binomial sous ses hypothèses ; ils ne transforment pas un corpus fictif construit pour un essai en échantillon représentatif de la production. Ils ne valident pas non plus les traces absentes. Le résultat reste limité aux cas et à la configuration effectivement testés. Un 20/20 observé ne garantit pas une détection parfaite ; un 0/20 observé ne garantit pas l'absence de fausses alertes.

### Pièces à rattacher avant de présenter SAV40 comme reproductible

- Les 40 cas originaux, leurs références et leurs étiquettes, sans reconstitution a posteriori.
- Le workflow de référence et le workflow étendu effectivement exécutés, leurs versions, champs, règles, modèles éventuels et seuils.
- Les sorties originales par cas pour les deux variantes, les erreurs, mesures manquantes et identifiants de mesure disponibles.
- Le script de recomptage, la date d'exécution établie sur les traces et les commandes de reproduction.
- Un lien propre à ce lot et une annotation du post corrigeant son rattachement au dossier des dix réservations.

La relecture méthodologique de Farzad concerne le post de NeoMundi. Elle n'est ni l'exécution indépendante de ce benchmark ni une validation de ses données brutes. Ses travaux sur la PR #51 et le rejeu d'un evidence pack sont distincts.

## English

The LinkedIn card reporting **40 synthetic customer-support cases, 8/20 versus 20/20 detections and zero false alerts out of 20 correct replies**, dated 21 December 2026, links to this booking directory. Its v1 archive instead documents **ten synthetic booking cases run twice on 18 December**, with 3/7 versus 7/7 detections and 0/3 versus 1/3 false alerts per run. It is not the evidence for the SAV40 figures. The current agentic campaign is also separate.

The original post copy describes the baseline as **a configured n8n check matching the receipt against the ledger**; the extended workflow also checks the customer-facing text against the support rules. This is a comparison with that configured check, not with n8n's general detection capabilities. The exact SAV40 workflows, fields, thresholds, versions, alert-combination policy, corpus and per-case outputs have not been located in the sources examined in this review. The editorial description is not an executable protocol. Do not infer the missing configuration from the ten-booking experiment.

The figures above are **reported figures, not independently recomputed from SAV40 traces in this review**. Exact two-sided 95% Clopper–Pearson binomial intervals for those counts are 19.1–63.9% for 8/20, 83.2–100% for 20/20 and 0–16.8% for 0/20. Both variants examine the same 20 erroneous and 20 correct cases; these are not independent arms. No paired interval or significance claim for the +12 gain is established without the per-case decisions.

The intervals assume a binomial model and do not establish representativeness of a constructed synthetic corpus, validate unavailable traces, or guarantee production performance. Preserve the existing ten-booking archive unchanged. Reconcile the original SAV40 corpus, labels, executed workflows, versions, raw per-case outputs, missing/error outcomes and recount script before calling SAV40 reproducible. Absence from the searched sources does not prove that the records do not exist elsewhere.

Farzad's methodological comments concern NeoMundi's post; they are not an independent execution of the benchmark. His PR #51 review and evidence-pack replay are separate work.

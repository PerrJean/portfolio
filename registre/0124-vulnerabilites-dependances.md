# 0124 — Vulnérabilités des dépendances signalées par GitHub

| nature | etape | statut | cout_estime | cout_reel | modele |
|---|---|---|---|---|---|
| `defaut` | `outil` | `en cours` | 150 | | `claude-opus-5-5` |

**Relevé** : au push du 2026-12-28, GitHub annonce 8 vulnérabilités sur
`main` (2 hautes, 5 modérées, 1 basse ; onglet Security > Dependabot). Le
push ne touchait à aucune dépendance : les avis sont nouveaux, pas le code.

**Demande** (session qui a lancé celle-ci, 2026-12-28) : lister, dire pour
chacune si elle touche le site livré (`dist/`, statique) ou seulement
l'outillage, corriger par `npm audit fix` sans `--force` ; une montée de
version majeure se signale à Jean avant d'être faite.

**Coût estimé** : 150, la session seule (aucun sous-agent prévu).

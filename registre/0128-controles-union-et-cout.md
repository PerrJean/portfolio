# 0128 — Deux contrôles : titres en double des fichiers en union, coût des chantiers clos

| nature | etape | statut | cout_estime | cout_reel | modele |
|---|---|---|---|---|---|
| `chantier` | `outil` | `ouvert` | 550 | | `claude-opus-5-5` |

**Origine** : migration vers le modèle vibe-coding 4.8 (registre/0126),
contrôles nouveaux du vérifieur du modèle (section « De 4.3 à 4.4 » du guide
de migration), tranchés par Jean le 2026-12-28 : « fiche à part ».

**À faire**, deux tests dans `tests/`, joués par `npm run verifier` :
1. **Titres en double** : dans chaque fichier fusionné en union
   (`.gitattributes` : `PASSATION.md`, `JOURNAL_METHODE.md`, depuis
   registre/0126), aucun titre en double sous un même parent. Une fusion en
   union peut recopier une section entière sans conflit : ce test est la
   garde qui va avec l'union.
2. **Coût des chantiers clos** : une fiche `chantier` close porte un
   `cout_reel`, un nombre (convention, registre/0000 ; à côté de
   `registre-statut`). Les fiches closes avant l'arbitrage 0111 qui ne
   l'ont pas se recensent d'abord : exception nommée ou relevé, à trancher
   avec Jean.

**Écartés au même moment** : la taille de `PASSATION.md` (4 449 octets pour
un seuil de 15 000 au modèle) et « outil absent » (`node --test` et le hook
échouent déjà).

**Coût estimé** : 550 (convention, registre/0111), somme des rôles :
- session : 150 ;
- tests : 100 ;
- code : 100 ;
- revue : 200, deux tours de 100.

Méthode : skill complète

**Branche** : `claude/chantier-0128-controles-43f789`, worktree
`.claude/worktrees/chantier-0110-registre-4f4bc8`, partie de `0a926f6`
(`origin/main`), nom `claude/chantier-*` pour les deux vitesses du hook
(registre/0106). Dépôt public, sans CI sur l'envoi d'une branche (`M71-1`
écartée, registre/0126) : le poste juge, `npm run verifier`.

## Étape 1

### Estimation

Aucun script de relevé (registre/0111, `M62-1` écartée) : écart médian
calculé à la main sur les cinq derniers clos `Méthode : skill complète`
(`grep -l "Méthode : skill complète" registre/*.md`) : 0107 ×11,26 (50 →
563), 0108 ×3,06 (50 → 153), 0115 ×4,62 (100 → 462), 0117 ×2,37 (200 →
474), 0120 ×11,47 (30 → 344) ; médiane **×4,62**. Les cinq ont été estimés
avant la règle de registre/0111 (100 par sous-agent, 150 la session) : le
rôle qui dépasse est la session, 165 à 204 relevés (0107, 0120 ; 227 pour
0127), contre 150 prévus.

Estimation par rôle, `cout_estime` gardé à 550 ; nouvelle somme **650** :
- session : 220 (0107 : 204, 0127 : 227 ; questionnaire et clôture) ;
- spec : 50 (un sous-agent sur une page) ;
- tests : 100 (série de la spec et cassures, deux agents courts) ;
- code : 100 (deux fonctions de lecture, sans dépendance) ;
- revue : 180, deux tours de 90 (0107 : 123 pour deux tours ; 0120 : 83
  au tour 2) ;
- corrections, essai, autre : 0, sans objet.

### Carte et plafonds

`python ~/.claude/skills/architecte/outils/carte.py --racine . --paires 0` :
533 fichiers, 11 blocs, 0 hors carte. Bloc touché : `tests`, 4 783 lignes
pour 7 200 (66 %), marge 2 417. Ajout estimé : 250 lignes au plus (un test
de titres d'environ 120 lignes, sur le modèle de
`tests/plafond-lignes.test.mjs`, 90 lignes en registre/0108 ; le test du
coût, une soixantaine, plus une éventuelle liste d'exceptions). Après
l'ajout : 5 033, 70 %, sous l'alerte (5 760) ; 250 reste sous la moitié de
la marge (1 208). Fichier le plus touché, `tests/registre-statut.test.mjs`,
62 lignes (`wc -l`) pour 800, ajout 100 au plus, sous la moitié de sa marge
(369). `documentation` (fiche, journal) : sans budget.

Architecte : non requis.

### Référence du modèle

`modele/verifier` du dépôt vibe-coding (`4ba623c`), cas repris :
- titres : lignes en `^#+ ` ; une clôture ```` ``` ```` ouvre et ferme un
  bloc de code, dont les lignes ne comptent pas ; le parent d'un titre est la
  suite des titres de niveau supérieur en cours ; un titre remet à zéro ceux
  des niveaux inférieurs ; double = même ligne de titre sous le même parent ;
  fichiers : ceux dont `git check-attr merge` rend `union` ;
- coût : en-tête lu par le nom des colonnes (`nature`, `statut`,
  `cout_reel`), hors blocs de code ; accents graves et espaces retirés ;
  `chantier` et statut commençant par `clos` : `cout_reel` vide refusé. Le
  modèle n'exige pas un nombre ; la fiche, si.

### Recensement des fiches closes sans `cout_reel` numérique

Commande (Git Bash) : lecture du premier tableau de chaque fiche hors
`0000`, colonnes par leur nom, puis
`grep ' | chantier | clos' | grep -vE '\| \[[0-9]+([.,][0-9]+)?\] \|'`.
128 fiches lues : 95 `chantier`, 21 `arbitrage`, 12 `defaut`. 30 fiches
`chantier` closes sans nombre seul, toutes avant 0111 :

| Valeur de `cout_reel` | Fiches |
|---|---|
| `—` (24) | 0003, 0008, 0009, 0010, 0011, 0012, 0013, 0014, 0017, 0018, 0019, 0055, 0057, 0059, 0062, 0064, 0065, 0066, 0067, 0069, 0084, 0085, 0087, 0109 |
| `non mesurable (…)` (4) | 0002, 0029, 0035, 0106 |
| nombre à espace de milliers (2) | 0090 (`1 220`), 0094 (`1 070`) |

Relevé possible ? Les transcriptions de Claude Code du projet commencent au
2026-10-07 (le plus ancien `.jsonl` sous `~/.claude/projects/*Portfolio*`) :
rien pour les 23 fiches closes du 2026-09-28 au 2026-10-01 (même relevé,
date du statut avant le 2026-10-07 : 23, après : 7) ; pour les 7 autres,
le contexte de la session à la clôture (`get_usage`, registre/0111) ne se
relit plus.

### État de référence

`node_modules` du worktree avec playwright 1.64.1, verrou à 1.65.1 :
`npm ci` (code 0), puis `npm run verifier` sur `0a926f6` :

```
verifier : 27 fichiers de tests
ℹ tests 331
ℹ pass 331
ℹ fail 0
ℹ cancelled 0
verifier : VERT -- build 12 s, tests 117 s, total 129 s
```

## Tranché

- **2026-12-28, Jean** (questionnaire, réponse question par question) :
  1. fiches anciennes sans nombre : **exception nommée**, les 28 numéros
     listés dans le test (24 `—`, 4 `non mesurable`) ;
  2. format : **espace de milliers admise** (`1 220`) : 0090 et 0094
     passent sans retouche ;
  3. le test du coût vit **dans `tests/registre-statut.test.mjs`**, qui
     réutilise sa lecture de l'en-tête.

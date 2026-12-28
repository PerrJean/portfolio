# 0127 — La carte des blocs du code (`blocs.json`)

| nature | etape | statut | cout_estime | cout_reel | modele |
|---|---|---|---|---|---|
| `chantier` | `outil` | `clos 2026-12-28` | 350 | 514 | `claude-opus-5-5` |

**Origine** : migration vers le modèle vibe-coding 4.8 (registre/0126),
action `M42-1`, tranchée par Jean le 2026-12-28 : « fiche à part », à mener
**avant le prochain chantier de code**. Sans `blocs.json`, la skill `chantier`
appelle de toute façon la skill architecte au premier chantier de code ; la
fiche évite que cela tombe en plein chantier.

**À faire** : écrire `blocs.json` à la racine par la skill architecte
(section « Les conventions du projet ») : les blocs du code (gabarits Astro,
contenu, styles, scripts d'images `ops/images/`, vérifieur et hooks `ops/`,
tests), chacun avec ses chemins et son budget, puis lancer la carte.
Avec le même chantier :
- `M49-1` : `"entree": "<fichier HTML>"` au bloc de chaque écran ;
- `M60-1` : `"racine_servie": "dist"`, le site étant servi depuis ce
  sous-dossier après le build ;
- comparer chaque écran à ce que mesurent déjà les tests du projet (plafond
  de lignes, registre/0108) : le contrôle du projet fait foi.

**Coût estimé** : 350 (convention, registre/0111), somme des rôles :
- session : 150 ;
- autre (regard neuf de la skill architecte) : 100 ;
- revue : 100, un tour.

Méthode : texte seul (`blocs.json` est une donnée lue par la carte, ni
script, ni test, ni configuration exécutée ; skill `chantier`, « Texte
seul »). Estimation par rôle reprise à cette méthode, sans changer la
somme : session 150 ; spec 100 (relecture de la spec par un agent neuf,
au lieu du regard neuf, qui n'est dû que pour une prévision au seuil) ;
revue 100, un tour. `cout_estime` reste 350.

**Branche** : `claude/chantier-0127-blocs-27f2b5`, worktree
`.claude/worktrees/chantier-0116-matrice-654181`, partie de `e2d9c8a`
(nom `claude/chantier-*` pour les deux vitesses du hook, registre/0106).
Dépôt public, sans CI sur l'envoi d'une branche (registre/0126, `M71-1`) :
le poste juge, `npm run verifier`.

## Étape 1 : la carte et les contrôles du projet

Architecte : appelée, cas « aucun fichier de blocs » (c'est l'objet de la
fiche). Prévision du chantier : `blocs.json` (neuf), cette fiche et
`JOURNAL_METHODE.md`, tous hors des blocs de code ; aucun bloc budgété
touché, aucune décision de seuil, donc ni « Décider » ni regard neuf.

Sans `blocs.json`
(`python ~/.claude/skills/architecte/outils/carte.py --racine .`) : 530
fichiers lus par `git ls-files`, 12 blocs par défaut, sans budget ; plus gros
fichier de `src` : `src/layouts/Projet.astro`, 443 lignes.

Contrôles du projet relevés :
- **lignes par fichier** : `tests/plafond-lignes.test.mjs` (registre/0108),
  800 lignes au plus pour tout fichier suivi, binaires et `package-lock.json`
  exclus, exception nommée `public/usecase/dentalsoft/index.html` (2 612
  lignes). Règle de code (`.claude/rules/code.md`) : 500, 800 en limite dure.
- **poids servi** : aucun contrôle (`grep -ln "poids\|octets" tests/*.mjs` :
  seul `plafond-lignes.test.mjs`, qui compte des lignes).
- **sens des dépendances, doublons, taille des fonctions** : aucun contrôle ;
  taille des fonctions non mesurée.

### Constat : `"racine_servie": "dist"` refusé par la carte

`dist/` est ignoré par git (`.gitignore`, registre/0109) ; dans un dépôt, la
carte ne lit que `git ls-files`. Essai :

```
$ python carte.py --racine . --blocs blocs-dist.json --paires 0
carte.py : erreur : racine_servie : aucun fichier lu sous ce dossier : dist
```

De plus, les 21 pages sont des `.astro`, que la carte n'analyse pas
(analyseurs : JS, TS, HTML, Python, `imports.py`) : une entrée `.astro`
donnerait le poids du gabarit seul. Le seul écran HTML suivi est la démo
`public/usecase/dentalsoft/index.html`.

Mesure du site construit, hors git : `npm run build` (21 pages, 23 s), copie
de `dist/` dans le dossier temporaire de la session, un bloc par page avec son
`entree`, `"racine_servie": "."`, `"compression": "gzip"` :
`python carte.py --racine <copie>/dist --blocs blocs-dist.json --paires 0`
(78 fichiers lus sur le disque). Poids servi gzip, par paire FR / EN :

| Écran | FR | EN | Plus lourd |
|---|---|---|---|
| accueil | 21 478 | 21 332 | la page (48 %) |
| à propos | 10 619 | 10 515 | la page, la CSS commune |
| mon métier | 11 325 | 11 147 | la page (34 %) |
| 404 | 11 241 | | la page (34 %) |
| analyse NPS | 21 536 | 21 073 | la page (49 %) |
| mises en situation | 21 756 | 21 388 | la page (50 %) |
| fusion | 49 938 | 48 387 | illustrations SVG (24 %) |
| audit contenu | 114 033 | 112 254 | captures PNG (49 %) |
| tableau de bord client | 260 405 | 258 779 | photo JPG (43 %) |
| UserVoice | 320 628 | 320 487 | captures PNG (51 %) |
| matrice | 608 505 | 608 321 | captures PNG (60 %) |
| démo DentalSoft | 57 509 | | la page seule (polices en `url()` non suivies) |

Aucun contrôle de poids au projet : pas d'écart à écrire face à lui. La carte
compte toute image en `src`, même chargée en différé : ces poids majorent ce
que reçoit le navigateur à l'ouverture.

### État de référence

`npm run verifier`, sur `e2d9c8a`, dans ce worktree : premier passage rouge,
9 tests navigateur annulés (`chromium_headless_shell-1248` introuvable) : le
`node_modules` du worktree avait playwright 1.64.1 quand le verrou dit 1.65.1.
`npm ci` (code 0, playwright 1.65.1), puis :

```
verifier : 27 fichiers de tests
ℹ tests 331
ℹ pass 331
ℹ fail 0
verifier : VERT -- build 18 s, tests 89 s, total 107 s
```

## Tranché

- **2026-12-28, Jean** (questionnaire, réponse question par question) :
  1. écrans : `"racine_servie": "public"` (le dossier qu'Astro sert en « / »,
     suivi par git) et une entrée pour la seule démo DentalSoft ; pages Astro
     sans entrée, leur poids mesuré une fois ci-dessus ; `M49-1` et `M60-1`
     notées « adaptées » ;
  2. budgets de lignes des blocs de code : 1,5 fois la mesure, arrondi à la
     centaine ;
  3. plafond par fichier : 800 partout, celui du test de registre/0108 ;
     DentalSoft et `package-lock.json` hors plafond, comme dans le test.
- **2026-12-28, Jean** : spec validée après la relecture (« Validée »).

## Spec

`blocs.json` à la racine, au format de l'en-tête de `carte.py` (skill
architecte 1.4).

1. Tête : `"racine_servie": "public"`, `"plafond_lignes": 800`. Budgets :
   1,5 fois la mesure, arrondi à la centaine.
2. Blocs, dans cet ordre (un fichier va au premier bloc qui le couvre) :

| Bloc | Chemins | Lignes (mesure → budget) | Autre |
|---|---|---|---|
| `gabarits` | `src/pages/**`, `src/layouts/**`, `src/components/**`, `src/i18n/**`, `src/labo/**`, `src/content.config.ts` | 6 069 → 9 100 | `depend_de` : contenu, styles (déclaratif : la carte ne lit pas les `.astro`) |
| `contenu` | `src/contenu/**` | 1 443 → 2 200 | `depend_de` : aucun |
| `styles` | `src/styles/**` | 461 → 700 | `depend_de` : aucun |
| `demo-dentalsoft` | `public/usecase/**` | 2 612, sans budget (figée) | `entree` : `public/usecase/dentalsoft/index.html` ; `plafond_lignes` : null (exception de 0108) ; `compression` : gzip ; `depend_de` : aucun |
| `medias` | `public/**` | sans budget | captures, illustrations, icônes ; `depend_de` : aucun |
| `images` | `ops/images/**` | 3 141 → 4 700 | `depend_de` : gabarits (`ops/images/404/planche.mjs` lit `src/components/scene/poses.ts`) |
| `outillage` | `ops/**` | 540 → 800 | `depend_de` : tests (`ops/alertes/phrases-longues.mjs` charge `tests/outils.mjs`) |
| `tests` | `tests/**` | 4 783 → 7 200 | `depend_de` : outillage (`tests/dependabot.test.mjs`) |
| `verrou` | `package-lock.json` | sans budget | `plafond_lignes` : null (exclu du test de 0108, fichier généré) ; `doublons` : false ; `depend_de` : aucun |
| `configuration` | `.github/**`, `.claude/**`, `package.json`, `astro.config.mjs`, `tsconfig.json`, `dev.cmd`, `.gitattributes`, `.gitignore`, `blocs.json` | sans budget | `depend_de` : gabarits (`astro.config.mjs` charge `rehype-schemas.mjs`) |
| `documentation` | `registre/**`, `prompts/**`, `redaction/**`, `matiere/**`, `docs/**`, `*.md` | sans budget | `doublons` : false (les brouillons de `redaction/` recopient le contenu) ; `depend_de` : aucun |

3. Les quatre `depend_de` hors de `gabarits` consacrent les imports existants
   entre blocs : décision inscrite ici, au registre (skill architecte,
   « Mesurer », point 5). Le cycle `outillage` ↔ `tests` est accepté :
   `ops/alertes/phrases-longues.mjs` réutilise `tests/outils.mjs`, et un test
   vérifie l'alerte Dependabot. « `depend_de` : aucun » s'écrit `[]` : la
   carte ne contrôle le sens que des blocs qui le déclarent.
4. Écarts acceptés avec le test de 0108 : la carte exempte tout
   `public/usecase/**` (la page et ses trois polices `.woff2` aujourd'hui), le
   test la seule page ; elle ne compte pas la ligne finale sans saut de ligne,
   que le test ajoute. Le test fait foi.
5. Doublons : relevés par la carte, non bloquants ; `documentation` et
   `verrou` en sont écartés.
6. Journal : nouvelle section de vague datée du 2026-12-28 pour 0127, son
   bloc de vague complet ; puce « Migrations appliquées » : `M42-1`
   appliquée, `M49-1` adaptée, `M60-1` adaptée, chacune avec son commit ;
   puce « Mesures pour le modèle » : `M49-1` et `M60-1`, poids servi face au
   contrôle du projet (aucun).

**Spec relue** (sous-agent neuf, rôle spec, 111 926 tokens au harnais) :
7 points, tous repris
(budget de `gabarits` à 9 100, critère du signal après fusion, `M42-1`,
`depend_de: []`, poids gzip de la démo, écarts avec le test de 0108,
doublons du verrou).

**Critères d'acceptation** :
- la carte (`carte.py --racine .`) sort en code 0, 0 fichier hors carte,
  0 dépendance hors du sens déclaré ;
- chaque bloc budgété est sous 80 % ; aucun fichier en alerte au plafond de
  800 hors des deux exceptions ;
- le bloc `demo-dentalsoft` rend un poids servi de 57 509 octets gzip,
  1 fichier ;
- `M42-1`, `M49-1` et `M60-1` notées comme au point 6 ;
- après la fusion dans `main`, depuis le dépôt `vibe-coding` :
  `python outils\signal_demarrage.py --projet "C:\Users\Jean PERRIER\Portfolio"`
  ne rend plus « action de migration non notée » ;
- `npm run verifier` vert (331 tests ou plus).

## Relecture

Texte seul (skill `chantier`) : étapes 5 et 6 sautées, aucun test ni code
écrit ; à leur place, la carte (critères ci-dessus) et `npm run verifier`.

`npm run verifier` sur `24dd974` : code 0.

```
verifier : 27 fichiers de tests
ℹ tests 331
ℹ pass 331
ℹ fail 0
ℹ cancelled 0
verifier : VERT -- build 20 s, tests 151 s, total 171 s
```

| Tour | Verdict | Nature | Défauts | Tests manquants | Même famille ou nés d'une correction |
|---|---|---|---|---|---|
| 1 | NE PASSE PAS | complet, sur `24dd974` (94 118 tokens au harnais) | 2 (journal : puce « Vérification » sans durée, puce « Fiches closes » sans coûts) | 0 | 0 |
| 2 | PASSE | ciblé, sur `f99a43c` : diff des corrections et tête du journal (81 359 tokens au harnais) | 0 | 0 | 0 |

Tour 1 : `blocs.json` conforme à la spec point par point ; carte en code 0,
0 hors carte, `hors_sens` vide pour les onze blocs ; refus de `dist`
reproduit (code 2). Les deux puces corrigées : les seules de la section qui
renvoyaient à la fiche au lieu de donner le chiffre (`grep -n "voir registre/0127" JOURNAL_METHODE.md` :
aucune autre ligne après correction).

Tour 2 : les deux puces au format de la tête du journal, chiffres conformes
à la fiche (218 + 112 + 94 = 424, ×1,21 avant ce tour). Deux remarques non
bloquantes, reprises à la clôture : le coût par rôle écrit ici, source du
journal ; le numéro de la CI `deploy.yml` relevé (ci-dessous).

## Clôture

**Coût réel : 514** (milliers de tokens, convention de registre/0111) :
contexte de la session au relevé de clôture, 227 (`get_usage` : 226 566
tokens), plus chaque sous-agent au harnais.

| Rôle | Estimé | Réel |
|---|---|---|
| session | 150 | 227 |
| spec (relecture de la spec) | 100 | 112 (111 926) |
| revue | 100 (un tour) | 175 : tour 1, 94 (94 118) ; tour 2, 81 (81 359) |
| total | 350 | 514, écart ×1,47 |

**Cause de l'écart** : la revue a pris deux tours au lieu d'un (+75), les
deux défauts du tour 1 venant de puces du journal laissées à remplir à la
clôture ; la session a dépassé de 77, pour le constat sur `dist`
(build, copie hors de git, mesure des 22 écrans) et pour le premier
`npm run verifier` rouge (playwright du worktree, `npm ci`, second passage).
Mesure complète : aucun sous-agent sans relevé.

**Écart médian, méthode texte seul** (cinq derniers clos, 0127 compris) :
0116 ×1,91, 0118 ×1,88, 0122 ×1,11, 0126 ×1,81, 0127 ×1,47, médiane
**×1,81** (avant 0127, de 0113 à 0126 : ×1,88). Au-delà de ×1,5 : le rôle
qui dépasse est la revue, prévue à un tour quand trois des cinq fiches en
ont pris deux ou plus ; prévoir deux tours pour un texte seul qui écrit au
journal ou dans plus d'un fichier.

**Modèles** : `claude-opus-5-5` pour la session et les trois sous-agents ;
aucun modèle d'exécution, aucune remontée.

**Décisions hors spec** : aucune. Le remplacement de `dist` par `public`,
la mesure de `dist` sur une copie et les budgets sont au tranché de Jean.

**CI** : `deploy.yml` sur `e2d9c8a` (fusion de 0126), run 52287481911,
succès, 99 s (`gh run list --workflow deploy.yml`) ; aucune CI sur l'envoi
d'une branche. Celle de la fusion de 0127 dans `main` se relève à la vague
suivante.

## Reste

- Le signal du démarrage se juge après la fusion dans `main`, depuis
  `vibe-coding` : `python outils\signal_demarrage.py --projet
  "C:\Users\Jean PERRIER\Portfolio"` ne doit plus rendre « action de
  migration non notée ». Essai sur le journal de la branche
  (`migrations.ligne_migration`) : `None`.
- Cycle `outillage` ↔ `tests` accepté (spec, point 3) : `tests/outils.mjs`
  pourrait passer dans un module commun si un troisième bloc en a besoin.
- Pas de budget de poids servi au projet : à décider par Jean si un écran
  doit en recevoir un (les captures pèsent de 112 à 609 ko gzip par page).

# 0133 — Hygiène de la CI et des tests

| nature | etape | statut | cout_estime | cout_reel | modele |
|---|---|---|---|---|---|
| `chantier` | `outil` | `clos 2026-12-28` | 500 | 403 | `claude-opus-5-5` |

**Origine** : les suites techniques des fiches closes le 2026-12-28,
regroupées par Jean dans un seul chantier (transmis par la session maître) :

1. **Cache npm de la CI** (registre/0129, « Reste ») : `actions/setup-node`
   documente un risque d'empoisonnement du cache (PR #1567) ; `cache: npm`
   de `deploy.yml`, qui publie sur Pages, n'a pas été évalué.
2. **Module commun** (registre/0127, « Reste ») : cycle `outillage` ↔
   `tests` ; `ops/alertes/phrases-longues.mjs` charge `tests/outils.mjs`.
3. **Blocs ```` ```sh ````** (registre/0128, « Reste ») : `titresEnDouble`
   et `enTete` lisent une ligne de clôture avec langue comme une fermeture ;
   au rendu Markdown, c'est une ouverture (ou du texte dans un bloc ouvert).
4. **PR Dependabot #28** : `@fontsource/atkinson-hyperlegible-next` 5.3.0 →
   5.3.1 (garde ses WOFF 1), CI de la PR verte.
5. **Test des WOFF 1** (registre/0130, « Reste ») : aucun test ne voit
   l'absence des fichiers WOFF 1 que lit `ops/images/commun/police.mjs`.

**Coût estimé** : 500 (convention, registre/0111), somme des rôles :
- session : 300 (cinq points, chacun petit : évaluation du cache, module
  commun, règle de clôture, montée de la police, test des WOFF 1 ; fusion,
  CI, fermeture de la PR ; 0130 : 237 pour trois points) ;
- revue : 200, deux tours prévus de 100 (chantier de code ; 0131 : 129 pour
  un tour) ;
- spec, tests, code, corrections, essai, autre : 0 (la session écrit tests
  et code, comme 0130 et 0131 ; un agent neuf relit et casse).

Méthode : session seule (la session écrit tests et code ; s'y ajoute la
relecture par un sous-agent neuf)

**Écart médian, méthode session seule** : 0129 (×0,95), 0130 (×1,03), 0131
(×0,46) : ×0,95, sous ×1,5 : aucune ligne relevée.

**Branche** : `claude/chantier-0133-hygiene-8f8e69`, partie de `efd8793`
(`origin/main`), worktree `.claude/worktrees/chantier-0116-matrice-654181`.
Dépôt public, aucune CI de branche (`M71-1` écartée) : le poste juge par
`npm run verifier`, puis `deploy.yml` sur `main`. Le chantier 0132 tourne à
côté : ni ses images ni son test de poids ne sont touchés ici.

## Carte des blocs

`python "C:\Users\Jean PERRIER\.claude\skills\architecte\outils\carte.py"
--racine .` sur `efd8793` : code 0, « Hors carte : aucun fichier », quatre
dépendances, dont `outillage → tests` (`ops/alertes/phrases-longues.mjs:71`)
et `tests → outillage` (`tests/dependabot.test.mjs:6`).

| bloc touché | mesure | plafond | marge (moitié) | ajout estimé |
|---|---|---|---|---|
| tests | 5 320 lignes, 73 % | 7 200 (alerte 5 760) | 1 880 (940) | +80 (point 3 : règle mise en commun et cas ; point 5 : un test) |
| outillage | 564 lignes, 70 % | 800 (alerte 640) | 236 (118) | +50 si le module commun va dans `ops/` (point 2) |
| configuration | 725 lignes | sans budget, 800 par fichier | — | +4 (workflows, `blocs.json`) |
| verrou | 5 339 lignes | sans plafond | — | ±0 (point 4) |

Fichiers touchés, lignes (`(Get-Content <f>).Count`) : `tests/outils.mjs`
225, `tests/titres-union.test.mjs` 245, `tests/registre-statut.test.mjs`
287, `ops/alertes/phrases-longues.mjs` 93 : tous loin de 800.

Aucun ajout n'atteint l'alerte (outillage : 564 + 50 = 614, 77 %) ni la
moitié d'une marge. architecte : non requis.

## Mesures du point 1

- `npm ci` en CI (`deploy.yml`, job `tester`) : 3 s sur cache trouvé (run
  52356397860, journal « Cache hit for: node-cache-Linux-x64-npm-d3e45… »),
  5 s sur cache absent (run 52352446271, « npm cache is not found »,
  « added 277 packages … in 5s ») : le cache fait gagner 2 s par run.
- Caches présents (`gh api repos/PerrJean/portfolio/actions/caches`) : 5 sur
  `refs/heads/main`, écrits par `deploy.yml`, 5 sur `refs/pull/<n>/merge`,
  écrits par `tests.yml`.
- `package.json` n'a ni `packageManager` ni `devEngines` : sans `cache: npm`,
  setup-node v7 ne met rien en cache.

## État de référence

`npm run verifier` sur `efd8793`, après `npm ci` : `verifier : VERT --
build 13 s, tests 61 s, check 16 s, total 91 s`, `ℹ tests 380`, `ℹ pass
380`, `ℹ fail 0`. Dernière CI de `main` : `deploy.yml` 52356397860, verte.

## Tranché

Jean, 2026-12-28, questionnaire (« question par question »), chaque fois
l'option recommandée :

1. **Cache npm** : « Retirer des deux » : `package-manager-cache: false`,
   sans `cache: npm`, dans `deploy.yml` et `tests.yml` (les deux lisent les
   secrets) ; +2 s par run.
2. **Module commun** : « `ops/commun/`, bloc outillage » :
   `ops/commun/site.mjs`, réexporté par `tests/outils.mjs` ; le cycle
   disparaît sans bloc neuf.
3. **Blocs ```` ```sh ````** : « Clôtures comme le rendu » : une fermeture
   est du même caractère, au moins aussi longue, sans rien après ; une règle
   commune à `titresEnDouble` et `enTete`, avec des cas de test.
4. **Test WOFF 1** : « Appeler `police()` » pour chaque graisse que lisent
   les scripts d'images, relevée dans `ops/images`.

## Spec

1. **Cache** : `deploy.yml` et `tests.yml` : `cache: npm` retiré,
   `package-manager-cache: false` posé, avec un commentaire qui renvoie à
   cette fiche. Critère : `git grep -n "cache: npm" .github` ne rend rien ;
   `git grep -c "package-manager-cache: false" .github` rend 1 par workflow.
   Après la fusion, le journal du job `tester` ne porte plus « Cache hit » ni
   « Cache saved ».
2. **Module commun** : `ops/commun/site.mjs` porte `RACINE`, `DIST`,
   `fichiersDuSite`, `lire`, `HORS_GABARIT`, `estHorsGabarit`, `pagesHtml`,
   `sansCode`, sans changer leur corps ; `tests/outils.mjs` les réexporte
   (aucun import de test ne change) ; `ops/alertes/phrases-longues.mjs`
   charge `../commun/site.mjs`. `blocs.json` : `outillage` a `depend_de: []`.
   Critères : la carte sort en code 0, sans dépendance `outillage → tests` ;
   `git grep -n "tests/outils" ops` ne rend que des commentaires ou rien ;
   l'alerte des phrases longues rend la même sortie avant et après sur le
   même site construit.
3. **Clôtures** : une fonction commune dans `tests/outils.mjs`, utilisée par
   `titresEnDouble` (`tests/titres-union.test.mjs`) et `enTete`
   (`tests/registre-statut.test.mjs`). Règle, ligne par ligne, hors bloc :
   une ligne qui commence par trois ``` ` ``` ou trois `~` ou plus ouvre un
   bloc (pour ``` ` ```, la suite ne contient pas de ``` ` ```) ; dans un
   bloc : une ligne ferme si elle est faite du même caractère, au moins aussi
   nombreux qu'à l'ouverture, suivis d'espaces seuls ; toute autre ligne est
   du contenu. L'indentation reste celle d'aujourd'hui (une clôture
   indentée n'en est pas une), écart au rendu accepté et dit dans le code.
   Cas de test : ```` ```sh ```` dans un bloc ouvert ne le ferme pas ;
   ```` ```sh ```` hors bloc ouvre ; ```` ```` ```` n'est fermé ni par
   ```` ``` ```` ni par ```` ```sh ````, mais par ```` ````` ```` ;
   ```` ``` ```` suivi d'espaces ferme ; ```` ```a`b ```` n'ouvre pas ;
   mêmes cas pour `enTete` (un tableau dans un bloc ```` ```sh ```` ignoré).
   Les cas existants restent verts.
4. **Police** : `package.json` et `package-lock.json` à 5.3.1, comme la PR
   #28 ; `npm run verifier` vert ; PR #28 fermée avec un commentaire qui
   renvoie au commit de fusion et à cette fiche.
5. **Test WOFF 1** : `tests/police.test.mjs` relève dans `ops/images/**/*.mjs`
   les graisses passées à `police(…)` et `avecPolicesTtf([…])`, exige qu'il y
   en ait au moins une, puis appelle `police(graisse)` de
   `ops/images/commun/police.mjs` pour chacune : le test rougit si un fichier
   manque ou n'est plus du WOFF 1. Ne demande pas le site construit.

Contrôle de masse (point 3, analyse de texte) : des textes tirés à graine
fixe (`mulberry32`) faits de lignes de clôture variées, comparés à une
version naïve de la règle écrite dans le test ; la fonction commune doit
rendre le même découpage.

## Point 1 : cache npm

**Évaluation** : les deux workflows lisent les secrets (`INTERDITS`,
`EMPLOYEUR`) et `deploy.yml` publie le site que construit `tester`. Le
cache de `main` n'est écrit que par les runs de `main` (`deploy.yml`) ; une
PR écrit sous `refs/pull/<n>/merge` mais lit aussi celui de `main`. `npm
ci` vérifie les sommes du verrou, ce qui limite l'effet d'un cache altéré
sans l'annuler (un paquet installé par une autre voie, une entrée
évincée puis réécrite). Gain mesuré du cache : 2 s par run. Tranché 1 :
retiré des deux.

**Fait** : `deploy.yml` et `tests.yml` : `cache: npm` remplacé par
`package-manager-cache: false`, commentaire renvoyant ici.
`git grep -n "cache: npm" .github` : rien ; `git grep -c
"package-manager-cache: false" .github` : `deploy.yml:1`, `tests.yml:1`.

**Test** : `tests/publication-droits.test.mjs`, un cas par workflow
(« aucun cache npm ») : chaque étape `actions/setup-node` pose
`package-manager-cache: false`, sans entrée `cache` ni
`cache-dependency-path`, et aucune étape n'utilise `actions/cache`. Sur les
workflows d'avant (`git restore`, puis rétablis) : `ℹ pass 6`, `ℹ fail 2` ;
après : `ℹ pass 8`. Cassures essayées : `false` → `true` dans `tests.yml`
(`fail 1`), `cache: npm` rajouté dans `deploy.yml` (`fail 1`).

Reste à voir après la fusion : le journal du job `tester` sans « Cache hit »
ni « Cache saved ». Les caches déjà écrits expirent seuls (7 jours sans
lecture) ; personne ne les lit plus.

`npm run verifier` : `VERT -- build 7 s, tests 59 s, check 13 s, total 80 s`, `ℹ tests 382`, `ℹ pass 382`.

## Point 2 : module commun

**Fait** : `ops/commun/site.mjs` (62 lignes) porte `RACINE` (résolue deux
dossiers plus haut), `DIST`, `fichiersDuSite`, `lire`, `HORS_GABARIT`,
`estHorsGabarit`, `pagesHtml`, `sansCode`, corps inchangés, commentaires
suivis ; `tests/outils.mjs` les importe et les réexporte (225 → 179 lignes),
aucun fichier de test n'a changé d'import ; `ops/alertes/phrases-longues.mjs`
charge `../commun/site.mjs`. `blocs.json` : `outillage` a `depend_de: []`,
son rôle nomme le module.

**Critères** :
- carte (`carte.py --racine .`, module ajouté à l'index) : code 0, « Hors
  carte : aucun fichier », trois dépendances : `configuration → gabarits`,
  `images → gabarits`, `tests → outillage` ; plus d'`outillage → tests` ;
- `git grep -n "tests/outils" ops` : rien ;
- alerte des phrases longues sur le même site construit (`npx astro build
  --outDir .dist-p2`, `DIST=.dist-p2 node ops/alertes/phrases-longues.mjs`),
  avant et après : sorties identiques (`Get-FileHash`), 46 lignes, « Total :
  24 phrase(s) ».

**Test** (hors spec, pour que la règle tienne dans `verifier` sans la carte,
qui vit hors du dépôt) : `tests/outillage-sans-tests.test.mjs` lit les
imports relatifs de chaque module d'`ops/` (`from`, `import '…'`,
`import('…')`) et refuse ceux qui mènent sous `tests/` ; un cas vérifie la
lecture elle-même. Sur l'ancien `phrases-longues.mjs` (`git show HEAD:…`,
puis rétabli) : `ℹ fail 1`, « ops/alertes/phrases-longues.mjs : charge
../../tests/outils.mjs » ; après : `ℹ pass 2`.

**Plafond** : `outillage` 564 → 627 lignes (78 %, alerte à 640) : +63 pour
+50 estimés, sous la moitié de la marge (118). Au « Reste ».

`npm run verifier` : `VERT -- build 5 s, tests 56 s, check 14 s, total 76 s`, `ℹ tests 384`, `ℹ pass 384`.

## Point 3 : clôtures des blocs de code

**Mise en commun** (commit `a2fe2c9`, à part, comportement inchangé) : la
règle de clôture, en double dans `titresEnDouble`
(`tests/titres-union.test.mjs`) et `enTete` (`tests/registre-statut.test.mjs`),
passe dans `horsBlocsDeCode` (`tests/outils.mjs`). Aucune assertion changée,
seules les fonctions et les lignes d'import ; les deux fichiers : `ℹ tests
47`, `ℹ pass 47`, avant comme après.

**Tests d'abord** : huit cas dans `tests/titres-union.test.mjs`, un dans
`tests/registre-statut.test.mjs`, et un contrôle de masse. Sur la règle
d'avant : `ℹ tests 57`, `ℹ fail 6` (```` ```sh ```` dans un bloc ouvert,
```` ```` ```` fermée par ```` ``` ````, ```` ~~~~ ```` fermée par ```` ~~~ ````,
```` ```a`b ```` qui ouvrait, le cas d'`enTete`, la masse), tous par leurs
assertions ; quatre gardes vertes avant comme après (```` ```sh ```` hors bloc
ouvre, ```` ``` ```` suivi d'espaces ou d'une tabulation ferme, ```` ~~~a`b ````
ouvre, clôture indentée sans effet).

**Règle** (`horsBlocsDeCode`) : `` ^(`{3,}|~{3,})(.*)$ `` ; hors bloc, ouvre sauf
des ``` ` ``` suivis d'une langue qui contient un ``` ` ``` ; dans un bloc, ferme
seulement le même caractère, au moins aussi long, suivi de `[ \t]*`. Après :
`ℹ tests 57`, `ℹ pass 57`.

**Contrôle de masse** : `node --test tests/titres-union.test.mjs`, cas
« masse : 3 000 textes de clôtures tirés » : 3 000 textes de 1 à 12 lignes
(graine 133 ; clôtures de 2 à 5 ``` ` ``` ou `~`, suites vides, langue,
espaces, tabulation, ``` ` ```, espace insécable ; lignes de texte et clôture
indentée), comparés à une version naïve écrite sans expression régulière :
mêmes lignes rendues et même bloc ouvert, 3 000 sur 3 000.

**Cassures jouées par la session** (`tests/outils.mjs` copié, une édition à
la fois, les deux fichiers de test joués, copie rétablie ; `cmp` final :
identique) :

| famille | cassure (`horsBlocsDeCode`) | rougit |
|---|---|---|
| 1, bornes | `>=` → `>` sur la longueur | 14 tests |
| 1, bornes | longueur ignorée | 4 tests |
| 2, mauvais type | suite non vide acceptée à la fermeture | 3 tests |
| 2, mauvais type | `[ \t]*` → `\s*` (insécable accepté) | 1 test (masse) |
| 3, cas combinés | caractère de fermeture ignoré | 5 tests |
| 4, garde | langue avec ``` ` ``` acceptée à l'ouverture | 2 tests |
| 4, garde | clôture indentée acceptée | 2 tests |
| 5, geste réel | joué par le relecteur : ancienne et nouvelle règle comparées sur les 310 `.md` du dépôt, un seul découpage change, cette fiche (deux lignes qui commencent par du code en ligne ```` ```` ````, lues comme un bloc par l'ancienne règle, comme du texte par la nouvelle et par le rendu) ; aucun fichier en union n'a de clôture | — |

`npm run verifier` : `VERT -- build 5 s, tests 63 s, check 14 s, total 81 s`, `ℹ tests 394`, `ℹ pass 394`.

## Point 4 : police 5.3.1 (PR #28)

`npm install '@fontsource/atkinson-hyperlegible-next@^5.3.1'` : diff de
`package.json` et `package-lock.json` identique à celui de la PR #28 (`gh pr
diff 28`), même intégrité (`sha512-1rns40sm…`). Version installée : 5.3.1 ;
les WOFF 1 lus par `police.mjs` (latin 400, 700, 800) sont présents.
`npm run verifier` : `VERT -- build 10 s, tests 63 s, check 14 s, total
87 s`, `ℹ tests 394`, `ℹ pass 394`. La PR se ferme après la fusion, avec un
commentaire qui renvoie au commit de fusion et à cette fiche.

## Point 5 : test des WOFF 1

**Fait** : `tests/police.test.mjs` relève dans `ops/images/**/*.mjs` les
graisses écrites en nombres dans `police(…)` et `avecPolicesTtf([…])` (400,
700, 800 aujourd'hui), exige qu'il y en ait au moins une, puis appelle
`police(graisse)` de `ops/images/commun/police.mjs` et mesure un mot ; un cas
vérifie la lecture des appels. Vert : `ℹ pass 2`.

**Geste réel**, dans `node_modules` du worktree, puis rétabli : le WOFF 1
latin 700 renommé : `ℹ fail 1`, « graisse 700 : ENOENT … latin-700-normal.woff » ;
le WOFF 1 latin 800 remplacé par le WOFF 2 de même graisse : `ℹ fail 1`,
« graisse 800 : pas un WOFF 1 ». Fichiers rétablis : `ℹ pass 2`.

**Carte** : le test charge `ops/images/commun/police.mjs` (bloc `images`) ;
la carte a relevé « tests -> images, par exemple tests/police.test.mjs:15 »
hors du sens déclaré. `blocs.json` : `tests` a `depend_de: ["outillage",
"images"]`, conséquence du tranché 4, inscrite ici. Carte : code 0, aucune
dépendance hors du sens déclaré ; `tests` 5 530 lignes (76 %, alerte à
5 760), `outillage` 627 (78 %).

`npm run verifier` : `VERT -- build 6 s, tests 62 s, check 30 s, total 102 s`, `ℹ tests 396`, `ℹ pass 396`.

## Revue

Avant le tour : commit `619d152` (code), brief `62c1295`
(`prompts/0133-revue.md`) ; `npm run verifier` sur le même contenu de code :
`VERT -- build 6 s, tests 62 s, check 30 s, total 102 s`, 396/396 (point 5).

**Tour 1** (agent neuf, rôle revue, `claude-opus-5-5`, 146 224 tokens au
harnais), complet, sur `619d152` : **PASSE SOUS RÉSERVE**, « code juste ».
Réserve : deux lignes de mesure de cette fiche abîmées à l'écriture (le
`` `n `` de `` `npm `` lu par PowerShell comme un saut de ligne). Le relecteur a
contrôlé : les corps déplacés sont identiques (`RACINE` seule diffère, et
pointe la même racine), le réexport est complet, l'alerte des phrases longues
a le même hash, la carte sort en code 0 sans `outillage → tests` ; le commit
de mise en commun ne change aucune assertion ; la version naïve est
indépendante ; le diff de la police est identique à `gh pr diff 28` (mêmes
empreintes `405e086..c862afa`, `92e86b6..9cdd012`) ; le test des WOFF 1
rougit sur un fichier renommé et sur `police(900)` ou `avecPolicesTtf([400,
900])` ajoutés ; `npm run verifier` : `VERT -- build 15 s, tests 79 s,
check 15 s, total 109 s`, 396/396.

Cassures du relecteur : `actions/cache/restore@v4` ajouté (rougit) ; le même
`uses:` entre guillemets (**non vue**) ; un import de `tests/` sur deux
lignes dans `phrases-longues.mjs` (rougit) ; `split(/\r?\n/)` →
`split('\n')` dans `horsBlocsDeCode` (3 tests) ; `>=` → `===` sur la
longueur (3 tests) ; `police(900)` dans un script d'images non suivi
(rougit).

**Après la réserve** : les deux lignes de la fiche rétablies ; le test du
cache lit `uses:` avec ou sans guillemets (`['"]?`, dans `etapes` et pour
`actions/cache`) : la cassure A2 rejouée rougit (`ℹ fail 1`), comme
`'actions/setup-node@v7'` entre guillemets suivi de `cache: npm` (`ℹ fail
1`), workflow rétabli : `ℹ pass 8`. Remarque reprise au passage : le
commentaire de `tests.yml` ne parle plus de publication (ce workflow ne
publie rien), seulement des secrets. Pas de nouveau tour (PASSE SOUS
RÉSERVE, aucun code changé).

Remarques non bloquantes laissées au « Reste » : `with: { cache: npm }` en
ligne non vu ; `require()` et `import(new URL(…))` non lus par
`outillage-sans-tests` (aucun `.cjs` dans `ops/`) ; graisses passées par
variable (`police(GRAS)`) non relevées par `police.test.mjs`.

| Tour | Verdict | Nature | Défauts | Tests manquants | Même famille ou nés d'une correction |
|---|---|---|---|---|---|
| 1 | PASSE SOUS RÉSERVE | complet, sur `619d152` | 0 | 1 (`uses:` entre guillemets) | 0 |

`npm run verifier` après la réserve : `VERT -- build 7 s, tests 81 s, check 21 s, total 109 s`, `ℹ tests 396`, `ℹ pass 396`.

## Clôture

**Coût réel : 403** (milliers de tokens, convention de registre/0111) :

| rôle | estimé | réel |
|---|---|---|
| session | 300 | 257 (`get_usage` à la clôture : 256 632 tokens de contexte) |
| revue | 200, deux tours | 146 (146 224 au harnais), un tour |
| autres | 0 | 0 |
| total | 500 | 403, écart ×0,81 |

**Cause de l'écart** : un seul tour de revue au lieu des deux prévus (PASSE
SOUS RÉSERVE au premier, réserve levée sans nouveau tour) ; la session reste
sous son estimé malgré cinq points. Mesure partielle : la fusion, la CI de
`main` et la fermeture de la PR, faites après ce relevé, n'y sont pas.

**Écart médian, méthode session seule** : 0129 (×0,95), 0130 (×1,03), 0131
(×0,46), 0133 (×0,81) : **×0,88** (quatre fiches de cette méthode).

**Modèles** : `claude-opus-5-5` seul ; aucune remontée.

**Mise en commun** : deux remplacements, chacun dans les fichiers du
chantier, aucune copie restante : `ops/commun/site.mjs` (huit exports sortis
de `tests/outils.mjs`, `git diff --stat 710a634 6fb7b1d` : 6 fichiers,
+162 −57, fiche et test compris) ; `horsBlocsDeCode` (deux copies de la
règle de clôture, `git diff --stat 6fb7b1d a2fe2c9` : 3 fichiers, +36 −27).

**Incidents d'écriture** (corrigés avant la clôture) : deux lignes de mesure
écrites par `bash -c "printf …"` depuis PowerShell, dont le `` `n `` est devenu
un saut de ligne (réserve de la revue) ; puis une ligne écrite par
`bash -c 'printf "…\`npm run verifier\`…"'`, où bash a pris les accents graves
pour une substitution de commande : il a relancé `npm run verifier` et collé
sa sortie dans la fiche (commit `9438fc8`), coupée au commit suivant. Les
lignes de la fiche s'écrivent désormais par un script Python.

## Reste

- `outillage` à 627 lignes sur 800 (78 %, alerte à 640) et `tests` à 5 530
  sur 7 200 (76 %, alerte à 5 760) : le prochain chantier qui y ajoute
  franchira l'alerte et arbitrera leurs refactos (skill architecte).
- Remarques non bloquantes de la revue : le test du cache ne voit pas
  `with: { cache: npm }` en ligne ; `outillage-sans-tests` ne lit ni
  `require()` ni `import(new URL(…))` (aucun `.cjs` dans `ops/`) ;
  `police.test.mjs` ne relève pas une graisse passée par variable
  (`police(GRAS)`).
- Après la fusion, à relever par la vague suivante : le journal du job
  `tester` de `deploy.yml` sans « Cache hit » ni « Cache saved » ; la
  fermeture de la PR #28, avec un commentaire qui renvoie au commit de fusion
  et à cette fiche.

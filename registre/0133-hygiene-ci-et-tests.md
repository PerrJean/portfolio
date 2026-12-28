# 0133 — Hygiène de la CI et des tests

| nature | etape | statut | cout_estime | cout_reel | modele |
|---|---|---|---|---|---|
| `chantier` | `outil` | `en cours` | 500 | | `claude-opus-5-5` |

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


> portfolio@0.1.0 verifier
> node ops/verifier.mjs

verifier : build dans .dist-verifier
verifier : 30 fichiers de tests
✔ accessibilité : / a un seul <h1>, un lien d'évitement et id="contenu" (15.4526ms)
✔ accessibilité : /en/ a un seul <h1>, un lien d'évitement et id="contenu" (8.6441ms)
✔ accessibilité : /projets/uservoice/ a un seul <h1>, un lien d'évitement et id="contenu" (2.7275ms)
✔ accessibilité : /en/projects/uservoice/ a un seul <h1>, un lien d'évitement et id="contenu" (4.4243ms)
✔ accessibilité : /projets/analyse-nps/ a un seul <h1>, un lien d'évitement et id="contenu" (3.8296ms)
✔ accessibilité : /en/projects/nps-analysis/ a un seul <h1>, un lien d'évitement et id="contenu" (5.001ms)
✔ accessibilité : /projets/audit-contenu/ a un seul <h1>, un lien d'évitement et id="contenu" (3.9906ms)
✔ accessibilité : /en/projects/content-audit/ a un seul <h1>, un lien d'évitement et id="contenu" (4.9511ms)
✔ accessibilité : /projets/matrice-competences/ a un seul <h1>, un lien d'évitement et id="contenu" (2.7045ms)
✔ accessibilité : /en/projects/skills-matrix/ a un seul <h1>, un lien d'évitement et id="contenu" (7.9328ms)
✔ accessibilité : /projets/fusion-plateformes/ a un seul <h1>, un lien d'évitement et id="contenu" (3.6053ms)
✔ accessibilité : /en/projects/platform-merger/ a un seul <h1>, un lien d'évitement et id="contenu" (7.059ms)
✔ accessibilité : /projets/mises-en-situation/ a un seul <h1>, un lien d'évitement et id="contenu" (8.6378ms)
✔ accessibilité : /en/projects/speaking-practice/ a un seul <h1>, un lien d'évitement et id="contenu" (3.3435ms)
✔ accessibilité : /projets/tableau-de-bord-client/ a un seul <h1>, un lien d'évitement et id="contenu" (6.8769ms)
✔ accessibilité : /en/projects/client-dashboard/ a un seul <h1>, un lien d'évitement et id="contenu" (6.937ms)
✔ accessibilité : /a-propos/ a un seul <h1>, un lien d'évitement et id="contenu" (1.9996ms)
✔ accessibilité : /en/about/ a un seul <h1>, un lien d'évitement et id="contenu" (2.4427ms)
✔ accessibilité : /mon-metier/ a un seul <h1>, un lien d'évitement et id="contenu" (2.5829ms)
✔ accessibilité : /en/my-job/ a un seul <h1>, un lien d'évitement et id="contenu" (1.8656ms)
✔ accessibilité : chaque <img> a un attribut alt (50.3646ms)
✔ accroche : le <h1> de / est « Je concentre l’effort là où il rapporte le plus. » (20.3474ms)
✔ accroche : l'ancienne phrase (« je pose des hypothèses ») n'apparaît plus sur / (3.5186ms)
✔ accroche : /a-propos/ porte la méthode, avant « J’utilise l’IA », dans le même paragraphe (4.1333ms)
✔ accroche : l'ancienne méthode (« je construis là où ça compte ») n'apparaît plus sur /a-propos/ (1.5131ms)
✔ accroche : le <h1> de /en/ est « I focus my effort where it pays off most. » (17.3018ms)
✔ accroche : l'ancienne phrase (« I form hypotheses ») n'apparaît plus sur /en/ (3.5361ms)
✔ accroche : /en/about/ porte la méthode, avant « I use AI when it meets a specific need », dans le même paragraphe (7.8423ms)
✔ accroche : l'ancienne méthode (« I build where it counts ») n'apparaît plus sur /en/about/ (5.0275ms)
✔ accroche : dans le <h1> de /, « là » et « où » sont liés par une espace insécable (15.1933ms)
✔ accroche : sur chaque page, og:image:alt porte la nouvelle phrase de sa langue, pas l’ancienne (45.8837ms)
✔ animations : tout @keyframes s'accompagne de @media (prefers-reduced-motion: reduce) (89.8833ms)
✔ brouillons : aucune page construite ne contient de commentaire de figure ni de note de rédaction (36.2092ms)
✔ confidentialité (C1–C4) : verifier_confidentialite.py accepte tout dist/ (hors labo/) (1549.8462ms)
✔ contrastes : la formule WCAG donne les valeurs de référence (4.4302ms)
✔ contrastes : --encre sur --ivoire ≥ 4.5:1 (texte courant) (5.5006ms)
✔ contrastes : --orange sur --ivoire ≥ 4.5:1 (texte courant) (0.8742ms)
✔ contrastes : --texte-sur-orange sur --orange ≥ 4.5:1 (texte courant) (0.8307ms)
✔ contrastes : --ardoise sur --ivoire ≥ 3:1 (grand texte seulement) (0.7832ms)
✔ contrastes : --encre sur --sable ≥ 4.5:1 (texte courant, sur la bande) (0.7821ms)
✔ contrastes : --orange sur --sable ≥ 4.5:1 (texte courant, sur la bande) (2.3105ms)
✔ contrastes : --ardoise sur --sable ≥ 3:1 (grand texte seulement, sur la bande) (1.9317ms)
✔ contrastes : --ivoire sur --encre ≥ 4.5:1 (texte du pied de page) (2.6866ms)
✔ jetons : chaque couleur est en hexadécimal et commentée sur sa ligne, celles du relief comprises (3.8004ms)
✔ le compte et le dépôt se lisent dans le remote (6.5536ms)
✔ rien d'ouvert : aucune ligne (2.2518ms)
✔ alertes et PR : gravités, paquets, lien vers les alertes (0.8447ms)
✔ PR seules : lien vers les PR de Dependabot (0.5367ms)
✔ au-delà de cinq paquets, la liste s'arrête (5.0407ms)
✔ gabarits : aucune page construite ne garde de reste de rédaction dans son texte visible (46.233ms)
▶ infobulles dans un navigateur
  ✖ infobulles (navigateur) : site, 375 × 812
  ✖ infobulles (navigateur) : site, 768 × 1024
  ✖ infobulles (navigateur) : site, 1280 × 800
  ✖ infobulles (navigateur) : site, 1280 × 800 sombre
  ✖ infobulles (navigateur) : présentations, 1280 × 720
  ✖ infobulles (navigateur) : présentations, 1600 × 900
  ✖ infobulles (navigateur) : présentations, 1280 × 720 sombre
✖ infobulles dans un navigateur (55.6482ms)
✔ infobulles : le lexique se lit (douze termes, des définitions sans point final, les variantes EN citées) (3.342ms)
✔ infobulles : /projets/uservoice/ porte une bulle pour Product Designer, sur la première occurrence (17.1663ms)
✔ infobulles : /projets/uservoice/, le texte de chaque bulle est la définition du lexique (fr), le point final à part (4.218ms)
✔ infobulles : /projets/uservoice/, le mot de chaque bouton est celui du texte source (casse et pluriel) (6.2611ms)
✔ infobulles : /en/projects/uservoice/ porte une bulle pour Product Designer, sur la première occurrence (11.3201ms)
✔ infobulles : /en/projects/uservoice/, le texte de chaque bulle est la définition du lexique (en), le point final à part (2.6265ms)
✔ infobulles : /en/projects/uservoice/, le mot de chaque bouton est celui du texte source (casse et pluriel) (3.0016ms)
✔ infobulles : /projets/audit-contenu/ porte une bulle pour churn, learning designer, sur la première occurrence (7.6991ms)
✔ infobulles : /projets/audit-contenu/, le texte de chaque bulle est la définition du lexique (fr), le point final à part (3.3858ms)
✔ infobulles : /projets/audit-contenu/, le mot de chaque bouton est celui du texte source (casse et pluriel) (5.2211ms)
✔ infobulles : /en/projects/content-audit/ porte une bulle pour churn, learning designer, sur la première occurrence (7.5525ms)
✔ infobulles : /en/projects/content-audit/, le texte de chaque bulle est la définition du lexique (en), le point final à part (3.1922ms)
✔ infobulles : /en/projects/content-audit/, le mot de chaque bouton est celui du texte source (casse et pluriel) (2.5331ms)
✔ infobulles : /projets/matrice-competences/ porte une bulle pour backlog, user stories, epics, grooming, delivery, Product Designer, sur la première occurrence (5.2508ms)
✔ infobulles : /projets/matrice-competences/, le texte de chaque bulle est la définition du lexique (fr), le point final à part (3.8685ms)
✔ infobulles : /projets/matrice-competences/, le mot de chaque bouton est celui du texte source (casse et pluriel) (8.0386ms)
✔ infobulles : /en/projects/skills-matrix/ porte une bulle pour backlog, user stories, epics, grooming, delivery, Product Designer, sur la première occurrence (5.2523ms)
✔ infobulles : /en/projects/skills-matrix/, le texte de chaque bulle est la définition du lexique (en), le point final à part (3.1921ms)
✔ infobulles : /en/projects/skills-matrix/, le mot de chaque bouton est celui du texte source (casse et pluriel) (3.4078ms)
✔ infobulles : /projets/fusion-plateformes/ porte une bulle pour learning designer, Product Designer, lead développeur, sur la première occurrence (5.3279ms)
✔ infobulles : /projets/fusion-plateformes/, le texte de chaque bulle est la définition du lexique (fr), le point final à part (3.1772ms)
✔ infobulles : /projets/fusion-plateformes/, le mot de chaque bouton est celui du texte source (casse et pluriel) (6.5423ms)
✔ infobulles : /en/projects/platform-merger/ porte une bulle pour learning designer, Product Designer, lead developer, sur la première occurrence (6.7747ms)
✔ infobulles : /en/projects/platform-merger/, le texte de chaque bulle est la définition du lexique (en), le point final à part (3.1347ms)
✔ infobulles : /en/projects/platform-merger/, le mot de chaque bouton est celui du texte source (casse et pluriel) (4.3397ms)
✔ infobulles : /projets/mises-en-situation/ porte une bulle pour discovery, Design Sprint, learning designer, Product Designer, sur la première occurrence (9.8406ms)
✔ infobulles : /projets/mises-en-situation/, le texte de chaque bulle est la définition du lexique (fr), le point final à part (5.3542ms)
✔ infobulles : /projets/mises-en-situation/, le mot de chaque bouton est celui du texte source (casse et pluriel) (6.2158ms)
✔ infobulles : /en/projects/speaking-practice/ porte une bulle pour discovery, Design Sprint, learning designer, Product Designer, sur la première occurrence (10.887ms)
✔ infobulles : /en/projects/speaking-practice/, le texte de chaque bulle est la définition du lexique (en), le point final à part (3.0824ms)
✔ infobulles : /en/projects/speaking-practice/, le mot de chaque bouton est celui du texte source (casse et pluriel) (3.6309ms)
✔ infobulles : /projets/tableau-de-bord-client/ porte une bulle pour discovery, Product Designer, sur la première occurrence (4.8486ms)
✔ infobulles : /projets/tableau-de-bord-client/, le texte de chaque bulle est la définition du lexique (fr), le point final à part (3.7808ms)
✔ infobulles : /projets/tableau-de-bord-client/, le mot de chaque bouton est celui du texte source (casse et pluriel) (3.1235ms)
✔ infobulles : /en/projects/client-dashboard/ porte une bulle pour discovery, Product Designer, sur la première occurrence (5.1046ms)
✔ infobulles : /en/projects/client-dashboard/, le texte de chaque bulle est la définition du lexique (en), le point final à part (3.4028ms)
✔ infobulles : /en/projects/client-dashboard/, le mot de chaque bouton est celui du texte source (casse et pluriel) (3.9148ms)
✔ infobulles : /a-propos/ porte une bulle pour Product Designer, scale-up SaaS B2B, sur la première occurrence (3.7647ms)
✔ infobulles : /a-propos/, le texte de chaque bulle est la définition du lexique (fr), le point final à part (2.4218ms)
✔ infobulles : /a-propos/, le mot de chaque bouton est celui du texte source (casse et pluriel) (2.7657ms)
✔ infobulles : /en/about/ porte une bulle pour Product Designer, B2B SaaS scale-up, sur la première occurrence (3.7767ms)
✔ infobulles : /en/about/, le texte de chaque bulle est la définition du lexique (en), le point final à part (1.7902ms)
✔ infobulles : /en/about/, le mot de chaque bouton est celui du texte source (casse et pluriel) (3.2152ms)
✔ infobulles : /mon-metier/ porte une bulle pour discovery, learning designer, Product Designer, sur la première occurrence (3.9496ms)
✔ infobulles : /mon-metier/, le texte de chaque bulle est la définition du lexique (fr), le point final à part (2.5215ms)
✔ infobulles : /mon-metier/, le mot de chaque bouton est celui du texte source (casse et pluriel) (2.1133ms)
✔ infobulles : /en/my-job/ porte une bulle pour discovery, learning designer, Product Designer, lead developer, sur la première occurrence (2.3876ms)
✔ infobulles : /en/my-job/, le texte de chaque bulle est la définition du lexique (en), le point final à part (1.6574ms)
✔ infobulles : /en/my-job/, le mot de chaque bouton est celui du texte source (casse et pluriel) (3.625ms)
✔ infobulles : aucune bulle sur /, /en/, /projets/analyse-nps/, /en/projects/nps-analysis/, /404.html (58.4039ms)
✔ infobulles : /, chaque bouton .terme est relié à sa bulle, qui le suit immédiatement (10.7896ms)
✔ infobulles : /, les ids infobulle-* sont uniques (24.3631ms)
✔ infobulles : /, aucun bouton .terme dans <head>, un titre, un lien, un <summary>, une figure ni un attribut (20.5964ms)
✔ infobulles : /en/, chaque bouton .terme est relié à sa bulle, qui le suit immédiatement (12.6967ms)
✔ infobulles : /en/, les ids infobulle-* sont uniques (10.7505ms)
✔ infobulles : /en/, aucun bouton .terme dans <head>, un titre, un lien, un <summary>, une figure ni un attribut (12.2515ms)
✔ infobulles : /projets/uservoice/, chaque bouton .terme est relié à sa bulle, qui le suit immédiatement (3.3187ms)
✔ infobulles : /projets/uservoice/, les ids infobulle-* sont uniques (4.5495ms)
✔ infobulles : /projets/uservoice/, aucun bouton .terme dans <head>, un titre, un lien, un <summary>, une figure ni un attribut (5.8502ms)
✔ infobulles : /en/projects/uservoice/, chaque bouton .terme est relié à sa bulle, qui le suit immédiatement (3.88ms)
✔ infobulles : /en/projects/uservoice/, les ids infobulle-* sont uniques (3.1182ms)
✔ infobulles : /en/projects/uservoice/, aucun bouton .terme dans <head>, un titre, un lien, un <summary>, une figure ni un attribut (3.2926ms)
✔ infobulles : /projets/analyse-nps/, chaque bouton .terme est relié à sa bulle, qui le suit immédiatement (4.4646ms)
✔ infobulles : /projets/analyse-nps/, les ids infobulle-* sont uniques (3.4255ms)
✔ infobulles : /projets/analyse-nps/, aucun bouton .terme dans <head>, un titre, un lien, un <summary>, une figure ni un attribut (11.3652ms)
✔ infobulles : /en/projects/nps-analysis/, chaque bouton .terme est relié à sa bulle, qui le suit immédiatement (6.6603ms)
✔ infobulles : /en/projects/nps-analysis/, les ids infobulle-* sont uniques (2.3369ms)
✔ infobulles : /en/projects/nps-analysis/, aucun bouton .terme dans <head>, un titre, un lien, un <summary>, une figure ni un attribut (4.1747ms)
✔ infobulles : /projets/audit-contenu/, chaque bouton .terme est relié à sa bulle, qui le suit immédiatement (7.0475ms)
✔ infobulles : /projets/audit-contenu/, les ids infobulle-* sont uniques (3.5029ms)
✔ infobulles : /projets/audit-contenu/, aucun bouton .terme dans <head>, un titre, un lien, un <summary>, une figure ni un attribut (6.4017ms)
✔ infobulles : /en/projects/content-audit/, chaque bouton .terme est relié à sa bulle, qui le suit immédiatement (6.4386ms)
✔ infobulles : /en/projects/content-audit/, les ids infobulle-* sont uniques (10.7763ms)
✔ infobulles : /en/projects/content-audit/, aucun bouton .terme dans <head>, un titre, un lien, un <summary>, une figure ni un attribut (6.8276ms)
✔ infobulles : /projets/matrice-competences/, chaque bouton .terme est relié à sa bulle, qui le suit immédiatement (7.9598ms)
✔ infobulles : /projets/matrice-competences/, les ids infobulle-* sont uniques (2.9485ms)
✔ infobulles : /projets/matrice-competences/, aucun bouton .terme dans <head>, un titre, un lien, un <summary>, une figure ni un attribut (7.8252ms)
✔ infobulles : /en/projects/skills-matrix/, chaque bouton .terme est relié à sa bulle, qui le suit immédiatement (4.3874ms)
✔ infobulles : /en/projects/skills-matrix/, les ids infobulle-* sont uniques (2.5244ms)
✔ infobulles : /en/projects/skills-matrix/, aucun bouton .terme dans <head>, un titre, un lien, un <summary>, une figure ni un attribut (8.554ms)
✔ infobulles : /projets/fusion-plateformes/, chaque bouton .terme est relié à sa bulle, qui le suit immédiatement (4.4195ms)
✔ infobulles : /projets/fusion-plateformes/, les ids infobulle-* sont uniques (2.3407ms)
✔ infobulles : /projets/fusion-plateformes/, aucun bouton .terme dans <head>, un titre, un lien, un <summary>, une figure ni un attribut (3.361ms)
✔ infobulles : /en/projects/platform-merger/, chaque bouton .terme est relié à sa bulle, qui le suit immédiatement (3.6448ms)
✔ infobulles : /en/projects/platform-merger/, les ids infobulle-* sont uniques (4.4219ms)
✔ infobulles : /en/projects/platform-merger/, aucun bouton .terme dans <head>, un titre, un lien, un <summary>, une figure ni un attribut (3.164ms)
✔ infobulles : /projets/mises-en-situation/, chaque bouton .terme est relié à sa bulle, qui le suit immédiatement (7.125ms)
✔ infobulles : /projets/mises-en-situation/, les ids infobulle-* sont uniques (3.2336ms)
✔ infobulles : /projets/mises-en-situation/, aucun bouton .terme dans <head>, un titre, un lien, un <summary>, une figure ni un attribut (3.6923ms)
✔ infobulles : /en/projects/speaking-practice/, chaque bouton .terme est relié à sa bulle, qui le suit immédiatement (5.222ms)
✔ infobulles : /en/projects/speaking-practice/, les ids infobulle-* sont uniques (2.3904ms)
✔ infobulles : /en/projects/speaking-practice/, aucun bouton .terme dans <head>, un titre, un lien, un <summary>, une figure ni un attribut (4.9461ms)
✔ infobulles : /projets/tableau-de-bord-client/, chaque bouton .terme est relié à sa bulle, qui le suit immédiatement (3.889ms)
✔ infobulles : /projets/tableau-de-bord-client/, les ids infobulle-* sont uniques (2.3721ms)
✔ infobulles : /projets/tableau-de-bord-client/, aucun bouton .terme dans <head>, un titre, un lien, un <summary>, une figure ni un attribut (5.0191ms)
✔ infobulles : /en/projects/client-dashboard/, chaque bouton .terme est relié à sa bulle, qui le suit immédiatement (5.31ms)
✔ infobulles : /en/projects/client-dashboard/, les ids infobulle-* sont uniques (3.9113ms)
✔ infobulles : /en/projects/client-dashboard/, aucun bouton .terme dans <head>, un titre, un lien, un <summary>, une figure ni un attribut (4.5418ms)
✔ infobulles : /a-propos/, chaque bouton .terme est relié à sa bulle, qui le suit immédiatement (2.7042ms)
✔ infobulles : /a-propos/, les ids infobulle-* sont uniques (1.2085ms)
✔ infobulles : /a-propos/, aucun bouton .terme dans <head>, un titre, un lien, un <summary>, une figure ni un attribut (2.486ms)
✔ infobulles : /en/about/, chaque bouton .terme est relié à sa bulle, qui le suit immédiatement (1.9736ms)
✔ infobulles : /en/about/, les ids infobulle-* sont uniques (1.4888ms)
✔ infobulles : /en/about/, aucun bouton .terme dans <head>, un titre, un lien, un <summary>, une figure ni un attribut (2.8755ms)
✔ infobulles : /mon-metier/, chaque bouton .terme est relié à sa bulle, qui le suit immédiatement (1.7254ms)
✔ infobulles : /mon-metier/, les ids infobulle-* sont uniques (2.8287ms)
✔ infobulles : /mon-metier/, aucun bouton .terme dans <head>, un titre, un lien, un <summary>, une figure ni un attribut (1.7793ms)
✔ infobulles : /en/my-job/, chaque bouton .terme est relié à sa bulle, qui le suit immédiatement (4.4767ms)
✔ infobulles : /en/my-job/, les ids infobulle-* sont uniques (1.185ms)
✔ infobulles : /en/my-job/, aucun bouton .terme dans <head>, un titre, un lien, un <summary>, une figure ni un attribut (2.0756ms)
✔ infobulles : /404.html, chaque bouton .terme est relié à sa bulle, qui le suit immédiatement (2.5527ms)
✔ infobulles : /404.html, les ids infobulle-* sont uniques (1.6627ms)
✔ infobulles : /404.html, aucun bouton .terme dans <head>, un titre, un lien, un <summary>, une figure ni un attribut (3.9824ms)
✔ infobulles : /projets/mises-en-situation/ n'explique plus le Design Sprint entre parenthèses (la bulle le fait) (6.6989ms)
✔ infobulles : /en/projects/speaking-practice/ n'explique plus le Design Sprint entre parenthèses (la bulle le fait) (5.5655ms)
✔ infobulles : le CSS construit porte .terme, .infobulle et les replis (sans popover, ancrage CSS) (25.1588ms)
✔ infobulles : aucun <script> n'est ajouté par les bulles (33.8554ms)
✔ infobulles : rien de labo/infobulles dans le site construit (33.238ms)
✔ jumelles (C7) : / existe, est en lang="fr" et bascule vers /en/ (13.9687ms)
✔ jumelles (C7) : /en/ existe, est en lang="en" et bascule vers / (6.1746ms)
✔ jumelles (C7) : /projets/uservoice/ existe, est en lang="fr" et bascule vers /en/projects/uservoice/ (1.6013ms)
✔ jumelles (C7) : /en/projects/uservoice/ existe, est en lang="en" et bascule vers /projets/uservoice/ (3.519ms)
✔ jumelles (C7) : /projets/analyse-nps/ existe, est en lang="fr" et bascule vers /en/projects/nps-analysis/ (3.5254ms)
✔ jumelles (C7) : /en/projects/nps-analysis/ existe, est en lang="en" et bascule vers /projets/analyse-nps/ (6.0286ms)
✔ jumelles (C7) : /projets/audit-contenu/ existe, est en lang="fr" et bascule vers /en/projects/content-audit/ (2.983ms)
✔ jumelles (C7) : /en/projects/content-audit/ existe, est en lang="en" et bascule vers /projets/audit-contenu/ (3.6211ms)
✔ jumelles (C7) : /projets/matrice-competences/ existe, est en lang="fr" et bascule vers /en/projects/skills-matrix/ (2.3958ms)
✔ jumelles (C7) : /en/projects/skills-matrix/ existe, est en lang="en" et bascule vers /projets/matrice-competences/ (4.031ms)
✔ jumelles (C7) : /projets/fusion-plateformes/ existe, est en lang="fr" et bascule vers /en/projects/platform-merger/ (2.8571ms)
✔ jumelles (C7) : /en/projects/platform-merger/ existe, est en lang="en" et bascule vers /projets/fusion-plateformes/ (1.6232ms)
✔ jumelles (C7) : /projets/mises-en-situation/ existe, est en lang="fr" et bascule vers /en/projects/speaking-practice/ (2.4704ms)
✔ jumelles (C7) : /en/projects/speaking-practice/ existe, est en lang="en" et bascule vers /projets/mises-en-situation/ (3.7873ms)
✔ jumelles (C7) : /projets/tableau-de-bord-client/ existe, est en lang="fr" et bascule vers /en/projects/client-dashboard/ (2.8412ms)
✔ jumelles (C7) : /en/projects/client-dashboard/ existe, est en lang="en" et bascule vers /projets/tableau-de-bord-client/ (3.2912ms)
✔ jumelles (C7) : /a-propos/ existe, est en lang="fr" et bascule vers /en/about/ (1.3185ms)
✔ jumelles (C7) : /en/about/ existe, est en lang="en" et bascule vers /a-propos/ (3.0804ms)
✔ jumelles (C7) : /mon-metier/ existe, est en lang="fr" et bascule vers /en/my-job/ (2.0627ms)
✔ jumelles (C7) : /en/my-job/ existe, est en lang="en" et bascule vers /mon-metier/ (2.7032ms)
✔ liens internes : chaque <a href="/…"> mène à un fichier de dist/ (89.4532ms)
▶ menu dans un navigateur
  ✖ menu (navigateur) : 375 × 812, fermé sans débordement, ouvert avec les trois entrées dans l’ordre
  ✖ menu (navigateur) : 1280 × 800, les trois entrées sur une ligne, dans l’ordre
✖ menu dans un navigateur (71.8292ms)
✔ menu : les pages lues couvrent toutes les jumelles (le test ne passe pas à vide) (23.9052ms)
✔ menu : sur chaque page, trois entrées dans l’ordre, chacune vers la page de la langue de la page (133.0924ms)
✔ menu : la page active porte aria-current sur son entrée, et elle seule (107.2467ms)
✔ mon métier : /mon-metier/ est construite, en lang="fr", et répond à sa jumelle /en/my-job/ (6.6425ms)
✔ mon métier : /mon-metier/ figure au plan du site (23.1856ms)
✔ mon métier : l'accueil / porte, juste après le sous-titre, la ligne-lien « Mon métier et mes points forts, en clair (2 min) » vers /mon-metier/ (19.4711ms)
✔ mon métier : /mon-metier/ a un h1 « Mon métier en clair » et quatre h2, dans l'ordre (2.6446ms)
✔ mon métier : /mon-metier/ renvoie vers les quatre projets et « À propos » de sa langue, et chaque lien du texte mène à une page construite (3.3876ms)
✔ mon métier : /mon-metier/ porte la bulle « discovery », avec sa définition (fr) (3.9562ms)
✔ mon métier : /en/my-job/ est construite, en lang="en", et répond à sa jumelle /mon-metier/ (4.0525ms)
✔ mon métier : /en/my-job/ figure au plan du site (18.3718ms)
✔ mon métier : l'accueil /en/ porte, juste après le sous-titre, la ligne-lien « My job and my strengths, in plain English (2 min) » vers /en/my-job/ (12.7021ms)
✔ mon métier : /en/my-job/ a un h1 « My job in plain English » et quatre h2, dans l'ordre (1.963ms)
✔ mon métier : /en/my-job/ renvoie vers les quatre projets et « À propos » de sa langue, et chaque lien du texte mène à une page construite (2.6016ms)
✔ mon métier : /en/my-job/ porte la bulle « discovery », avec sa définition (en) (2.7239ms)
✔ la lecture des imports voit un chargement de tests/ sous toutes ses formes (4.3441ms)
✔ aucun module d'ops/ ne charge un fichier de tests/ (41.1863ms)
✔ aucun fichier suivi ne dépasse 800 lignes (1.9318ms)
✔ chaque exception nommée est encore justifiée (0.6793ms)
✔ la lecture des appels voit police(…) et avecPolicesTtf([…]) (3.5685ms)
✔ chaque graisse que lisent les scripts d'images a son WOFF 1 dans node_modules (33.005ms)
✔ produits : aucun fichier produit jetable n’est suivi par git (110.4744ms)
✔ produits : .gitignore écarte les fichiers produits jetables (110.173ms)
✔ accueil : / présente les sept projets dans l'ordre, une flèche entre UserVoice et l'analyse du NPS, une entre l'analyse et Audit contenu ; le trio du récit porte 03, 04, 05 et leurs deux flèches, la Matrice (06) et le Tableau de bord client (07) viennent à part juste dessous, sans flèche (39.4371ms)
✔ projet suivant : chaque page projet en FR renvoie à la suivante de l'accueil, en boucle (12.2371ms)
✔ accueil : /en/ présente les sept projets dans l'ordre, une flèche entre UserVoice et l'analyse du NPS, une entre l'analyse et Audit contenu ; le trio du récit porte 03, 04, 05 et leurs deux flèches, la Matrice (06) et le Tableau de bord client (07) viennent à part juste dessous, sans flèche (30.0795ms)
✔ projet suivant : chaque page projet en EN renvoie à la suivante de l'accueil, en boucle (13.3834ms)
✔ fusion : /projets/fusion-plateformes/ a trois figure picture, source large, img à alt non vide hors lien, SVG présents (3.7335ms)
✔ fusion : /en/projects/platform-merger/ a trois figure picture, source large, img à alt non vide hors lien, SVG présents (7.2003ms)
✔ deploy.yml : le workflow ne donne que « contents: read » (5.2288ms)
✔ deploy.yml : seul le job publier reçoit des droits, et il attend tester (3.298ms)
✔ .github/workflows/deploy.yml : les secrets des listes ne servent que dans l'étape des listes (4.0937ms)
✔ .github/workflows/tests.yml : les secrets des listes ne servent que dans l'étape des listes (1.0662ms)
✔ .github/workflows/deploy.yml : les listes arrivent après l'installation, juste avant verifier (3.1675ms)
✔ .github/workflows/tests.yml : les listes arrivent après l'installation, juste avant verifier (0.7712ms)
✔ .github/workflows/deploy.yml : aucun cache npm (2.2657ms)
✔ .github/workflows/tests.yml : aucun cache npm (2.3958ms)
✔ le registre a des fiches, toutes nommées NNNN-titre.md (3.5726ms)
✔ chaque fiche du registre écrit un statut permis (179.7836ms)
✔ enTete : espaces dans les accents graves retirées, ligne de valeurs courte lue vide (0.8766ms)
✔ enTete : colonnes par leur nom, accents graves et espaces bordantes retirés (0.2998ms)
✔ enTete : un tableau dans un bloc de code ne compte pas (4.7473ms)
✔ enTete : ```sh ou ``` dans un bloc ``` ou ```` ne le ferment pas (registre/0133) (0.3929ms)
✔ enTete : pas de tableau, refus nommé (1.3564ms)
✔ enTete : en-tête sans ligne de valeurs, refus nommé (0.3081ms)
✔ coût : une fiche sans tableau est sans objet (0.2789ms)
✔ coût : une fiche qui n'est pas un chantier clos est sans objet (0.5632ms)
✔ coût : colonnes lues par leur nom, quel que soit l'ordre (4.727ms)
✔ coût : un tableau dans un bloc de code ne compte pas (1.078ms)
✔ coût : accents graves et espaces autour de la valeur retirés (0.4085ms)
✔ coût : chantier clos avec cout_reel vide, refusé (0.272ms)
✔ coût : CRLF, même verdict (0.3339ms)
✔ coût : chantier clos sans colonne cout_reel, refusé (0.224ms)
✔ coût : milliers à l'espace, insécable ou fine insécable, admis (0.5915ms)
✔ coût : décimal, zéro, texte ajouté, mauvais groupes : pas un nombre (0.775ms)
✔ exceptions : 28 entrées, chacune avec sa source (0.2675ms)
✔ garde des exceptions : fiche absente, ouverte, autre nature ou chiffrée : caduque (5.0502ms)
✔ contrôle du coût : seul un chantier clos chiffré, ou en exception, passe (0.69ms)
✔ contrôle du registre : exception caduque et coût manquant, chacun signalé (0.5345ms)
✔ chaque chantier clos du registre a un coût réel chiffré, sauf les exceptions nommées (73.5959ms)
✔ masse : coutDe rend le verdict de la famille sur 500 fiches tirées (18.1008ms)
✔ bande : index.html, à 375 et 1440 px le trio est peint en sable de bord à bord par une image de bordure ; aucune règle ne vise un enfant du trio qui n'existe pas (61.2766ms)
✔ bande : en/index.html, à 375 et 1440 px le trio est peint en sable de bord à bord par une image de bordure ; aucune règle ne vise un enfant du trio qui n'existe pas (50.1935ms)
✔ garde-fou : aucun pseudo-élément de 100vw, la solution de la maquette écartée pour la bande (97.2785ms)
✔ html et body, sur toutes les pages, à 375 et 1440 px : encre sous html (le rebond d'iOS prolonge le pied), ivoire sur body, aucun overflow-x (344.6802ms)
✔ pied : 404.html, un pied sombre (encre, filet ambre de 4 px, marge au-dessus), texte et focus ivoire ; LinkedIn et la langue courante soulignés, l'autre langue au survol et au focus seulement (51.6966ms)
✔ pied : a-propos/index.html, un pied sombre (encre, filet ambre de 4 px, marge au-dessus), texte et focus ivoire ; LinkedIn et la langue courante soulignés, l'autre langue au survol et au focus seulement (34.5137ms)
✔ pied : en/about/index.html, un pied sombre (encre, filet ambre de 4 px, marge au-dessus), texte et focus ivoire ; LinkedIn et la langue courante soulignés, l'autre langue au survol et au focus seulement (20.3032ms)
✔ pied : en/index.html, un pied sombre (encre, filet ambre de 4 px, marge au-dessus), texte et focus ivoire ; LinkedIn et la langue courante soulignés, l'autre langue au survol et au focus seulement (60.4177ms)
✔ pied : en/my-job/index.html, un pied sombre (encre, filet ambre de 4 px, marge au-dessus), texte et focus ivoire ; LinkedIn et la langue courante soulignés, l'autre langue au survol et au focus seulement (21.9365ms)
✔ pied : en/projects/client-dashboard/index.html, un pied sombre (encre, filet ambre de 4 px, marge au-dessus), texte et focus ivoire ; LinkedIn et la langue courante soulignés, l'autre langue au survol et au focus seulement (58.8841ms)
✔ pied : en/projects/content-audit/index.html, un pied sombre (encre, filet ambre de 4 px, marge au-dessus), texte et focus ivoire ; LinkedIn et la langue courante soulignés, l'autre langue au survol et au focus seulement (46.5335ms)
✔ pied : en/projects/nps-analysis/index.html, un pied sombre (encre, filet ambre de 4 px, marge au-dessus), texte et focus ivoire ; LinkedIn et la langue courante soulignés, l'autre langue au survol et au focus seulement (43.5646ms)
✔ pied : en/projects/platform-merger/index.html, un pied sombre (encre, filet ambre de 4 px, marge au-dessus), texte et focus ivoire ; LinkedIn et la langue courante soulignés, l'autre langue au survol et au focus seulement (39.827ms)
✔ pied : en/projects/skills-matrix/index.html, un pied sombre (encre, filet ambre de 4 px, marge au-dessus), texte et focus ivoire ; LinkedIn et la langue courante soulignés, l'autre langue au survol et au focus seulement (40.6458ms)
✔ pied : en/projects/speaking-practice/index.html, un pied sombre (encre, filet ambre de 4 px, marge au-dessus), texte et focus ivoire ; LinkedIn et la langue courante soulignés, l'autre langue au survol et au focus seulement (31.7161ms)
✔ pied : en/projects/uservoice/index.html, un pied sombre (encre, filet ambre de 4 px, marge au-dessus), texte et focus ivoire ; LinkedIn et la langue courante soulignés, l'autre langue au survol et au focus seulement (28.1913ms)
✔ pied : index.html, un pied sombre (encre, filet ambre de 4 px, marge au-dessus), texte et focus ivoire ; LinkedIn et la langue courante soulignés, l'autre langue au survol et au focus seulement (34.8774ms)
✔ pied : mon-metier/index.html, un pied sombre (encre, filet ambre de 4 px, marge au-dessus), texte et focus ivoire ; LinkedIn et la langue courante soulignés, l'autre langue au survol et au focus seulement (16.4394ms)
✔ pied : projets/analyse-nps/index.html, un pied sombre (encre, filet ambre de 4 px, marge au-dessus), texte et focus ivoire ; LinkedIn et la langue courante soulignés, l'autre langue au survol et au focus seulement (27.798ms)
✔ pied : projets/audit-contenu/index.html, un pied sombre (encre, filet ambre de 4 px, marge au-dessus), texte et focus ivoire ; LinkedIn et la langue courante soulignés, l'autre langue au survol et au focus seulement (30.1781ms)
✔ pied : projets/fusion-plateformes/index.html, un pied sombre (encre, filet ambre de 4 px, marge au-dessus), texte et focus ivoire ; LinkedIn et la langue courante soulignés, l'autre langue au survol et au focus seulement (28.9852ms)
✔ pied : projets/matrice-competences/index.html, un pied sombre (encre, filet ambre de 4 px, marge au-dessus), texte et focus ivoire ; LinkedIn et la langue courante soulignés, l'autre langue au survol et au focus seulement (29.2911ms)
✔ pied : projets/mises-en-situation/index.html, un pied sombre (encre, filet ambre de 4 px, marge au-dessus), texte et focus ivoire ; LinkedIn et la langue courante soulignés, l'autre langue au survol et au focus seulement (33.82ms)
✔ pied : projets/tableau-de-bord-client/index.html, un pied sombre (encre, filet ambre de 4 px, marge au-dessus), texte et focus ivoire ; LinkedIn et la langue courante soulignés, l'autre langue au survol et au focus seulement (30.5506ms)
✔ pied : projets/uservoice/index.html, un pied sombre (encre, filet ambre de 4 px, marge au-dessus), texte et focus ivoire ; LinkedIn et la langue courante soulignés, l'autre langue au survol et au focus seulement (29.5694ms)
✔ cartes : index.html, au survol et au focus une surface (sable sur l'ivoire, ivoire sur le sable) bordée d'un filet sans ombre, sans transition si le mouvement est réduit (48.2504ms)
✔ cartes : index.html, aucune carte ne porte de filet ni de marge non compensée ; le filet du projet à part est sur le bloc, seulement sans bande (41.8562ms)
✔ cartes : index.html, le focus garde un contour de 3 px en encre, décalé entre −(marge de la carte) et 0 ; le numéro est en ardoise, sans contour de lettre (70.2859ms)
✔ sol : index.html, la bande sous la ligne de sol est coupée net à 87,5 
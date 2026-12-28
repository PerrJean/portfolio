# 0133 — Brief : revue (tour 1, complet)

Worktree : `C:\Users\Jean PERRIER\Portfolio\.claude\worktrees\chantier-0116-matrice-654181`
(travaille là, et nulle part ailleurs ; fichiers jetables sous
`C:\Users\Jean PERRIER\AppData\Local\Temp\claude\s\128919957294\scratchpad\revue-0133`).
Windows : PowerShell 7 ou Git Bash, `node` 24 et `npm` dans le PATH ;
`PLAYWRIGHT_BROWSERS_PATH` = `C:\Users\Jean PERRIER\.local\share\ms-playwright`
si tu lances `npm run verifier`. Interdits : `git stash`, `checkout`,
`reset`, `commit`, `push`, `npm install` ou `npm ci`, toute modification
durable d'un fichier suivi par git ou de `node_modules`. Une cassure se fait
dans le worktree seulement si tu la rétablis aussitôt par l'édition inverse,
et `git diff --exit-code HEAD` doit sortir en 0 à la fin (et `node_modules`
rétabli à l'identique) ; sinon, sur une copie dans le dossier jetable. Ne
touche ni aux images ni au test de poids d'un autre chantier (0132).

Tu es un relecteur neuf. Le chantier fait cinq petits points d'hygiène :
cache npm retiré de la CI, module commun `ops/commun/site.mjs` qui coupe la
dépendance de l'outillage vers les tests, clôtures des blocs de code lues
comme au rendu Markdown, police montée en 5.3.1, test des fichiers WOFF 1.
Tu juges le diff contre la fiche.

## À lire (deux sources, pas plus)

1. `registre/0133-hygiene-ci-et-tests.md`, en entier (tranché et spec font
   la règle ; les sections par point disent ce qui a été fait et mesuré).
2. Le diff : `git diff efd8793 619d152 -- . ':!registre' ':!prompts'`
   (le commit `a2fe2c9` est la mise en commun, à juger à part :
   `git diff 6fb7b1d a2fe2c9`).

## À faire

1. **Cache** : plus aucun cache npm dans `deploy.yml` et `tests.yml` ;
   l'évaluation de la fiche est-elle juste (portée des caches GitHub,
   sommes du verrou) ? Le nouveau cas de `tests/publication-droits.test.mjs`
   voit-il les façons réalistes de remettre un cache ?
2. **Module commun** : corps déplacés sans changement, `RACINE` juste depuis
   `ops/commun/`, réexport complet (aucun test cassé, aucun import de test
   changé) ; l'alerte des phrases longues rend la même chose ; la carte
   (`python "C:\Users\Jean PERRIER\.claude\skills\architecte\outils\carte.py"
   --racine .`) sort en code 0 sans dépendance hors du sens déclaré ;
   `tests/outillage-sans-tests.test.mjs` voit-il un import de `tests/` sous
   ses formes réalistes ?
3. **Clôtures** : `horsBlocsDeCode` (`tests/outils.mjs`) suit-elle la règle
   de la spec (CommonMark, sauf l'indentation) ? Le commit de mise en commun
   ne change-t-il aucune assertion (`git diff -U0 6fb7b1d a2fe2c9 --
   tests/*.test.mjs`) ? La version naïve du contrôle de masse est-elle
   vraiment indépendante, et ses tirages couvrent-ils les cas de bord ?
4. **Police** : `package.json` et `package-lock.json` identiques au diff de
   la PR #28 (`gh pr diff 28 -R PerrJean/portfolio` si `gh` répond ; sinon le
   dire) ?
5. **WOFF 1** : `tests/police.test.mjs` rougit-il si un fichier manque ou
   change de format, et si une graisse est ajoutée à un script d'images ?
   La dépendance `tests → images` ajoutée à `blocs.json` est-elle la bonne
   réponse ?
6. `npm run verifier` complet : vert, 396 tests ou plus ?
7. Casse deux ou trois fois hors des cassures que dit la fiche, rejoue une
   de ses lignes, et juge les « sans objet ».

## Rendu

**Première ligne** : `PASSE`, `PASSE SOUS RÉSERVE` (avec « code juste ») ou
`NE PASSE PAS`. Puis les problèmes (fichier, ligne, preuve par commande), les
cassures tentées et leur résultat (fichier, ligne, remplacement, test qui
rougit ou non), les remarques non bloquantes dites comme telles. Chaque
chiffre cité sort d'une commande, collée.

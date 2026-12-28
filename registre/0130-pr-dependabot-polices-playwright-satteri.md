# 0130 — PR Dependabot #25, #26, #27 (police 6, playwright 1.66, Sätteri 0.5)

| nature | etape | statut | cout_estime | cout_reel | modele |
|---|---|---|---|---|---|
| `chantier` | `outil` | `clos 2026-12-28` | 350 | 361 | `claude-opus-5-5` |

**Origine** : le push de registre/0129 a fait ouvrir à Dependabot trois PR
sur `PerrJean/portfolio`, le 2026-12-28 :
- #25 : `@fontsource/atkinson-hyperlegible-next` 5.3.0 → 6.0.0 (majeure) ;
- #26 : `playwright` 1.65.1 → 1.66.1 ;
- #27 : `@astrojs/markdown-satteri` 0.4.10 → 0.5.1 (version 0.x : une
  mineure peut casser).

Demande transmise par la session maître le 2026-12-28 : Jean a décidé de
les traiter maintenant.

**À faire** : chaque montée à part, dans la branche, sans fusionner les PR
telles quelles ; `npm run verifier` vert et un commit après chacune ; fusion
dans `main`, CI « Publier sur GitHub Pages » verte sur le commit poussé ;
les trois PR fermées avec un renvoi au commit de fusion et à cette fiche,
et le motif pour une montée écartée.
- #25 : lire les notes de version ; construire le site avant et après,
  comparer le poids des polices servies et le rendu : le texte ne doit pas
  changer d'aspect.
- #26 : Chromium de la nouvelle version dans `PLAYWRIGHT_BROWSERS_PATH`
  (`C:\Users\Jean PERRIER\.local\share\ms-playwright`), jamais sous AppData ;
  le chemin de l'ancien Chromium noté ici, sans le supprimer (sa suppression
  se demande à Jean).
- #27 : lire les notes de version, vérifier le rendu Markdown du site.

**Coût estimé** : 350 (convention, registre/0111), somme des rôles :
- session : 250 (trois montées, deux notes de version, comparaison des
  polices et du rendu avant et après, Chromium, fusion, CI et fermeture des
  PR ; 0129 : 184 pour quatre montées sans comparaison de rendu) ;
- revue : 100, un tour (un sous-agent neuf sur le diff et cette fiche) ;
- spec, tests, code, corrections, essai, autre : 0, sans objet (aucune
  logique écrite : `verifier` et la CI jugent les montées).

Méthode : session seule (la session fait les montées ; s'y ajoute la
relecture du diff par un sous-agent neuf, comme registre/0129, tranché 3)

**Écart médian, méthode session seule** : 0129 seule, ×0,95.

**Branche** : `claude/chantier-0130-0131-544f89`, worktree
`.claude/worktrees/chantier-0110-registre-4f4bc8`, partie de `d527020`
(`origin/main`). Dépôt public ; aucune CI sur l'envoi d'une branche
(`M71-1` écartée, registre/0126) : le poste juge par `npm run verifier`,
puis `deploy.yml` sur `main`. Dernière CI de `main` : run 52330392910 sur
`d527020`, succès.

## État de référence

`npm run verifier` sur `d3fbcda` (fiche seule, arbre de `d527020`) :
`verifier : VERT -- build 10 s, tests 98 s, total 108 s`, `ℹ tests 376`,
`ℹ pass 376`, `ℹ fail 0`.

## #25 : police 5.3.0 → 6.0.0

Pas de notes de version : la PR renvoie au journal des commits de
`fontsource/font-files`. Comparaison des deux paquets (`npm pack` des deux
versions, puis fontTools et HarfBuzz par `uv run --no-project --with
fonttools --with brotli --with uharfbuzz`, scripts hors du dépôt) :

| point | 5.3.0 | 6.0.0 |
|---|---|---|
| fichiers du paquet | 112 | 110 |
| `files/*.woff` (WOFF 1) / `files/*.woff2` / `*.css` | 28 / 28 / 47 | **0** / 42 / 63 : WOFF 2 seul |
| `latin-400.css` | `src` WOFF 2 puis WOFF 1, sans `unicode-range` | `src` WOFF 2 seul, `unicode-range` en 24 plages |
| version de la fonte (`name` 5) | 2.001 | 2.001 |
| glyphes / codes de la `cmap` | 247 / 219 | 245 / 218 (U+0102, « Ă », retiré) |
| métriques verticales (`hhea`, `OS/2`) | 984 / −316 / 0 | identiques |
| WOFF 2 servis, 400 + 700 + 800 | 12 096 + 12 732 + 12 644 = 37 472 octets | 11 508 + 12 092 + 12 060 = 35 660 octets (−1 812, −4,8 %) |

Sur le site construit avant la montée (`npx astro build --outDir
.dist-avant`, 21 pages hors démo DentalSoft) :
- 97 caractères distincts dans le texte des pages ; 96 dessinés par la
  police dans les deux versions, les mêmes ; U+2192 (« → ») hors de la
  police dans les deux, donc rendu par la même police de repli ;
- contours et chasses de ces 96 caractères : 0 différence, en 400, 700
  et 800 ;
- mise en forme HarfBuzz (crénage et ligatures) de chaque ligne de texte
  des 21 pages : **0 ligne différente sur 2 003**, dans chaque graisse.

Le texte du site ne change donc pas d'aspect. Seule différence de
métadonnée : `fsSelection` de la graisse 700 passe de 160 (gras) à 192
(normal), sans effet sur le navigateur, qui suit le `font-weight` de
`@font-face`.

**Ce qui casse** : `ops/images/commun/police.mjs` lit
`files/atkinson-hyperlegible-next-latin-<graisse>-normal.woff` (WOFF 1, lu
table par table, converti en TTF) pour les chasses, les contours et le
texte des illustrations ; neuf scripts de `ops/images/` l'importent
(`git grep -ln "commun/police" -- ops`). Avec la 6.0.0, ce fichier n'existe
plus. Aucun test ne joue ces scripts (`git grep -ln "ops/images" -- tests` :
`tests/produits.test.mjs` seul, qui ne vérifie que l'exclusion de leurs
planches) : `verifier` resterait vert et la casse ne se verrait qu'au
prochain passage des scripts d'images.

**Suite** (tranché, 2026-12-28) : écartée. Règle `ignore` relue par
`uv run --no-project --with pyyaml python -I -c "…"` :
`[[{"dependency-name": "typescript", "update-types":
["version-update:semver-major"]}, {"dependency-name":
"@fontsource/atkinson-hyperlegible-next", "update-types":
["version-update:semver-major"]}], null]`. `npm run verifier` :
`verifier : VERT -- build 5 s, tests 56 s, total 61 s`, `ℹ tests 376`,
`ℹ pass 376`, `ℹ fail 0`.

## #26 : playwright 1.65.1 → 1.66.1

Notes de version lues (`gh api repos/microsoft/playwright/releases`) :
1.66.0 annonce quatre ruptures : `locator.waitForFunction()` (attend la
promesse du prédicat), les instantanés d'accessibilité (`[required]`, noms
des `<option>`), ceux du mode IA (liens relatifs, `/baseURI`) et le chemin
par défaut des cookies ; 1.66.1 corrige des bogues et passe Chromium en
161.0.8219.4. Nos deux tests en navigateur
(`tests/infobulles-navigateur.test.mjs`, `tests/menu-navigateur.test.mjs`)
importent `chromium` de `playwright` et n'emploient aucune de ces API
(`git grep -nE
"waitForFunction|ariaSnapshot|AriaSnapshot|addCookies|cookies" -- tests` :
rien, relevé par la revue).

`npm install --save-dev playwright@1.66.1` : `package.json` passe à
`^1.66.1`, le verrou à `playwright` et `playwright-core` 1.66.1. Puis
`npx playwright install chromium`, avec `PLAYWRIGHT_BROWSERS_PATH` =
`C:\Users\Jean PERRIER\.local\share\ms-playwright` : Chromium 1260 et son
shell headless téléchargés (138,9 Mio pour le shell), dans
`chromium-1260` et `chromium_headless_shell-1260`.

**L'ancien Chromium** : `C:\Users\Jean PERRIER\.local\share\ms-playwright\chromium-1255`
et `…\chromium_headless_shell-1255` (registre/0124). **Playwright les a
supprimés lui-même** pendant cette installation : il retire les révisions
qu'aucune installation inscrite dans `.links` ne demande plus, et la seule
inscrite là était ce worktree (`.links` ne contient plus que son
`node_modules\playwright-core`). Le dossier principal du dépôt
(`C:\Users\Jean PERRIER\Portfolio`, encore en 1.65.1) a inscrit son lien
dans `AppData\Local\ms-playwright\.links`, pas dans `.local` : il n'a plus
de Chromium jusqu'à son `npm ci` de la fusion, qui le passe en 1.66.1. Rien
n'a été supprimé par la session. Reste sous AppData, inutilisé et non
touché : `C:\Users\Jean PERRIER\AppData\Local\ms-playwright` (`ffmpeg-1013`,
`winldd-1007`, `.links` avec le dossier principal du Portfolio et un
worktree de FinancesFoyer) ; sa suppression revient à Jean.

`npm run verifier` après la montée : `verifier : VERT -- build 9 s, tests
84 s, total 93 s`, `ℹ tests 376`, `ℹ pass 376`, `ℹ fail 0`,
`ℹ cancelled 0` (les tests en navigateur tournent sur Chromium 1260).

## #27 : `@astrojs/markdown-satteri` 0.4.10 → 0.5.1

Notes de version lues (`gh api repos/withastro/astro/releases`, étiquettes
`@astrojs/markdown-satteri@*`) :
- 0.5.0 : métadonnées de la collection passées aux plugins Markdown,
  derrière le drapeau expérimental `collectionMetadata` (non activé ici) ;
  directives MDX `client:*` avant leur `import` (pas de MDX ici) ; texte
  après deux-points conservé quand `features.directive` est actif (non
  activé) ; `@astrojs/internal-helpers` 0.14 ;
- 0.5.1 : images en référence (`![alt][id]`) optimisées ;
  `@astrojs/internal-helpers` 0.14.1.

Notre usage : `satteri({ hastPlugins: [rehypeSchemas] })` dans
`astro.config.mjs`, un plugin `raw` qui lit `ctx.fileURL` et
`ctx.data.astro.frontmatter` (`src/components/schemas/rehype-schemas.mjs`).
Ni directive, ni drapeau expérimental, ni image en référence dans les 14
fichiers Markdown de `src/` (`git grep -nE "!\[[^]]*\]\[[^]]*\]|^\s*:[a-z]+\[|\]:\s"
-- "src/**/*.md"` : rien). Le moteur `satteri` reste en 0.11.7.

Avant la montée, deux copies : la nôtre en 0.4.10, celle d'Astro 7.5.3 en
0.5.1 (`npm ls @astrojs/markdown-satteri`). Après `npm install
@astrojs/markdown-satteri@0.5.1` (`^0.5.1`), une seule, dédoublonnée ; dans le
verrou, 10 lignes ajoutées et 54 retirées (`git diff --numstat
package-lock.json`).

**Rendu** : site construit avant (`.dist-avant`, police 5.3.0, Sätteri
0.4.10) et après (`npx astro build --outDir .dist-apres`), comparés par
`Get-FileHash` fichier par fichier : 78 fichiers de part et d'autre, aucun
en plus ni en moins, **0 fichier différent**. Le rendu Markdown est
identique à l'octet.

`npm run verifier` après la montée : `verifier : VERT -- build 5 s, tests
65 s, total 70 s`, `ℹ tests 376`, `ℹ pass 376`, `ℹ fail 0`.

## Tranché

- Session maître, pour Jean, 2026-12-28 : traiter les trois PR maintenant,
  une montée à la fois ; un choix qui se pose sur la police se pose à Jean.
- Jean, 2026-12-28, questionnaire, police (#25) : « Écarter, rester en 5 ».
  Options écartées : monter en copiant les trois WOFF 1 de la 5.3.0 dans
  `ops/images` (46 Ko, deux sources de la police), ou apprendre à
  `police.mjs` à lire le WOFF 2 (chantier de code à part). PR #25 à fermer
  avec ce motif après la fusion (voir « Fusion et PR ») ; règle `ignore` des majeures de
  `@fontsource/atkinson-hyperlegible-next` dans `.github/dependabot.yml`,
  commentée, à lever si `police.mjs` lit le WOFF 2.

## Revue

**Tour 1** (agent neuf, rôle revue, `claude-opus-5-5`, `prompts/0130-revue.md`,
124 155 tokens au harnais), complet, sur `db9e395` (brief `7d60b99`) :
**PASSE SOUS RÉSERVE**, « code juste ». `package.json`, verrou et
`.github/dependabot.yml` justes ; police refaite par `npm pack`, fontTools et
HarfBuzz par nœud de texte (1 155 nœuds, 0 différence ; les contours
« différents » d'une comparaison naïve ne tiennent qu'au nom d'un composant,
`uni0307.large` devenu `glyph00198`) ; `police.mjs` joué sur une copie :
`police(400)` rend 54,288 px pour « Bonjour » en 5, `ENOENT` en 6 ; une seule
copie de Sätteri, 78 fichiers et 0 différence entre les deux builds ; récit
de l'ancien Chromium cohérent avec les deux `.links`. Cinq cassures sur
copie : nom sans guillemets (erreur YAML visible), `update-types` en
scalaire, nom sans `-next`, nom sans `@` (ces trois-là passent la lecture
YAML : invisibles sans contrôle de forme), `police.mjs` sur la 6 (casse
franche, qu'aucun test ne voit).

**Réserve levée** : la fiche disait la PR #25 « fermée » avant qu'elle le
soit ; elle dit « à fermer après la fusion ». Repris aussi : les quatre
ruptures de playwright 1.66.0, au lieu de deux. Remarques non bloquantes
gardées au « Reste ».

| Tour | Verdict | Nature | Défauts | Tests manquants | Même famille ou nés d'une correction |
|---|---|---|---|---|---|
| 1 | PASSE SOUS RÉSERVE | complet, sur `db9e395` | 0 (fiche : 1 affirmation anticipée) | 0 | 0 |

## Clôture

**Coût réel : 361** (milliers de tokens, convention de registre/0111) :

| rôle | estimé | réel |
|---|---|---|
| session | 250 | 237 (`get_usage`, contexte de la session à la clôture : 236 586) |
| revue | 100, un tour | 124 (124 155 au harnais), un tour |
| autres | 0 | 0 |
| total | 350 | 361, écart ×1,03 |

**Cause de l'écart** : la revue, +24 : elle a refait la comparaison des
polices (`npm pack`, fontTools, HarfBuzz) et joué `police.mjs` sur la 6.
Le contexte de la session compte aussi la lecture d'`astro check` faite
pendant la revue pour préparer registre/0131.

**Écart médian, méthode session seule** : 0129 (×0,95) et 0130 (×1,03) ;
médiane sur deux fiches, **×0,99**.

**Après la fusion** : CI de `main`, fermeture des trois PR et lien du dossier
principal à Chromium, relevés dans la section « Fusion et PR », ajoutée par
la branche de registre/0131.

## Reste

- Aucun test ne voit la casse de `ops/images/commun/police.mjs` si la police
  monte en 6 par un autre chemin que Dependabot (revue, remarque non
  bloquante) : un test court « les WOFF 1 que lit `police.mjs` existent »
  la rendrait visible. À trancher par Jean.
- `C:\Users\Jean PERRIER\AppData\Local\ms-playwright` (`ffmpeg-1013`,
  `winldd-1007`, `.links`) reste en place, inutilisé par ce projet : sa
  suppression revient à Jean.

## Fusion et PR

Ajouté par la branche de registre/0131, après la clôture.

- **Fusion** : `63976a7` dans `main` (dossier principal), par `git merge
  --no-ff --no-commit`, puis `npm ci` (une fois), `npx playwright install
  chromium` (rien de téléchargé : le lien du dossier principal s'inscrit
  dans `.local\share\ms-playwright\.links`, qui nomme désormais ce dossier et
  le worktree), puis `git commit` ; le hook complet : `verifier : VERT --
  build 11 s, tests 64 s, total 75 s`, `ℹ tests 376`, `ℹ pass 376`.
- **CI** : `deploy.yml` sur `63976a7`, run 52352446271, `success`
  (17:55:33 → 17:57:11 UTC, 98 s).
- **PR** : #26 et #27 fermées avec un commentaire qui renvoie à la fusion
  et à cette fiche. #25 fermée par Dependabot lui-même à 17:55:35 UTC, dès
  la règle `ignore` arrivée sur `main` (« no longer being updated by
  Dependabot ») ; le motif de Jean y est ajouté en commentaire
  (`issuecomment-8159335725`).
- **Nouvelle PR** : Dependabot ouvre à 17:56:29 UTC la #28, police 5.3.0 →
  5.3.1, hors du champ de ce chantier. La 5.3.1 garde ses WOFF 1 (`npm
  pack` : 28 `.woff`, 28 `.woff2`) : `police.mjs` n'y perd rien. À trier.
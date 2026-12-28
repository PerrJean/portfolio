# 0124 — Vulnérabilités des dépendances signalées par GitHub

| nature | etape | statut | cout_estime | cout_reel | modele |
|---|---|---|---|---|---|
| `defaut` | `outil` | `clos 2026-12-28` | 150 | 136 | `claude-opus-5-5` |

**Relevé** : au push du 2026-12-28, GitHub annonce 8 vulnérabilités sur
`main` (2 hautes, 5 modérées, 1 basse ; onglet Security > Dependabot). Le
push ne touchait à aucune dépendance : les avis sont nouveaux, pas le code.

**Demande** (session qui a lancé celle-ci, 2026-12-28) : lister, dire pour
chacune si elle touche le site livré (`dist/`, statique) ou seulement
l'outillage, corriger par `npm audit fix` sans `--force` ; une montée de
version majeure se signale à Jean avant d'être faite.

**Coût estimé** : 150, la session seule (aucun sous-agent prévu). **Coût
réel** : 136, le contexte de la session à la clôture (`get_usage`),
traitement des PR Dependabot compris.

## Les 8 alertes

Aucune ne touche le site livré : `dist/` ne contient que du HTML, du CSS et
nos propres scripts ; aucun de ces paquets n'y entre. Toutes vivent dans
l'outillage de build et de dev, qui ne traite que nos propres fichiers.

| # | gravité | paquet (chaîne) | avis | portée | état |
|---|---|---|---|---|---|
| 44 | haute | http-cache-semantics < 4.3.0 (astro) | GHSA-f27v-pv5m-c5g6, joker `Vary` | build : cache des images distantes, que le site n'utilise pas | **corrigé** (4.3.0) |
| 39 | basse | astro ≤ 7.4.4 | GHSA-mh32-jxcr-mh9f, XSS par nom de balise dynamique | build : rendu à la construction, sans saisie de visiteur | **corrigé** (7.5.3) |
| 38 | modérée | astro ≤ 7.4.6 | GHSA-r3h5-4585-7x3w, endpoint d'images de `@astrojs/node` | aucune : pas d'adaptateur Node, site statique | **corrigé** (7.5.3) |
| 45 | haute | domutils ≤ 4.0.2 (astro > svgo > css-select) | GHSA-67qx-9g9r-35qr, `getFeed()` | build, code jamais chargé (ci-dessous) | **reste** |
| 43 | modérée | domutils ≤ 4.0.2 (idem) | GHSA-qx47-vpjg-465w, `find()` quadratique | idem | **reste** |
| 42 | modérée | css-what < 8.1.0 (astro > svgo) | GHSA-2xp8-p559-r942, pile du parseur | idem | **reste** |
| 41 | modérée | css-what < 8.1.0 (idem) | GHSA-4x64-245j-54h4, délimiteurs réémis | idem | **reste** |
| 40 | modérée | css-what < 8.1.0 (idem) | GHSA-9j36-46c5-8qff, pile à la sérialisation | idem | **reste** |

`npm audit` voit aussi semver 7.8.5 (ReDoS, via sharp et le serveur de
langage de `@astrojs/check`), que Dependabot ne liste pas : corrigé (7.8.6).

## Correction

`npm audit fix` sans `--force` : astro 7.3.5 → 7.5.3 (même majeure),
http-cache-semantics 4.3.0, semver 7.8.6. Seul `package-lock.json` change
(`^7.3.5` couvre 7.5.3). `npm run verifier` vert (326 tests, build 13 s,
total 104 s), hook de pre-commit vert.

**Après le push** (réanalyse de Dependabot, 2026-12-28 09:47 UTC) : 38, 39
et 44 passent `fixed` ; GitHub ouvre en même temps 4 alertes domutils que
`npm audit` listait déjà, sur le même paquet de la même chaîne svgo : 46
(GHSA-pvqx-4ghw-x6gp), 47 (GHSA-5pwf-qwq7-cwxj), 48 (GHSA-f3vc-4w2g-4762),
toutes modérées, et 49 (GHSA-42h4-gpjh-8xhf), haute. **Restent 9 alertes
ouvertes** (3 hautes, 6 modérées), toutes domutils ou css-what sous svgo,
pour la raison commune qui suit.

Les 9 alertes ouvertes portent sur **deux paquets seulement**, domutils
(2 hautes, 4 modérées ; la 49 haute s'ajoute à la 45) et css-what
(3 modérées) : des dépendances **transitives** qu'Astro déclare en
**runtime**, au sens de npm. Le site est statique : elles tournent au build,
sur la machine qui construit, jamais chez le visiteur.

## Les PR Dependabot ouvertes

Relevées par la session maître le 2026-12-28 ; réglages du dépôt
(alertes, correctifs de sécurité automatiques, mises à jour hebdomadaires,
`.github/dependabot.yml`, `registre/0027` et `0029`) inchangés.

| PR | mise à jour | sort |
|---|---|---|
| #24 | http-cache-semantics 4.2.0 → 4.3.0 | fermée : `main` porte déjà 4.3.0 |
| #23 | astro 7.3.5 → 7.4.12 | fermée : `main` porte 7.5.3, plancher `^7.5.3` |
| #21 | @astrojs/markdown-satteri 0.4.2 → 0.4.10 | intégrée ici (`^0.4.10`), fermée |
| #20 | @astrojs/sitemap 3.7.4 → 3.7.5 | intégrée ici, en 3.7.8 (`^3.7.8`), fermée |
| #22 | playwright 1.64.1 → 1.65.1 | **laissée ouverte, à Jean** : la version suivante exige un nouveau Chromium (révision 1260) à télécharger dans `AppData\Local\ms-playwright` ; sans lui, les tests en navigateur tombent |
| #16 | typescript 6 → 7 | **majeure, laissée ouverte, à Jean** |
| #3 | actions/setup-node 4 → 7 | **majeure, laissée ouverte, à Jean** |
| #2 | actions/checkout 5 → 7 | **majeure, laissée ouverte, à Jean** |
| #1 | actions/setup-python 5 → 7 | **majeure, laissée ouverte, à Jean** |

Après l'intégration : `npm run verifier` vert (build 7 s, tests 68 s,
total 75 s).

## Les alertes restantes et leur raison

- **Pas de correctif compatible en amont** : svgo 4.1.0, la dernière
  version, exige `css-what ^7` et `css-select ^6` ; les correctifs sont dans
  css-what 8.1.0 et domutils 4.1.0 (via css-select 7), deux majeures plus
  loin. `npm audit fix --force` proposerait astro 5.15.9, une régression de
  deux majeures : écarté.
- **Code jamais chargé par ce site** : Astro importe svgo à la demande, dans
  `svgoOptimizer`, seulement si la configuration déclare un optimiseur SVG ;
  `astro.config.mjs` n'en déclare aucun.
- **Ce qui resterait possible**, à trancher par Jean, non fait : forcer
  css-select 7 et css-what 8 sous svgo par des `overrides` (montée majeure
  hors du contrat de svgo), ou marquer les 9 alertes « code non utilisé »
  dans Dependabot. Sinon elles se fermeront seules quand svgo et Astro
  monteront leurs dépendances.

## Suite, tranchée par Jean (2026-12-28, discussion maître)

- **Alertes** : « Clôturer, motif écrit ». Les 9 alertes sont fermées sur
  GitHub avec le motif « code non utilisé » et une phrase qui renvoie à
  cette fiche. GitHub les rouvre de lui-même si une nouvelle version
  vulnérable arrive. Plus aucune alerte ouverte (`node
  ops/alertes/dependabot.mjs`, registre/0125).
- **PR #22, playwright 1.65.1** : « Chromium hors d'AppData ». Variable
  utilisateur `PLAYWRIGHT_BROWSERS_PATH` = `C:\Users\Jean
  PERRIER\.local\share\ms-playwright`, visible par l'app et par les
  terminaux ; Chromium 1255 et son shell headless téléchargés (207 Mo
  compressés, 743 Mo sur le disque). La CI installe toujours son propre
  Chromium. `npm run verifier` vert : 331 tests sur 331, 72 s. L'ancien
  dossier `AppData\Local\ms-playwright` (révision 1248) reste en place,
  inutilisé.
- **Majeures** (typescript 7, Actions v7, PR #16, #1, #2, #3) : chantier à
  part, après la migration vers le modèle 4.8, qui touche aussi les
  workflows.

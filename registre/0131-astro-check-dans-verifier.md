# 0131 — `astro check` corrigé et joué par `verifier`

| nature | etape | statut | cout_estime | cout_reel | modele |
|---|---|---|---|---|---|
| `chantier` | `outil` | `clos 2026-12-28` | 450 | 209 | `claude-opus-5-5` |

**Origine** : registre/0129, « Reste » : `astro check` (`npm run check`)
porte 3 erreurs dans `astro.config.mjs` et n'est joué par aucun contrôle.
Jean a tranché le 2026-12-28 : « Corriger et l'ajouter » (transmis par la
session maître).

**À faire** :
- corriger les 3 erreurs de `astro.config.mjs` sans changer le site
  construit, `dist/` comparé avant et après ;
- faire jouer `astro check` par `npm run verifier`, pour qu'une erreur de
  types le rende rouge ; durée de `verifier` gardée raisonnable et notée ;
- respecter `blocs.json` : la carte doit passer.

**Coût estimé** : 450 (convention, registre/0111), somme des rôles :
- session : 250 (types des deux erreurs, comparaison de `dist/`, branchement
  dans `ops/verifier.mjs`, test de bout en bout révisé, mesures, fusion et
  CI ; 0130 : 237) ;
- revue : 200, deux tours prévus de 100 (chantier de code ; 0130 : 124
  pour un tour, qui a refait les mesures) ;
- spec, tests, code, corrections, essai, autre : 0 (tranché 3 : la session
  écrit test et code).

Méthode : session seule (la session écrit test et code ; s'y ajoute la
relecture par un sous-agent neuf, tranché 3)

**Écart médian, méthode session seule** : 0129 (×0,95), 0130 (×1,03) :
×0,99.

**Branche** : `claude/chantier-0130-0131-544f89`, avancée sur `63976a7`
(fusion de 0130, `main`), worktree
`.claude/worktrees/chantier-0110-registre-4f4bc8`. Dépôt public, aucune CI
de branche (`M71-1` écartée) : le poste juge par `npm run verifier`, puis
`deploy.yml` sur `main`.

## État de référence

`npm run check` sur l'arbre de `d527020` (le même pour ces fichiers),
18 s :

```
astro.config.mjs:35:50 - error ts(2322): Type '{ name: string; raw(noeud: any, ctx: any): { type: string; value: any; } | undefined; }' is not assignable to type 'HastPluginEntry'.
astro.config.mjs:12:39 - error ts(7031): Binding element 'injectRoute' implicitly has an 'any' type.
astro.config.mjs:12:30 - error ts(7031): Binding element 'command' implicitly has an 'any' type.
ops/images/fusion/planche.mjs:270:25 - warning ts(6133): 'T' is declared but its value is never read.
Result (110 files): 3 errors, 0 warnings, 10 hints
```

`npm run verifier` : vert, 376 tests, sur `63976a7` (hook de la fusion de
0130 : `build 11 s, tests 64 s, total 75 s`).

## Carte des blocs

`python "C:\Users\Jean PERRIER\.claude\skills\architecte\outils\carte.py"
--racine .` sur `63976a7` : code 0, « Hors carte : aucun fichier ».

| bloc touché | fichier | mesure | plafond | ajout estimé |
|---|---|---|---|---|
| outillage | `ops/verifier.mjs` (158 l.) | 540 lignes, 67 % | 800 (alerte 640) | +15 |
| tests | `tests/verifier-bout-en-bout.test.mjs` | 5 268 lignes, 73 % | 7 200 (alerte 5 760) | +25 |
| gabarits | `src/components/schemas/rehype-schemas.mjs` | 6 069 lignes, 66 % | 9 100 | +3 |
| configuration | `astro.config.mjs` | sans budget | 800 par fichier | +3 |

Aucun ajout n'atteint l'alerte ni la moitié d'une marge (outillage : marge
260, moitié 130). architecte : non requis.

## Tranché

- Jean, 2026-12-28 (session maître) : « Corriger et l'ajouter ».
- Jean, 2026-12-28, questionnaire (« question par question ») :
  1. **Quand** : « Complet seul, à la suite ». `astro check` joue dans
     `npm run verifier` complet, après le build et les tests ou avant eux,
     pas dans `--rapide` (hook des branches de chantier).
  2. **Avertissements** : « Erreurs seules ». Rouge sur une erreur ; les
     avertissements restent affichés.
  3. **Méthode** : « Session + relecture ». La session écrit test et code,
     un agent neuf relit et casse.

Précision après le questionnaire : la « variable inutilisée » citée dans la
question des avertissements est un indice (`hint`), pas un avertissement.
`astro check` affiche les `ts(6133)` avec l'étiquette `warning` mais les
compte en indices : `0 warnings, 10 hints` (six `ts(6133)` dans
`ops/images` et `tests`). Le choix « Erreurs seules » n'en change pas.

## Corrections des types

Deux annotations JSDoc, sans code exécuté changé :
- `astro.config.mjs` : `/** @returns {import('astro').AstroIntegration} */`
  sur `labo` donne leur type à `command` et `injectRoute` (2 erreurs
  `ts(7031)`) ;
- `src/components/schemas/rehype-schemas.mjs` : `/** @type
  {NonNullable<import('@astrojs/markdown-satteri').SatteriProcessorOptions['hastPlugins']>[number]} */`
  sur `rehypeSchemas` : sans lui, `type: 'raw'` se lit comme une chaîne
  quelconque et l'objet ne passe pas pour un `HastPluginEntry` (1 erreur
  `ts(2322)`). Le type vient de notre dépendance directe, pas de `satteri`,
  qu'elle tire.

`npm run check` après : `Result (110 files): 0 errors, 0 warnings, 10
hints`, code 0, 16 s.

**Site inchangé** : `npx astro build --outDir .dist-avant` sur `bcdbfc9`,
puis `--outDir .dist-apres` après les corrections, comparés par
`Get-FileHash` fichier par fichier : 78 fichiers de part et d'autre, aucun
en plus ni en moins, **0 fichier différent**.

## `astro check` dans `verifier`

`ops/verifier.mjs` : une fonction `verifierTypes` lance `astro check` par le
même binaire que le build (node, sans npx ni shell), après les tests, sans
`--rapide` seulement (tranché 1), et seulement si le build a réussi ; sortie
affichée au rouge seulement, comme le build ; la dernière ligne donne
`check N s` et, au rouge, `ROUGE (astro check echoue)`, ou
`ROUGE (des tests echouent, astro check echoue)` quand les deux échouent.
Code de sortie d'`astro check` : 1 sur une erreur, 0 sur avertissements et
indices (tranché 2, comportement par défaut d'`astro check`). 158 → 182
lignes (`(Get-Content ops/verifier.mjs).Count`).

**Test** : `tests/verifier-bout-en-bout.test.mjs` révisé pour ce qui
change : son faux `astro` sait `check` (trace à la racine factice, sortie
1 si `FAUX_CHECK_ROUGE`). Quatre cas nouveaux : joué sans `--rapide` et
durée notée, jamais avec `--rapide` même rouge ; check rouge : code 1,
ROUGE nommé, sa sortie affichée, dossier jetable supprimé ; tests et check
rouges : les deux causes ; build rouge : pas de check. Avant le code :
`ℹ tests 20`, `ℹ pass 17`, `ℹ fail 3` (les trois premiers, comportement
absent ; le quatrième est une garde, vraie avant comme après) ; après :
`ℹ pass 20`.

**`npm run verifier`** après : `verifier : VERT -- build 5 s, tests 59 s,
check 13 s, total 78 s`, `ℹ tests 380`, `ℹ pass 380`, `ℹ fail 0`
(référence 0130 : 61 à 108 s sans check). **Geste réel** : l'annotation de
`labo` retirée d'`astro.config.mjs`, `npm run verifier` : code 1,
`Result (110 files): - 2 errors`, `verifier : ROUGE (astro check echoue) --
build 5 s, tests 59 s, check 13 s, total 77 s` ; fichier rétabli, diff
revenu à ses 3 lignes.

`.claude/rules/code.md` : la ligne de `npm run verifier` nomme `astro
check`.
## Cassures avant la revue

Jouées par la session (`node <scratchpad>\cassures-0131.mjs .`) : une
édition de `ops/verifier.mjs` à la fois, `node --test
tests/verifier-bout-en-bout.test.mjs`, puis le fichier rétabli ; à la fin
`git diff --exit-code HEAD -- ops/verifier.mjs` : 0.

| famille | cassure (`ops/verifier.mjs`) | test qui rougit |
|---|---|---|
| 4, branche hors garde | `!options.rapide &&` retiré | astro check : joué sans `--rapide` … jamais avec `--rapide` |
| 3, cas combinés | la seconde cause écrase la première | tests et astro check rouges : les deux causes |
| 2, mauvais retour | `check.status === 0` retiré (vert quel que soit le code) | astro check rouge ; tests et astro check rouges |
| 4, garde | `verifierTypes` appelé aussi au build rouge | build rouge : astro check ne tourne pas |
| 1, bornes | sans objet : aucun seuil ni comparaison d'ordre | — |
| 5, geste réel | joué sur le vrai dépôt (annotation retirée, ROUGE, rétablie) | voir « Geste réel » plus haut |

Contrôle de masse : sans objet (ni calcul pur, ni analyse de texte, ni
règle de dates).

## Revue

Avant le tour : commit `7019756` (code), brief `add33f1` ; `npm run
verifier` sur le même contenu de code : `VERT -- build 5 s, tests 59 s,
check 13 s, total 78 s`, 380/380 (voir plus haut).

**Tour 1** (agent neuf, rôle revue, `claude-opus-5-5`, `prompts/0131-revue.md`,
128 898 tokens au harnais), complet, sur `7019756` : **PASSE**. Annotations
justes, type tiré de la dépendance directe ; site refait avec et sans elles
(78 fichiers, 0 différence) ; l'annotation de `rehypeSchemas` retirée
redonne l'erreur `ts(2322)` ; `verifierTypes` appelé dans la seule branche
du build vert, après les tests, sous `!options.rapide` ; hook et CI
l'héritent ; `@astrojs/check` en `dev` dans le verrou, aucun `omit` en CI ;
un `.dist-*` fautif n'est pas lu par `astro check` (`Result (110 files): -
0 errors`) ; `verifier` complet : `VERT -- build 5 s, tests 61 s, check
13 s, total 79 s`, 380/380. Cassures hors du tableau : durée du check
retirée (rougit), `--minimumFailingSeverity hint` ajouté (6 rouges),
sortie du check retirée au rouge (rougit), sortie affichée aussi au vert
(non vue), check avant les tests (non vue, permis par le tranché 1) ;
ligne `!options.rapide` du tableau rejouée (rougit) ; « sans objet » jugés
justes.

Remarques non bloquantes : sortie cachée au vert et place du check après
les tests, tenues par aucun test (au « Reste ») ; libellés de
`ops/hooks/pre-commit` (« build ou tests ») devenus incomplets : repris,
avec deux autres endroits du même fichier relevés par `git grep -nE "build
et (tous les )?tests|build \+ tous les tests|build jetable puis|build ou
(les )?tests" -- ops .github .claude CLAUDE.md CONTRAT.md README.md docs
tests/outils.mjs dev.cmd` (lignes 47, 59, 76 et 79 nomment désormais `astro
check`) ; `sh -n ops/hooks/pre-commit` : 0 ; `npm run verifier` : `VERT --
build 6 s, tests 62 s, check 15 s, total 83 s`, `ℹ tests 380`,
`ℹ pass 380`. Dossiers `.dist-avant` et `.dist-apres` supprimés.

| Tour | Verdict | Nature | Défauts | Tests manquants | Même famille ou nés d'une correction |
|---|---|---|---|---|---|
| 1 | PASSE | complet, sur `7019756` | 0 | 0 | 0 |

## Clôture

**Coût réel : 209** (milliers de tokens, convention de registre/0111) :

| rôle | estimé | réel |
|---|---|---|
| session | 250 | 80 (`get_usage` : 316 667 à la clôture de 0131, moins 236 586 à celle de 0130, même session) |
| revue | 200, deux tours | 129 (128 898 au harnais), un tour |
| autres | 0 | 0 |
| total | 450 | 209, écart ×0,46 |

**Cause de l'écart** : la session a mené 0130 puis 0131 ; sa charge fixe
(lecture des règles, du registre et de la convention, estimée à 85) est
comptée dans 0130, et 0131 ne prend que l'écart de contexte. Un seul tour de
revue au lieu des deux prévus (PASSE au premier). L'estimation par rôle
suppose une session par chantier.

**Écart médian, méthode session seule** : 0129 (×0,95), 0130 (×1,03),
0131 (×0,46) : **×0,95**.

**Modèles** : `claude-opus-5-5` seul ; aucune remontée.

## Reste

- Rien ne tient par un test que la sortie d'`astro check` reste cachée au
  vert, ni que le check passe après les tests (revue, non bloquant).
- Six indices `ts(6133)` (variables inutilisées dans `ops/images` et
  `tests`) et quatre `ts(2570)` restent affichés par `npm run check`, sans
  effet sur `verifier` (tranché 2).
- CI `deploy.yml` de la fusion de 0131 dans `main` : à relever par la vague
  suivante, comme pour les fiches précédentes.
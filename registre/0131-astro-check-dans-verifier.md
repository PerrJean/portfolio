# 0131 — `astro check` corrigé et joué par `verifier`

| nature | etape | statut | cout_estime | cout_reel | modele |
|---|---|---|---|---|---|
| `chantier` | `outil` | `en cours` | 450 | | `claude-opus-5-5` |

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

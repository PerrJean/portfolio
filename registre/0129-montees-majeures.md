# 0129 — Montées majeures proposées par Dependabot (typescript 7, actions en v7)

| nature | etape | statut | cout_estime | cout_reel | modele |
|---|---|---|---|---|---|
| `chantier` | `outil` | `en cours` | 300 | | `claude-opus-5-5` |

**Origine** : registre/0124, « Majeures » : les PR Dependabot #16
(typescript 6.0.3 → 7.0.2), #1 (actions/setup-python 5 → 7), #2
(actions/checkout 5 → 7) et #3 (actions/setup-node 4 → 7), laissées à Jean,
traitées dans un chantier à part après la migration vers le modèle 4.8
(registre/0126). Demande transmise par la session maître le 2026-12-28.

**À faire** : chaque montée à part, dans la branche, sans fusionner les PR
telles quelles ; `npm run verifier` vert et un commit après chacune ; fusion
dans `main`, CI « Publier sur GitHub Pages » verte sur le commit poussé ;
les quatre PR fermées avec un renvoi au commit de fusion et à cette fiche.

**Coût estimé** : 300 (convention, registre/0111), somme des rôles :
- session : 200 (lecture des notes de version, questionnaire, deux
  workflows, fusion et suivi de la CI ; 0128 : 220 avec un code à écrire) ;
- revue : 100, un tour (un sous-agent neuf sur un diff de quelques lignes) ;
- spec, tests, code, corrections, essai, autre : 0, sans objet (aucune
  logique à tester : la CI joue les workflows, tranché 3).

Méthode : session seule (la session fait les montées ; s'y ajoute la
relecture du diff par un sous-agent neuf, tranché 3, qu'aucune valeur de la
convention ne couvre)

**Branche** : `claude/chantier-majeures-81f9b9`, worktree
`.claude/worktrees/chantier-0110-registre-4f4bc8`, partie de `6950cf4`
(`origin/main`). Dépôt public ; aucune CI sur l'envoi d'une branche
(`M71-1` écartée, registre/0126) : le poste juge par `npm run verifier`,
puis `deploy.yml` sur `main`.

## Étape 1

### État de référence

`npm run verifier` sur `6950cf4` : `verifier : VERT -- build 6 s, tests
60 s, total 66 s`, 376 tests, 376 verts.

### Ce que disent les notes de version

Lues par `gh api repos/actions/<action>/releases` (versions `vN.0.0`).
Entrées utilisées par nos workflows : `checkout` aucune ; `setup-node`
`node-version: 24`, `cache: npm` ; `setup-python` `python-version: '3.12'`.

| action | de → à | ruptures lues | effet ici |
|---|---|---|---|
| checkout | v5 → v7 | v6 : identifiants persistés dans un fichier à part ; v7 : refus d'extraire une PR de fork sous `pull_request_target` et `workflow_run`, module ESM | aucun : aucune étape git après l'extraction, workflows en `push` et `pull_request` |
| setup-node | v4 → v7 | v5 : action en Node 24 (runner ≥ 2.327.1), cache automatique si `packageManager` ; v6 : cache automatique limité à npm ; v7 : export factice de `NODE_AUTH_TOKEN` retiré, ESM | aucun : runners hébergés par GitHub, `cache: npm` déclaré, pas de `packageManager`, aucune publication npm |
| setup-python | v5 → v7 | v6 : action en Node 24 ; v7 : entrée `pip-install` retirée, ESM | aucun : `pip-install` non utilisé |

La CI actuelle avertit déjà : `Node.js 20 is deprecated … actions/setup-node@v4,
actions/setup-python@v5` (journal du run 42764027929).

### TypeScript 7

- `npm view @astrojs/check version peerDependencies` : `0.9.12`,
  `typescript: ^5.0.0 || ^6.0.0` ; c'est sa dernière version. La CI de la
  PR #16 tombe à `npm ci` sur ce conflit (`ERESOLVE`, run 42764027929).
- `npm ls typescript --all` : typescript n'est tiré que par `@astrojs/check`
  et sa chaîne `@astrojs/language-server` / `@volar/*`. Astro 7.5.3 ne le
  demande pas.
- `astro check` (`npm run check`) n'est appelé ni par `ops/verifier.mjs` ni
  par la CI (`git grep -nE "typescript|astro check|tsc"`). Joué le
  2026-12-28 avec typescript 6.0.3 : `3 errors, 0 warnings, 10 hints`, toutes
  dans `astro.config.mjs` (lignes 12 et 35, types implicites et
  `HastPluginEntry`).

## Tranché

Jean, 2026-12-28, questionnaire (« question par question ») :
1. **TypeScript** : « Rester en 6 ». PR #16 fermée avec ce motif.
2. **Dependabot** : « Ignorer les majeures TS ». Règle `ignore` de
   typescript `version-update:semver-major` dans `.github/dependabot.yml`,
   commentée, à lever quand `@astrojs/check` accepte typescript 7.
3. **Méthode** : « Session + une relecture ». La session fait les montées,
   un sous-agent neuf relit le diff, `verifier` et la CI jugent.

## Reste

- `astro check` porte 3 erreurs dans `astro.config.mjs` et n'est joué par
  aucun contrôle : le faire entrer dans `verifier` ou retirer la commande,
  à trancher par Jean.
- `actions/upload-pages-artifact@v5` et `actions/deploy-pages@v5`, dans
  `deploy.yml`, hors du champ de ce chantier : Dependabot les proposera
  s'il en sort une majeure.

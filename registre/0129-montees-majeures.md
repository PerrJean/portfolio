# 0129 — Montées majeures proposées par Dependabot (typescript 7, actions en v7)

| nature | etape | statut | cout_estime | cout_reel | modele |
|---|---|---|---|---|---|
| `chantier` | `outil` | `clos 2026-12-28` | 300 | 285 | `claude-opus-5-5` |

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
| checkout | v5 → v7 | v6 : identifiants persistés dans un fichier à part ; v7 : refus d'extraire une PR de fork sous `pull_request_target` et `workflow_run`, module ESM | aucun : aucune étape git après l'extraction, workflows en `push`, `workflow_dispatch` et `pull_request` ; les PR de Dependabot partent d'une branche du dépôt, pas d'un fork |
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

## Montées

Une à la fois, chacune suivie de `npm run verifier` complet, puis d'un
commit (le hook joue la vitesse rapide des branches `claude/chantier-*`) et
d'un envoi de la branche. Aucun test ne fige les versions des actions
(`git grep -nE "@v[0-9]|setup-node|setup-python|checkout" -- tests` : rien).

| montée | commit | `npm run verifier` | hook |
|---|---|---|---|
| checkout 5 → 7 (PR #2) | `9e0a867` | VERT, 376/376, 73 s | VERT, 367 tests, 18 s |
| setup-node 4 → 7 (PR #3) | `c2c6f01` | VERT, 376/376, 66 s | VERT, 14 s |
| setup-python 5 → 7 (PR #1) | `c962d81` | VERT, 376/376, 66 s | VERT, 13 s |
| typescript : règle `ignore` (PR #16) | `c377016` | VERT, 376/376, 81 s | VERT, 15 s |

La règle `ignore` relue par
`uv run --no-project --with pyyaml python -c "…"` :
`[[{"dependency-name": "typescript", "update-types":
["version-update:semver-major"]}], null]` (écosystème npm seul).

## Revue

**Tour 1** (agent neuf, rôle revue, `claude-opus-5-5`, `prompts/0129-revue.md`,
100 525 tokens au harnais), complet, sur `c377016` : **PASSE**. Tags `v7`
présents et alignés sur la dernière version (checkout v7.0.1, setup-node
v7.2.0, setup-python v7.1.0) ; entrées `node-version`, `cache`,
`python-version` présentes dans l'`action.yml` de `v7` ; fiche conforme aux
notes, à `npm view` et `npm ls` ; règle `ignore` valide contre le schéma
SchemaStore `dependabot-2.0.json`. Cinq cassures, toutes vues :
`update-types` sans préfixe, `dependency_name`, `update-types` en scalaire
(refusés par le schéma), tag `v8` (HTTP 404), `pip-install` (1 dans
l'`action.yml` de `v6`, 0 dans celui de `v7`). Remarque non bloquante
reprise : `deploy.yml` a aussi `workflow_dispatch` (tableau des notes).

| Tour | Verdict | Nature | Défauts | Tests manquants | Même famille ou nés d'une correction |
|---|---|---|---|---|---|
| 1 | PASSE | complet, sur `c377016` | 0 | 0 | 0 |

## Clôture

**Coût réel : 285** (milliers de tokens, convention de registre/0111) :

| rôle | estimé | réel |
|---|---|---|
| session | 200 | 184 (`get_usage`, contexte de la session à la clôture : 184 354) |
| revue | 100, un tour | 101 (100 525 au harnais), un tour |
| autres | 0 | 0 |
| total | 300 | 285, écart ×0,95 |

**Cause de l'écart** : aucune à corriger ; un seul tour de revue, comme
prévu, et pas d'agent de tests ni de code (tranché 3).

**Écart médian, méthode session seule** : aucune autre fiche close ne porte
`Méthode : session seule` (`git grep -l "^Méthode : session seule"
registre` : 0129 seule) ; médiane sur une fiche, **×0,95**.

**CI** : aucune sur l'envoi d'une branche (`M71-1` écartée) ; la CI qui
juge est `deploy.yml` sur le commit de fusion poussé dans `main`.

## Reste

- `astro check` porte 3 erreurs dans `astro.config.mjs` et n'est joué par
  aucun contrôle : le faire entrer dans `verifier` ou retirer la commande,
  à trancher par Jean.
- `actions/upload-pages-artifact@v5` et `actions/deploy-pages@v5`, dans
  `deploy.yml`, hors du champ de ce chantier : Dependabot les proposera
  s'il en sort une majeure.
- setup-node v7 documente un risque d'empoisonnement du cache (PR #1567 de
  `actions/setup-node`) ; `cache: npm` de `deploy.yml` non évalué à ce
  titre (revue, remarque non bloquante).

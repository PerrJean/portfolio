# 0129 — Brief : revue (tour 1, complet)

Worktree : `C:\Users\Jean PERRIER\Portfolio\.claude\worktrees\chantier-0110-registre-4f4bc8`
(travaille là, et nulle part ailleurs ; fichiers jetables sous
`C:\Users\Jean PERRIER\AppData\Local\Temp\claude\s\888682240838\scratchpad`).
Windows : PowerShell 7 ou Git Bash, `node` 24 et `gh` dans le PATH.
Interdits : `git stash`, `checkout`, `reset`, `commit`, `push`, toute
modification d'un fichier suivi par git ; `gh` en lecture seule (`gh api` en
GET sur des dépôts publics, sans le compte : pas de `gh auth`).

Tu es un relecteur neuf. Le chantier monte trois actions GitHub en v7
(`actions/checkout`, `actions/setup-node`, `actions/setup-python`) dans les
deux workflows, et garde typescript en 6 par une règle `ignore` de
Dependabot, sur décision de Jean. Tu juges ce diff contre la fiche.

## À lire (deux sources, pas plus)

1. `registre/0129-montees-majeures.md` : « Ce que disent les notes de
   version », « TypeScript 7 », `## Tranché`.
2. Le diff : `git diff 6950cf4 c377016 -- .github/`.

## À faire

1. Pour chaque action montée : les notes de version de chaque majeure
   franchie (`gh api repos/actions/<action>/releases`, et le `action.yml` du
   tag `v7` : `gh api repos/actions/<action>/contents/action.yml?ref=v7`).
   Une entrée que nos workflows passent, renommée, retirée ou au sens
   changé ? Un défaut changé qui nous touche (cache, identifiants
   persistés, version de Node du runner, `pull_request` de Dependabot) ? Le
   tag `v7` existe-t-il bien pour chacune ?
2. La fiche dit-elle vrai : chaque affirmation du tableau des notes, de la
   section TypeScript (`npm view @astrojs/check peerDependencies`,
   `npm ls typescript --all`) ?
3. La règle `ignore` de `.github/dependabot.yml` : syntaxe valide pour
   Dependabot (`dependency-name`, `update-types`,
   `version-update:semver-major`), sur le bon écosystème, et laisse-t-elle
   passer les mineures et correctifs de typescript 6 ?
4. Ce qui manque au diff au regard du tranché, ou qui en déborde.
5. Casse deux ou trois fois ce qui se casse sur le poste : par exemple une
   règle `ignore` mal écrite, relue par
   `uv run --quiet --no-project --with pyyaml python -c "…"`, ou un tag
   d'action inexistant, cherché par `gh api`. Sur une copie dans le dossier
   jetable, jamais dans le worktree.

## Rendu

**Première ligne** : `PASSE`, `PASSE SOUS RÉSERVE` (avec « code juste ») ou
`NE PASSE PAS`. Puis les problèmes (fichier, ligne, preuve par commande), les
cassures tentées et leur résultat, les remarques non bloquantes dites comme
telles. Chaque chiffre cité sort d'une commande, collée.

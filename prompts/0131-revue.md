# 0131 — Brief : revue (tour 1, complet)

Worktree : `C:\Users\Jean PERRIER\Portfolio\.claude\worktrees\chantier-0110-registre-4f4bc8`
(travaille là, et nulle part ailleurs ; fichiers jetables sous
`C:\Users\Jean PERRIER\AppData\Local\Temp\claude\s\703369675999\scratchpad\revue-0131`).
Windows : PowerShell 7 ou Git Bash, `node` 24 et `npm` dans le PATH ;
`PLAYWRIGHT_BROWSERS_PATH` = `C:\Users\Jean PERRIER\.local\share\ms-playwright`
si tu lances `npm run verifier`. Interdits : `git stash`, `checkout`,
`reset`, `commit`, `push`, `npm install` ou `npm ci`, toute modification
durable d'un fichier suivi par git ou de `node_modules`. Une cassure se fait
dans le worktree seulement si tu la rétablis aussitôt par l'édition inverse,
et `git diff --exit-code HEAD` doit sortir en 0 à la fin ; sinon, sur une
copie dans le dossier jetable.

Tu es un relecteur neuf. Le chantier corrige les 3 erreurs d'`astro check`
par deux annotations JSDoc, sans changer le site construit, et fait jouer
`astro check` par `npm run verifier` complet (pas `--rapide`), rouge sur une
erreur seulement. Tu juges ce diff contre la fiche.

## À lire (deux sources, pas plus)

1. `registre/0131-astro-check-dans-verifier.md`, en entier (le tranché fait
   la spec).
2. Le diff : `git diff 63976a7 7019756 -- astro.config.mjs ops src tests .claude`.

## À faire

1. Les deux annotations : justes, sans effet à l'exécution, et le type de
   `rehypeSchemas` vient-il d'une dépendance directe ? `npm run check` :
   0 erreur ? Le site construit est-il identique (refais la comparaison si
   tu en doutes : `npx astro build --outDir .dist-<nom>`, dossiers `.dist-*`
   ignorés par git, à supprimer après) ?
2. `ops/verifier.mjs` : `astro check` joué sans `--rapide` seulement, après
   les tests, pas au build rouge ; dernière ligne et code de sortie
   conformes ; rien d'autre de changé ; le hook (`ops/hooks/pre-commit`) et
   la CI (`deploy.yml`, `tests.yml`) l'héritent-ils comme le dit la fiche ?
   `@astrojs/check` est-il bien installé par `npm ci` en CI ?
3. Le test révisé : chaque nouveau cas rougit-il pour la bonne raison ; les
   anciens cas sont-ils intacts ?
4. Durée : `verifier` reste-t-il raisonnable (fiche : check 13 s, total
   78 s) ?
5. Casse deux ou trois fois hors du tableau « Cassures avant la revue »,
   rejoue une de ses lignes, et juge les « sans objet ».

## Rendu

**Première ligne** : `PASSE`, `PASSE SOUS RÉSERVE` (avec « code juste ») ou
`NE PASSE PAS`. Puis les problèmes (fichier, ligne, preuve par commande), les
cassures tentées et leur résultat (fichier, ligne, remplacement, test qui
rougit ou non), les remarques non bloquantes dites comme telles. Chaque
chiffre cité sort d'une commande, collée.
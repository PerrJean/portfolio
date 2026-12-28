# 0132 — Brief : revue (tour 1, complet)

Worktree : `C:\Users\Jean PERRIER\Portfolio\.claude\worktrees\chantier-0110-registre-4f4bc8`
(travaille là, et nulle part ailleurs ; fichiers jetables sous
`C:\Users\Jean PERRIER\AppData\Local\Temp\claude\s\822207622289\scratchpad\revue-0132`).
Windows : PowerShell 7 ou Git Bash (dans Git Bash, les chemins `/c/…` ne
marchent pas : passe par PowerShell), `node` 24, `npm` et `py` (Pillow) dans
le PATH ; `PLAYWRIGHT_BROWSERS_PATH` = `C:\Users\Jean PERRIER\.local\share\ms-playwright`
pour tout test navigateur. Interdits : `git stash`, `checkout`, `reset`,
`commit`, `push`, `npm install` ou `npm ci`, toute modification durable
d'un fichier suivi par git ou de `node_modules`. Une cassure se fait dans le
worktree seulement si tu la rétablis aussitôt par l'édition inverse, et
`git diff --exit-code HEAD` doit sortir en 0 à la fin ; sinon, sur une
copie dans le dossier jetable. Un site construit se fait par
`npx astro build --outDir .dist-<nom>` (dossiers `.dist-*` ignorés par git,
à supprimer après) ; un test se joue sur lui par `$env:DIST = '.dist-<nom>'`
puis `node --test <fichier>`. `.dist-poids` (site d'avant, captures PNG et
JPG) et `.dist-apres` (site allégé) existent déjà : ne les supprime pas.

Tu es un relecteur neuf. Le chantier pose un plafond de poids servi par
page du portfolio (350 000 octets, page entière, mesurée dans Chromium),
tenu par un test, allège les captures en WebP et met en commun le petit
serveur des tests navigateur. Tu juges ce diff contre la fiche.

## À lire (deux sources, pas plus)

1. `registre/0132-budget-poids-servi.md`, en entier (le tranché et la spec
   font foi ; « Hors spec » dit le seul écart).
2. Le diff : `git diff efd8793 91cf744 -- tests CONTRAT.md src` et
   `git diff --stat efd8793 91cf744 -- public`.

## À faire

1. Mise en commun (`dc45950`, à juger à part : `git diff -U0 dc45950^
   dc45950 -- tests`) : aucune assertion changée ; les quatre cas du
   serveur gardés (400, 403, dossier, 404) ; les deux tests passent.
2. Le test de poids : mesure-t-il bien la page entière (images différées
   comprises, `<details>` fermé exclu) ? gzip du texte, binaires bruts ?
   les conditions d'attente sont-elles des conditions, jamais des durées, et
   peuvent-elles rester bloquées sur une page réelle ? une page, une
   largeur ou une ressource peut-elle échapper au compte ? Le message
   d'échec suffit-il à corriger ? Le test tourne-t-il en `npm run verifier`
   complet et pas en `--rapide` (suffixe `-navigateur`, `ops/verifier.mjs`) ?
3. Images : PNG identiques au pixel aux originaux (`git show efd8793:<png>`
   vers le dossier jetable, comparaison Pillow), JPG de mêmes dimensions ;
   données synthétiques inchangées (C5) ; dans le contenu, seule
   l'extension change ; aucune référence restante à un `.png` ou `.jpg` de
   `/captures/` dans `src` (les briefs de `prompts/` et `redaction/` sont
   historiques, hors du chantier).
4. Chiffres de la fiche : rejoue le test sur `.dist-poids` (rouge,
   UserVoice 106 %) et sur `.dist-apres` (vert, aucune alerte).
5. Casse deux ou trois fois hors du tableau « Cassures avant la revue »,
   rejoue une de ses lignes, et juge le « sans objet » du contrôle de masse.

## Rendu

**Première ligne** : `PASSE`, `PASSE SOUS RÉSERVE` (avec « code juste ») ou
`NE PASSE PAS`. Puis les problèmes (fichier, ligne, preuve par commande), les
cassures tentées et leur résultat (fichier, ligne, remplacement, test qui
rougit ou non), les remarques non bloquantes dites comme telles. Chaque
chiffre cité sort d'une commande, collée.

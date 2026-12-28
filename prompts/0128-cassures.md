# 0128 — Brief : cassures et critères sur copie jetable (rôle tests)

Worktree : `C:\Users\Jean PERRIER\Portfolio\.claude\worktrees\chantier-0110-registre-4f4bc8`
(travaille là, et nulle part ailleurs ; les copies jetables vont sous
`C:\Users\Jean PERRIER\AppData\Local\Temp\claude\s\467199083747\scratchpad`).
Windows : PowerShell 7 ou Git Bash, `node` 24 dans le PATH, chemins du profil
entre guillemets. Le code est committé : `git diff --exit-code` sur les deux
fichiers de test dit s'il est intact.

## À lire (deux fichiers, pas plus)

1. `tests/titres-union.test.mjs` : `titresEnDouble`, `fichiersEnUnion`,
   `fautesGarde`, et leurs tests.
2. `tests/registre-statut.test.mjs` : `enTete`, `statutDe`, `coutDe`, les
   exceptions, et leurs tests.

Commande des tests : `node --test tests/titres-union.test.mjs tests/registre-statut.test.mjs`.

## 1. Cassures

Casse le code réel, **une cassure à la fois**, au plus une par famille et par
fonction (`titresEnDouble`, `enTete`, `coutDe`, les gardes), joue la
commande, puis rétablis par l'édition inverse : `git diff --exit-code -- tests/`
doit sortir en 0 après chacune. Familles :
1. bornes et égalités : `<` contre `<=`, bornes des expressions régulières,
   premier et dernier ;
2. absent, vide, mauvais type : texte vide, colonne absente, refus d'`enTete` ;
3. cas combinés : trois exemplaires d'un titre, parents homonymes, ordre des
   colonnes ;
4. branches : `~~~` contre ```` ``` ````, `blocOuvert`, `sans objet` ;
5. geste réel : dans un dépôt git jetable (`git init` sous le dossier
   temporaire), un `.gitattributes` `PASSATION.md merge=union`, deux branches
   qui ajoutent chacune une section différente à la fin, puis une troisième qui
   ajoute la même section que la première : fusionne, puis passe le fichier
   obtenu à `titresEnDouble`. La fonction n'est pas exportée : recopie-la
   telle quelle dans un petit script `node` du dossier temporaire. Dis si
   l'union a recopié la section et si le double est vu.

Une famille sans objet se dit, avec sa raison. Cassure non vue (aucun test ne
rougit) : ajoute le test qui rougit sur elle et passe sur le code intact, dans
le fichier de test concerné, à la suite des tests de la même règle. Un test
rouge sur le code intact : arrête-toi et dis-le (défaut du code).

## 2. Critères de la spec sur une copie jetable

`git worktree add --detach "<dossier temporaire>/c0128" HEAD`, puis, une
cassure de données à la fois, rétablie ensuite (`git checkout -- .` **dans la
copie seulement**) :
- la section `## 2026-11-09 22:10 — …` de `PASSATION.md` recopiée en fin de
  fichier → code 1, message avec la ligne de la copie ;
- `cout_reel` de `registre/0127-*.md` vidé → code 1, 0127 cité ;
- `cout_reel` de `registre/0003-*.md` passé de `—` à `120` → code 1, 0003,
  exception caduque ;
- ligne `PASSATION.md merge=union` retirée de `.gitattributes` → code 1,
  garde de l'union.
Puis `git worktree remove --force` de la copie.

## 3. Contrôle de masse

Rejoue les deux tests « masse » et donne leurs cas (500 chacun, graine 128).

## Rendu

Le tableau « famille | fonction | cassure (fichier, ligne, remplacement) |
test qui rougit », les familles sans objet, les tests ajoutés (nom), la sortie
des quatre critères (code et message), le résultat du geste réel, puis la
sortie finale de la commande des tests et `git diff --stat`.

## Interdits

- Ne change le code que le temps d'une cassure ; à la fin,
  `git diff -- tests/` ne montre que des tests ajoutés.
- Ne touche à aucun autre fichier du worktree : ni la fiche, ni
  `tests/outils.mjs`, ni `ops/`, ni `.github/`, ni `package.json`.
- Ni `git commit`, ni `git stash`, `reset` ; `checkout` seulement dans la
  copie jetable.

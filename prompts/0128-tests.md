# 0128 — Brief : écrire les tests des deux contrôles (rôle tests)

Worktree : `C:\Users\Jean PERRIER\Portfolio\.claude\worktrees\chantier-0110-registre-4f4bc8`
(travaille là, et nulle part ailleurs). Windows : PowerShell 7 ou Git Bash,
`node` 24 dans le PATH, chemins du profil entre guillemets. Sorties
temporaires : `C:\Users\Jean PERRIER\AppData\Local\Temp\claude\s\467199083747\scratchpad`.

## À lire (deux fichiers, pas plus)

1. `registre/0128-controles-union-et-cout.md` : la section `## Spec` fait foi
   (et le « Tranché »).
2. `tests/registre-statut.test.mjs` : le test existant, son style.

## À faire

Les tests d'abord : le code des fonctions sera écrit ensuite par un autre
agent. Tu écris donc les fonctions de la spec **en souches** : signature
exacte, corps minimal qui rend une valeur vide du bon type, précédé d'une
ligne `// CODE 0128 : à écrire (rôle code)`. Les fonctions :
`titresEnDouble`, `fichiersEnUnion` (dans `tests/titres-union.test.mjs`,
neuf) ; `enTete`, `coutDe` (dans `tests/registre-statut.test.mjs`). Pour
`enTete`, la souche peut garder la lecture actuelle de `statutDe` (premier
tableau), sans le saut des blocs de code ; `statutDe` passe par elle.
`fichiersEnUnion` peut être écrite en entier : c'est une lecture, pas une
règle (`execFileSync('git', …, { cwd: RACINE })`, comme
`tests/plafond-lignes.test.mjs`).

Puis les tests, `node:test`, aucune dépendance, sans le site construit :
- un test par cas de la spec (points 2, 3, 5, 6), sur des textes inventés,
  chacun nommé en français par sa règle ;
- un test par garde (points 3 et 6), qui échoue quand la garde manque ;
- le contrôle de masse du point 7 (`mulberry32`, graine 128, 500 cas par
  contrôle), avec, pour les titres, un document tiré, puis une section tirée
  recopiée juste après elle-même ;
- les contrôles sur le dépôt : titres des fichiers en union ; coût des
  chantiers clos avec les 28 exceptions nommées (Map numéro → source) et
  leur garde « exception caduque ».

Style des autres tests : commentaire d'en-tête court (règle, source
registre/0128, pourquoi), noms et messages en français, liste des fautes puis
un seul `assert` pour les contrôles du dépôt. Chaque fichier sous 500 lignes ;
ajout total visé : 320 lignes au plus.

## Preuves à rendre

1. `node --test tests/titres-union.test.mjs tests/registre-statut.test.mjs` :
   la sortie. Les tests des règles et du contrôle de masse doivent **échouer
   sur les souches**, chacun par le comportement absent (une assertion), jamais
   par un import, un nom ou un fichier manquant ; les contrôles du dépôt et les
   tests qui ne dépendent pas des souches passent. Donne le compte : tests,
   verts, rouges, et pour chaque rouge sa raison en une ligne.
2. `wc -l` des deux fichiers.

## Interdits

- Ne touche à aucun autre fichier : ni la fiche, ni `blocs.json`, ni
  `ops/`, ni `.github/`, ni `package.json`, ni `package-lock.json`, ni les
  autres tests.
- N'écris pas le code des fonctions (hors `fichiersEnUnion`) ; pas de version
  complète pour valider tes tests, seule la version naïve du contrôle de masse
  est permise, dans le test.
- Ni `git commit`, ni `git stash`, `checkout`, `reset`.

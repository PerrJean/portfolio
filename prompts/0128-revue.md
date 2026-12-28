# 0128 — Brief : revue (tour 1, complet)

Worktree : `C:\Users\Jean PERRIER\Portfolio\.claude\worktrees\chantier-0110-registre-4f4bc8`
(travaille là, et nulle part ailleurs ; copies jetables sous
`C:\Users\Jean PERRIER\AppData\Local\Temp\claude\s\467199083747\scratchpad`).
Windows : PowerShell 7 ou Git Bash, `node` 24 dans le PATH.

Tu n'as vu ni les tests ni le code s'écrire. Tu juges le diff contre la spec.

## À lire (deux sources, pas plus)

1. `registre/0128-controles-union-et-cout.md` : `## Tranché`, `## Spec` (fait
   foi), `## Tests et code`, `## Cassures et contrôle de masse` (le tableau
   des cassures déjà jouées).
2. Le diff : `git diff 0a926f6 HEAD -- tests/` (trois fichiers :
   `tests/titres-union.test.mjs` neuf, `tests/registre-statut.test.mjs`,
   `tests/outils.mjs`).

## À faire

1. Chaque point et chaque critère de la spec : tenu ou non, avec la ligne du
   code ou du test qui le montre.
2. Grille :
   - tests : chaque cas de la spec a son test ; un test existant révisé ne
     l'est que pour ce qui change (`statutDe` passe par `enTete` ; ses
     messages et son verdict sur le dépôt restent) ; la liste des 28
     exceptions est exactement celle du tranché ;
   - vert sur le poste seul : rien ne dépend du shell, de la locale, de
     `core.autocrlf`, de l'ordre de `readdirSync`, du chemin du dépôt (espace
     dans `C:\Users\Jean PERRIER`) ; `git` lancé avec `cwd: RACINE` ;
   - sécurité : `execFileSync` sans shell, aucune entrée tirée d'un fichier
     passée en argument de commande ;
   - règles de code : fonction au plus 80 lignes, fichier sous 500 ;
   - mise en commun : `mulberry32` dans `tests/outils.mjs`, plus aucune
     copie (`git grep -n "function mulberry32"`).
3. Casse le code de deux ou trois façons **hors du tableau des cassures**,
   une à la fois, joue
   `node --test tests/titres-union.test.mjs tests/registre-statut.test.mjs`,
   puis rétablis par l'édition inverse (`git diff --exit-code -- tests/` en
   0). Rejoue aussi une ligne du tableau, à ton choix. Juge les trois
   « mutants équivalents » du tableau : le sont-ils vraiment ?
4. Les familles sans objet : il n'y en a aucune ; dis si l'une aurait dû
   l'être, ou manque.

## Rendu

**Première ligne** : `PASSE`, `PASSE SOUS RÉSERVE` (tu écris alors « code
juste » : il ne manque que des tests ou un point de grille sans effet sur le
code) ou `NE PASSE PAS` (défaut de code, écart à la spec, problème de
sécurité, ou doute qui nomme une entrée concrète).

Puis la liste des problèmes, chacun avec fichier, ligne, entrée qui le
montre ; chaque cassure non vue avec fichier, ligne et remplacement ; les
remarques non bloquantes, dites comme telles.

## Interdits

- Ne modifie aucun fichier (les cassures se rétablissent) ; ni `git commit`,
  ni `git stash`, `checkout`, `reset` dans le worktree.

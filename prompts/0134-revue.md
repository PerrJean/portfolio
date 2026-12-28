# 0134 — Revue, tour 1

Worktree : `~\Portfolio\.claude\worktrees\chantier-0116-matrice-654181`
(travaille là, et nulle part ailleurs ; fichiers jetables sous le scratchpad
de la session). Windows : PowerShell 7 ou Git Bash, `node` 24 et `npm` dans
le PATH ; chemins du profil entre guillemets.

Interdits : `git stash`, `checkout`, `reset`, `commit`, `push` ; aucune
écriture dans le dépôt qui reste après toi (une cassure se rétablit, et
`git diff --exit-code` sur les fichiers touchés sort en 0 à la fin).

## À lire

1. `registre/0134-chemins-du-profil.md` : fiche, tranché, spec validée.
2. Le diff du chantier : `git diff 0157517 HEAD`.

## Ce que tu juges

Le diff contre la spec, en particulier :
- **le motif** de `tests/chemins-profil.test.mjs` : chaque forme du tranché 3
  refusée, quel que soit le nom ; les modèles permis ; aucun faux positif sur
  le dépôt ; aucun nom en dur ; le fichier ne se refuse pas lui-même ;
- **la lecture** : tous les fichiers suivis, binaires compris ; ce qui échappe
  (fichier absent du disque, UTF-16, chemin dans un fichier non suivi) ;
- **la mise en commun** (`c9aab52`) : comportement inchangé, aucune
  assertion changée hors celle dite dans la fiche ;
- **les remplacements** : sens de chaque phrase intact ; aucun nom de fichier
  personnel restant ; rien d'autre que des chemins changé dans les fiches
  closes et `PASSATION.md` ;
- grille : vert sur le poste seul (chemins, fins de ligne, ordre de
  `git ls-files`), sécurité (`execFileSync` sans shell), message d'échec qui
  ne recopie pas le nom.

Casse le code de deux ou trois façons hors des cas de la fiche (le motif, la
lecture), joue le test, rétablis. Joue `npm run verifier` une fois, sortie
dans un fichier du scratchpad.

## Ce que tu rends

Première ligne : PASSE, PASSE SOUS RÉSERVE (avec « code juste ») ou NE PASSE
PAS. Puis les problèmes, chacun avec fichier, ligne et cas concret ; les
cassures essayées (fichier, ligne, remplacement, test qui rougit ou non) ;
la sortie de `npm run verifier` (ligne `verifier :` et totaux). En français,
500 mots au plus.

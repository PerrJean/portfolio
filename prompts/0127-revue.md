# Brief — relire le chantier 0127 (`blocs.json`), un tour

Lis la section **Spec** de `registre/0127-blocs-json-architecte.md` (avec
son « Tranché » juste au-dessus), puis le diff du chantier :
`git diff e2d9c8a -- blocs.json JOURNAL_METHODE.md`. Rien d'autre à lire ;
pas de cassure à tenter (chantier de texte seul).

Tu travailles dans le worktree que te donne la session, en lecture seule :
tu n'écris, ne committes et ne modifies aucun fichier ; ni `git stash`, ni
`checkout`, ni `reset`.

## Ce que tu juges

1. `blocs.json` suit la spec point par point : blocs, ordre, chemins,
   budgets, `entree`, `compression`, `plafond_lignes`, `doublons`,
   `depend_de`, tête.
2. Chaque critère d'acceptation vérifiable dans le worktree tient : lance la
   carte (`python "C:\Users\Jean PERRIER\.claude\skills\architecte\outils\carte.py" --racine .`)
   et colle les lignes qui le prouvent. Le critère du signal de démarrage se
   juge après la fusion : dis seulement si le journal le permet.
3. La section ajoutée à `JOURNAL_METHODE.md` suit le format décrit en tête
   de ce fichier (bloc de vague, sept puces, champs séparés par `|`) et le
   point 6 de la spec ; aucun nom interne, aucune donnée de personne, aucun
   chiffre interne en absolu (dépôt public).

## Ce que tu rends

Première ligne : `PASSE` ou `NE PASSE PAS`. Puis la liste des problèmes,
chacun avec sa preuve (fichier et ligne, ou commande et sortie) et la
correction proposée ; « aucun problème » si rien.

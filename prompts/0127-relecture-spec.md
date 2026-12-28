# Brief — relire la spec de `blocs.json` (registre/0127)

Lis `registre/0127-blocs-json-architecte.md` (la fiche : origine, constat,
tranché de Jean, **Spec** et critères), puis l'en-tête (la docstring) de
`C:\Users\Jean PERRIER\.claude\skills\architecte\outils\carte.py` : le format
de `blocs.json`. Rien d'autre à lire ; tu peux lancer des commandes.

Tu travailles dans le worktree que te donne la session, en lecture seule :
tu n'écris, ne committes et ne modifies aucun fichier ; ni `git stash`, ni
`checkout`, ni `reset`. Des fichiers temporaires, au besoin, dans le dossier
que te donne la session.

## Ce que tu cherches

La spec dit quels blocs, chemins, budgets et champs aura `blocs.json`. Relève,
chacun avec sa preuve (commande et sortie) :

1. un fichier suivi (`git ls-files`) qu'aucun motif ne couvre, ou que l'ordre
   des blocs range ailleurs que prévu ;
2. un champ mal formé face à l'en-tête de `carte.py` (`entree`,
   `racine_servie`, `plafond_lignes` null, `depend_de`, `doublons`) ;
3. un budget qui ne suit pas le tranché (1,5 fois la mesure, arrondi), ou
   une mesure fausse ;
4. un écart entre la spec et le tranché de Jean, ou avec le plafond du test
   de registre/0108 (800 lignes, deux exceptions) ;
5. un critère d'acceptation invérifiable ou manquant.

## Ce que tu rends

Une liste numérotée de points, chacun avec sa preuve et la correction
proposée ; « aucun point » si rien. Pas de réécriture de la spec.

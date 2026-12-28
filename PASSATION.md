# Passation

Une section par session (skill globale `passation`). L'état de chaque point
fait foi dans `registre/` ; ici, seulement ce qu'une autre session doit
savoir pour reprendre.

## 2026-12-28 10:43 — Skills de relecture mises à l'abri (0123)

- **Fait** : `213291c` (0123), sur `main` et poussé (`git log '@{u}..HEAD'`
  vide) : `relecture-non-initie` dans `.claude/skills/`, copie globale
  retirée ; `CLAUDE.md` dit où vit chaque skill. Dans `claude-config`,
  poussés : `fc841d1` (`sauvegarder.ps1` recopie les skills propres au
  poste, hors jonctions ; `ligne-editoriale` sauvegardée) et `a57df3a`
  (première sauvegarde du poste `JEAN-PERRIER`, distinct de
  `PC-fixe-Jean`) (`git -C "C:\Users\Jean PERRIER\claude-config" log -2`).
- **Reste, au registre** : 0123 `clos 2026-12-28`. Les alertes Dependabot
  (8, signalées par GitHub au push) sont menées par une session à part,
  dans son worktree : elle ouvre sa propre fiche.
- **Reste, non inscrit** :
  1. `claude-config` : le `settings.json` de la racine (ancien poste) est
     modifié, pas par cette session ; à Jean (`git -C
     "C:\Users\Jean PERRIER\claude-config" status --short`).
  2. Le `CLAUDE.md` global de `PC-fixe-Jean` porte des règles que ce poste
     n'a pas (G-15, G-17, sessions à part par défaut) : à aligner si Jean
     le veut.
  3. Dans les sessions de l'app, Git Bash ne voit pas `/c/` : le
     fournisseur `git-credential-compte` ne trouve pas `gh.exe` et le push
     échoue. Contournement : pousser depuis PowerShell avec
     `$env:GH_TOKEN = gh auth token --user PerrJean`, pour ce seul appel.
- **Décisions de Jean (2026-12-28)** : « Partage proposé » (registre/0123) ;
  « Oui, committe » la sauvegarde du poste `JEAN-PERRIER` (`a57df3a`).
- **Prochaine commande** : `/chantier 0004` (l'acte III, par questionnaire).
- **Ne pas committer** : rien ne traîne dans l'arbre (`git status
  --porcelain`).

## 2026-11-09 22:10 — File d'outillage v4 (discussion maître)

- **Fait** : huit points clos, chacun mené par une session dans son worktree,
  fusionné dans `main` et poussé : 0114 (`2614889`), 0119 (`3ab6b78`), 0108
  (`aa7ca7d`), 0112 et 0109 (`7a820d2`), 0107 (`280de19`), 0120 (`6d09db1`),
  0110 (`c0c2e44`), 0111 (`22a5d15`) (`git log --oneline origin/main`). En
  session maître : ouverture de 0119 et 0120, 0109 lié à 0112 (`6450366`,
  `87855a8`) ; vitesse rapide du hook élargie aux branches
  `claude/chantier-*` (`e4cf22f`, 0106). Après la passation : les trois
  choix hors spec de 0107 tranchés, avec l'essai de `GIT_INDEX_FILE`
  (registre/0107, Tranché) ; `tests/outils.mjs` conseille `npm run verifier`
  (`git log -1 -- tests/outils.mjs`) ; 0082 rattaché à l'étape
  `publication` ; `node` visible de tout terminal, fnm sorti d'AppData
  (registre/0121 : `FNM_DIR`, PATH utilisateur, `dev.cmd`, secours du hook).
- **Reste, au registre** : 0004 `ouvert` ; 0005, 0006, 0007 `gelé` ; tous du
  temps 2, à ouvrir par questionnaire.
- **Reste, non inscrit** :
  1. **`claude-config`** : `sauvegarder.ps1` a recopié le `CLAUDE.md` global
     (ligne « Installés » : node par fnm hors d'AppData, registre/0121) ;
     le script ne committe rien, l'écart attend Jean (`git -C
     "C:\Users\Jean PERRIER\claude-config" status --short`).
  2. **Proposition pour la skill `passation` du dépôt vibe-coding** (Jean la
     traitera là-bas) : la passation d'un chantier interrompu reste sur sa
     branche, avec le code qu'elle décrit ; la fiche du registre sur `main`
     passe au statut « interrompu » et indique la branche et le chemin de la
     passation, par un commit de documentation seul, autorisé sur `main`.
- **Décisions de Jean (2026-11-09)** : « lance 0114 » (registre/0114,
  Tranché) ; 0109 et 0112 menés ensemble (registre/0109 et 0112, Tranché) ;
  0119 et 0120 inscrits sur sa demande ; « Oui, élargis » la vitesse rapide
  (registre/0106, Tranché) ; continuer, estimation par sous-agent, coût réel
  session + sous-agents, linter non rouvert (registre/0111, Tranché, et
  `registre/0000`) ; statuts des fiches ambiguës (registre/0110) ; les trois
  choix de 0107 (registre/0107, Tranché) ; on n'étend pas la liste des
  étapes de `registre/0000` pour un seul projet (registre/0082).
- **Prochaine commande** : `/chantier 0004` (l'acte III, par questionnaire).
- **Ne pas committer** : rien ne traîne dans l'arbre (`git status
  --porcelain`).

# Journal de méthode : Portfolio

Modèle vibe-coding 4.8

Le récit de la méthode, vague après vague : ce qui a été fait, les retours, les erreurs et leur correction. Une section par vague sous « Vagues », la plus récente en bas, titrée `### <AAAA-MM-JJ> — <sujet de la vague>`. Un défaut de méthode ne se corrige pas dans le projet : il s'écrit ici en constat. Le dépôt du modèle lit ce journal : un retour écrit seulement dans un message ne lui parvient pas. Le détail de chaque décision reste au registre (`registre/`).

Le tampon « Modèle vibe-coding X.Y » dit la version du modèle qu'a le projet : à chaque migration vers une version publiée, passe-le à cette version.

Chaque section finit par son bloc de vague, titré `#### Bloc de vague` : sept puces toujours présentes, dans cet ordre, « aucun » quand l'une est vide.

1. `Constats :`, puis une sous-puce par constat, six champs séparés par `|` : le niveau, écrit sans backticks : majeur quand il bloque (envoi ou fusion refusés, verrou, règles contradictoires, session arrêtée faute de règle), mineur sinon ; la famille ; le fait et sa mesure, avec la commande ; la cause supposée ; le correctif proposé et où il irait ; ce que le projet a fait en attendant.
2. `Fiches closes :` chacune avec son coût estimé, son coût réel et l'écart.
3. `Vérification :` la durée de chaque niveau, avec sa commande, et celle de la CI, avec son numéro.
4. `Allers-retours avec l'auteur :` par sujet, le nombre de retours sur un même point.
5. `Signaux atteints :` même commande relancée une troisième fois, coût réel au-delà du double de l'estimé, plafond atteint sans avertissement, question dont la réponse était dans un fichier du projet.
6. `Mesures pour le modèle :`, puis une sous-puce par mesure qu'une version du modèle attend du projet, quatre champs séparés par `|` : la version et le correctif mesuré, l'identifiant de l'action en tête quand la mesure en vient (`M48-1, refacto au fil des chantiers`) ; la mesure, avec la commande ; l'effet attendu ; atteint ou non.
7. `Migrations appliquées :`, puis une sous-puce par action de migration notée, trois champs séparés par `|` : l'identifiant de l'action (`M48-1`) ; `appliquée`, `adaptée` ou `écartée` ; ce qui a été fait, avec le commit, ou la raison de l'écart.

## Vagues

### 2026-12-28 — Migration vers 4.8

Migration du modèle 4.2 vers 4.8, puis évaluation de la section « à paraître » (registre/0126). Le Portfolio n'a jamais copié le modèle : chaque action se compare à son équivalent (`npm run verifier`, `ops/hooks/`, `tests.yml` et `deploy.yml`). `CLAUDE.md` passe sous 400 mots, ses règles par fichier dans `.claude/rules/`. `M42-1` et `M49-1` sont reportées à registre/0127 (ouvert) ; `M60-1`, de la section à paraître, reste non notée jusqu'à la clôture de 0127 : le signal du démarrage la rappelle, et avec elle 0127.

#### Bloc de vague

- Constats :
  - mineur | migration | sur 20 actions notées, 11 écartées (dont 2 reportées à registre/0127), 5 adaptées, 4 appliquées, dont `M54-1` et `M72-1` sans rien à retirer ; la plupart visent des fichiers que le projet n'a pas (`./verifier`, `.githooks/`, `SESSIONS_PARALLELES.md`) | le projet suit la doctrine sans avoir copié le modèle : outillage propre en Node | dans le guide, dire par action ce qui vaut pour un projet qui n'a pas copié `./verifier` | classement à la main, une ligne par action, dans registre/0126
- Fiches closes : 0126, estimé 450, réel 814, écart ×1,81 (registre/0126, « Cause de l'écart »)
- Vérification : `npm run verifier` complet, 331 tests verts, 76 s ; CI : `deploy.yml` après l'envoi de `main`, à relever par la vague suivante
- Allers-retours avec l'auteur :
  - question de la CI par branche (`M71-1`) : 1 retour, « pas compris la question et les enjeux coût risque utilité », reposée avec coût, risque et utilité de chaque option
- Signaux atteints : aucun
- Mesures pour le modèle :
  - à paraître après 4.8, `M73-1`, règles chargées à la demande | `CLAUDE.md` de 768 à 399 mots (`wc -w CLAUDE.md`, avant : `git show 396e212:CLAUDE.md \| wc -w`) ; quatre fichiers de règles, 388 mots (`cat .claude/rules/{code,tests,redaction,chantier}.md \| wc -w`) ; relecture par un agent neuf : 1 règle perdue (plafond de `CONTRAT.md`, rétablie), 1 affaiblie (« règle vérifiable : test, de processus : hook », répétée dans `chantier.md`), 5 pertes mineures acceptées (registre/0126) | sous 400 mots sans règle perdue | atteint après correction ; lecture des règles avant le premier fichier de code : à mesurer sur les cinq chantiers de code suivants
- Migrations appliquées :
  - `M42-1` | écartée | reportée, pas abandonnée : `blocs.json` par la skill architecte dans registre/0127, avant le prochain chantier de code (choix de Jean, 2026-12-28)
  - `M49-1` | écartée | reportée, pas abandonnée, avec `M42-1` à registre/0127 : pas de `blocs.json` à ce jour
  - `M45-1` | écartée | vérifieur propre (`ops/verifier.mjs`), sans budget ni journal de durées
  - `M46-1` | adaptée | aucune ligne à remplacer : « Utilitaire, script ou skill : chercher-l-existant » ajoutée au socle de `CLAUDE.md` (3b6ec39)
  - `M46-2` | appliquée | ce journal créé avec la sixième puce
  - `M48-1` | écartée | pas de backlog
  - `M51-1` | appliquée | ce journal créé avec la septième puce et la phrase du tampon
  - `M62-1` | écartée | coût réel par `get_usage` et sous-agents (registre/0111), choix de Jean le 2026-12-28 : pas de script de relevé
  - `M68-1` | écartée | `tests.yml` et `deploy.yml` fixent `node-version: 24`
  - `M68-2` | écartée | `node --test` lance tous les tests à chaque passage
  - `M68-3` | écartée | pas de `SUJETS.md`
  - `M61-1` | écartée | retirée, jamais appliquée
  - `M54-1` | appliquée | aucune règle de revue de code à retirer dans `CLAUDE.md` ni `.claude/rules/`
  - `M71-1` | écartée | pas de CI sur l'envoi d'une branche, le poste juge chaque tour ; choix de Jean le 2026-12-28
  - `M71-2` | adaptée | le `pre-merge-commit` juge tout arbre fusionné sur le poste ; écart : il juge le disque, pas l'index
  - `M58-1` | adaptée | ligne `Méthode :` et estimation par rôle dans `registre/0000`, `Méthode :` ajoutée aux cinq dernières fiches closes `skill complète` et `texte seul` (aucune fiche `session seule` récente n'en a reçu), sans script
  - `M77-1` | écartée | écart voulu : sans CI de branche, le `pre-merge-commit` juge chaque fusion sur le poste
  - `M72-1` | appliquée | aucun plafond relevé sans avis ; l'exception DentalSoft est un arbitrage de Jean (registre/0108)
  - `M73-1` | adaptée | `CLAUDE.md` de 768 à 399 mots ; quatre fichiers de règles (code, tests, rédaction, chantier) au lieu de deux (3b6ec39, puis corrections de revue)
  - `M79-1` | adaptée | tableau `Tour \| Verdict` dans la convention et dans les cinq fiches closes `skill complète` ; aucun pour `texte seul`, dont les relectures n'ont pas de verdict PASSE

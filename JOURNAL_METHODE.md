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

### 2026-12-28 — Carte des blocs (registre/0127)

`blocs.json` écrit par la skill architecte (« Les conventions du projet »), avant le prochain chantier de code : onze blocs, six budgétés à 1,5 fois leur mesure, plafond de 800 lignes par fichier comme le test de registre/0108. `M42-1`, `M49-1` et `M60-1`, reportées par registre/0126, sont notées ici ; leur classement de la section précédente est remplacé.

#### Bloc de vague

- Constats :
  - mineur | migration | `"racine_servie": "dist"` refusé par la carte : `carte.py : erreur : racine_servie : aucun fichier lu sous ce dossier : dist` ; `dist/` est ignoré par git (registre/0109) et les 21 pages sont des `.astro`, que la carte n'analyse pas | `M60-1` et `M49-1` supposent un dossier servi suivi par git et des écrans en HTML ; dans un dépôt, `carte.py` ne lit que `git ls-files` | dans le guide, dire quoi déclarer quand le dossier servi est un produit du build (par exemple la carte lancée sur une copie du build, hors de git) ; dans la skill architecte, « Marche mal quand » : pages `.astro` | `"racine_servie": "public"`, entrée de la seule démo DentalSoft ; poids des 22 écrans mesuré une fois sur une copie de `dist/` (registre/0127)
  - mineur | environnement | premier `npm run verifier` du worktree rouge : 9 tests navigateur annulés, `chromium_headless_shell-1248` introuvable ; playwright 1.64.1 installé, 1.65.1 au verrou | `node_modules` du worktree installé avant la montée de playwright (`7e4811f`) | rien au modèle : la skill chantier, étape 1 bis, installe déjà les dépendances à l'entrée | `npm ci`, puis 331 tests verts
- Fiches closes : 0127, estimé 350, réel 514 (session 227, spec 112, revue 175 en deux tours), écart ×1,47 (registre/0127, « Clôture »)
- Vérification : `npm run verifier` complet, 331 tests verts : 107 s (build 18 s, tests 89 s) sur `e2d9c8a`, état de référence ; 171 s (build 20 s, tests 151 s) sur `24dd974` ; CI : aucune sur l'envoi d'une branche (`M71-1` écartée) ; `deploy.yml` sur `e2d9c8a` (fusion de 0126), run 52287481911, succès, 99 s ; celui de la fusion de 0127 à relever par la vague suivante
- Allers-retours avec l'auteur : aucun
- Signaux atteints : aucun
- Mesures pour le modèle :
  - 4.8, `M49-1`, entrée par écran | poids servi de la démo DentalSoft : 57 509 octets gzip, 1 fichier (`carte.py --racine .`) ; pages Astro : de 10 515 à 608 505 octets gzip sur une copie de `dist/` (registre/0127) ; aucun contrôle de poids au projet (`grep -ln "poids\|octets" tests/*.mjs`) | écart face au contrôle de poids du projet | non mesurable : pas de contrôle de poids
  - à paraître après 4.8, `M60-1`, racine servie | `"racine_servie": "dist"` : code 2 ; `"public"` : code 0, les liens de la démo restent sans cible suivie (polices en `url()` de CSS) | poids servi par la carte proche du contrôle du projet | non mesurable : pas de contrôle de poids, `dist/` hors de git
- Migrations appliquées :
  - `M42-1` | appliquée | `blocs.json` écrit par la skill architecte (730cf8d, registre/0127)
  - `M49-1` | adaptée | entrée pour la seule démo DentalSoft, seul écran HTML suivi ; les pages `.astro` n'ont pas d'entrée, la carte ne les lit pas (730cf8d)
  - `M60-1` | adaptée | `"racine_servie": "public"`, le dossier qu'Astro sert en « / » ; `"dist"` refusé par la carte, `dist/` étant hors de git (730cf8d)

### 2026-12-28 — Contrôles de l'union et du coût (registre/0128)

Deux contrôles du vérifieur du modèle 4.4, laissés par la migration (registre/0126, Q6) et menés en tests `node --test` : aucun titre en double sous un même parent dans `PASSATION.md` et `JOURNAL_METHODE.md` (`tests/titres-union.test.mjs`), un `cout_reel` en nombre pour chaque chantier clos (`tests/registre-statut.test.mjs`), avec 28 exceptions nommées par Jean pour les fiches d'avant registre/0111.

#### Bloc de vague

- Constats :
  - mineur | union | essai dans un dépôt git jetable (`PASSATION.md merge=union`) : une même section ajoutée en fin de fichier par deux branches n'est pas recopiée (git voit un ajout identique, `doubles: []`) ; elle l'est quand elle est ajoutée à deux endroits différents (`lignes: [6, 12]`), et deux corps différents sous un même titre se mêlent sans titre recopié | le commentaire de `modele/.gitattributes` (« ce que l'union recopie deux fois ») laisse croire que tout ajout commun est recopié | dans le guide et `modele/.gitattributes`, dire le cas qui recopie (même section à deux endroits) et celui que le contrôle ne voit pas (corps mêlés) | test écrit tel quel ; le cas réel est joué dans registre/0128, famille 5 des cassures
  - mineur | méthode | le `pre-commit` joue les tests du disque : aucun commit possible des tests aux souches rouges, ni point d'étape avant l'agent du code, ni commit de refacto à part avant le code | la skill `chantier` (étapes 5 et 6, garde-fous) suppose une branche où un commit rouge passe | dans la skill `chantier`, dire que tests et code se committent ensemble quand le hook du projet joue les tests | tests, mise en commun et code committés ensemble (`c826ea2`)
  - mineur | migration | `modele/verifier` refuse un `cout_reel` vide seulement : `—` ou `non mesurable` passent, alors que la convention demande un nombre seul | contrôle écrit sur le vide | dans `modele/verifier`, exiger un nombre (espace de milliers admise) et nommer les exceptions | nombre exigé, 28 exceptions nommées, chacune gardée « caduque » si sa fiche change
- Fiches closes : 0128, estimé 550, réel 1014 (session 271, spec 114, tests 220 en deux agents, code 87, revue 323 en trois tours), écart ×1,84
- Vérification : `npm run verifier` complet : 129 s (build 12 s, tests 117 s) sur `0a926f6`, état de référence, 331 tests ; 179 s sur `8d59093`, 371 tests ; 138 s sur `dd1a47a`, 374 tests ; 138 s sur `1104e0e`, 376 tests ; hook en vitesse rapide : 45 s sur `c826ea2`, 358 tests ; CI : aucune sur l'envoi d'une branche (`M71-1` écartée) ; `deploy.yml` sur `0a926f6` (fusion de 0127), run 52306167431, succès, 94 s ; celui de la fusion de 0128 à relever par la vague suivante
- Allers-retours avec l'auteur : aucun (un questionnaire de quatre questions et la validation de la spec, chacun répondu en une fois)
- Signaux atteints : aucun (réel ×1,84 de l'estimé, sous le double)
- Mesures pour le modèle :
  - 4.4, contrôles nouveaux du vérifieur (titres en double d'un fichier en union, `cout_reel` d'un chantier clos) | 0 titre en double dans les deux fichiers en union (`node --test tests/titres-union.test.mjs`) ; 30 chantiers clos sans nombre seul recensés, 28 en exception nommée, 2 à espace de milliers admis (registre/0128) ; 12 cassures jouées, toutes vues | une recopie par l'union rougit le vérifieur | atteint : section recopiée sur une copie jetable, code 1 et la ligne de la copie citée
- Migrations appliquées : aucune (l'action « `verifier`, contrôles nouveaux » de registre/0126 n'a pas d'identifiant M)

### 2026-12-28 — Montées majeures (registre/0129)

Les quatre majeures que Dependabot proposait et que registre/0124 avait mises à part : `actions/checkout`, `actions/setup-node` et `actions/setup-python` passent en v7 dans `tests.yml` et `deploy.yml`, une à la fois ; typescript reste en 6, `@astrojs/check` n'acceptant pas 7, et Dependabot en ignore les majeures (tranché par Jean).

#### Bloc de vague

- Constats :
  - mineur | méthode | la ligne `Méthode :` n'a pas de valeur pour une session qui fait le travail seule et fait relire le diff par un agent neuf : `session seule` dit « aucun sous-agent », `skill complète` demande tests et code par sous-agents, `texte seul` exclut la configuration exécutée (`registre/0000`, « Les six champs ») | les trois valeurs suivent les voies de la skill `chantier`, pas le cas d'un diff de configuration sans logique à tester | dans la convention du modèle, une valeur pour « session + relecture », ou dire que `session seule` l'admet | `Méthode : session seule`, avec la relecture notée entre parenthèses (registre/0129)
  - mineur | dépendances | la CI des quatre PR Dependabot était rouge (`gh pr list … statusCheckRollup` : `FAILURE` × 4) ; pour #16, dernier run le 2026-11-10, `npm ci` tombe sur `peer typescript@"^5.0.0 \|\| ^6.0.0" from @astrojs/check@0.9.12` (run 42764027929) | une majeure laissée ouverte n'est relue qu'au chantier qui la traite | rien au modèle : le signal du démarrage les compte déjà (registre/0125) | règle `ignore` des majeures de typescript dans `.github/dependabot.yml`, à lever quand `@astrojs/check` accepte 7
- Fiches closes : 0129, estimé 300, réel 285 (session 184, revue 101 en un tour), écart ×0,95
- Vérification : `npm run verifier` complet, 376 tests verts : 66 s sur `6950cf4`, état de référence ; 73 s, 66 s, 66 s et 81 s après chacune des quatre montées (`9e0a867`, `c2c6f01`, `c962d81`, `c377016`) ; hook en vitesse rapide : 13 à 18 s, 367 tests ; CI : aucune sur l'envoi d'une branche (`M71-1` écartée) ; `deploy.yml` sur `6950cf4` (fusion de 0128), run 52317519291, succès, 114 s ; celui de la fusion de 0129 à relever par la vague suivante
- Allers-retours avec l'auteur : aucun (un questionnaire de quatre questions, répondu en une fois)
- Signaux atteints : aucun
- Mesures pour le modèle : aucune
- Migrations appliquées : aucune

### 2026-12-28 — PR Dependabot de la police, de playwright et de Sätteri (registre/0130)

Les trois PR que Dependabot a ouvertes au push de registre/0129 : playwright 1.66.1 (#26) et `@astrojs/markdown-satteri` 0.5.1 (#27) montés, une montée à la fois ; la police `@fontsource/atkinson-hyperlegible-next` reste en 5 (#25, tranché par Jean), Dependabot en ignore les majeures.

#### Bloc de vague

- Constats :
  - mineur | environnement | `npx playwright install chromium` (1.66.1, `PLAYWRIGHT_BROWSERS_PATH` sous `.local`) a supprimé de lui-même `chromium-1255` et `chromium_headless_shell-1255`, alors que la consigne demandait de les garder : `.links` de `.local` ne nommait que ce worktree, le dossier principal ayant inscrit son lien dans `AppData\Local\ms-playwright\.links` (`Get-Content` des deux `.links`, registre/0130) | `npm ci` n'inscrit aucun lien (playwright n'a pas de script d'installation) ; seul `npx playwright install` l'inscrit, dans le dossier que désigne la variable au moment de l'appel | dans le `CLAUDE.md` global (Environnement, ligne playwright), dire qu'après `npm ci` d'un dossier qui garde ses navigateurs il faut `npx playwright install chromium` avec la variable posée, pour y inscrire son lien | fiche et Jean prévenus ; `npx playwright install chromium` rejoué dans le dossier principal après la fusion
  - mineur | dépendances | la police 6.0.0 ne fournit plus de WOFF 1 (`files/*.woff` : 28 en 5.3.0, 0 en 6.0.0) ; `ops/images/commun/police.mjs` les lit, et aucun test ne joue `ops/images` (`git grep -ln "ops/images" -- tests` : `tests/produits.test.mjs`, qui n'en vérifie que les exclusions) : `verifier` serait resté vert sur une montée qui casse les illustrations | un outil hors des tests n'est jugé que par son prochain passage | au modèle : rien ; au projet, un test court sur les WOFF 1, laissé à Jean (registre/0130, Reste) | montée écartée par Jean, règle `ignore` commentée
- Fiches closes : 0130, estimé 350, réel 361 (session 237, revue 124 en un tour), écart ×1,03
- Vérification : `npm run verifier` complet, 376 tests verts : 108 s sur `d3fbcda`, état de référence ; 93 s après playwright (`0f91101`), 70 s après Sätteri (`1c8ef95`), 61 s après la règle `ignore` (`db9e395`) ; hook en vitesse rapide : 13 à 22 s ; CI : aucune sur l'envoi d'une branche (`M71-1` écartée) ; `deploy.yml` sur `d527020` (fusion de 0129), run 52330392910, succès ; celui de la fusion de 0130 relevé par la section de registre/0131
- Allers-retours avec l'auteur : aucun (une question sur la police, répondue en une fois)
- Signaux atteints : aucun
- Mesures pour le modèle : aucune
- Migrations appliquées : aucune

### 2026-12-28 — `astro check` dans `verifier` (registre/0131)

Les 3 erreurs d'`astro check` dans `astro.config.mjs` corrigées par deux annotations JSDoc, site construit identique ; `npm run verifier` complet joue désormais `astro check` après les tests et rougit sur une erreur de types (tranché par Jean : complet seul, erreurs seules, session + relecture).

#### Bloc de vague

- Constats :
  - mineur | estimation | 0131, mené dans la même session que 0130, coûte 209 pour 450 estimés (×0,46) : la charge fixe de session (85 dans la convention) et la lecture des règles sont comptées dans 0130, et 0131 ne prend que l'écart de contexte (`get_usage` : 236 586 puis 316 667) | l'estimation par rôle de la convention suppose une session par chantier | dans la convention du modèle, dire comment estimer et relever le second chantier d'une session (session sans charge fixe, coût réel par écart de contexte) | écart noté dans la fiche, aucune médiane corrigée
  - mineur | question | la question des avertissements disait « 1 variable inutilisée » ; `astro check` l'affiche `warning ts(6133)` mais la compte en indice (`0 warnings, 10 hints`) | sortie lue sur l'étiquette de ligne, pas sur le résumé | rien au modèle | précision écrite dans la fiche, le choix « erreurs seules » inchangé
- Fiches closes : 0131, estimé 450, réel 209 (session 80, revue 129 en un tour), écart ×0,46
- Vérification : `npm run check` : 18 s avant, 16 s après (0 erreur) ; `npm run verifier` complet avec `astro check`, 380 tests verts : 78 s sur `7019756` (check 13 s), 83 s après les libellés du hook (check 15 s) ; référence sans check : 61 à 108 s (registre/0130) ; hook en vitesse rapide, sans check : 16 à 18 s ; CI : `deploy.yml` sur `63976a7` (fusion de 0130), run 52352446271, succès, 98 s ; celui de la fusion de 0131 à relever par la vague suivante
- Allers-retours avec l'auteur : aucun (un questionnaire de quatre questions, répondu en une fois)
- Signaux atteints : aucun
- Mesures pour le modèle : aucune
- Migrations appliquées : aucune

### 2026-12-28 — Hygiène de la CI et des tests (registre/0133)

Les suites techniques de 0127 à 0130, regroupées par Jean : plus de cache npm dans la CI (gain mesuré : 2 s par run) ; `ops/commun/site.mjs` coupe la dépendance de l'outillage vers les tests ; les clôtures des blocs de code se lisent comme au rendu Markdown, dans une règle commune aux deux contrôles ; police 5.3.1 (PR #28) ; un test voit l'absence des WOFF 1 que lit `ops/images/commun/police.mjs`.

#### Bloc de vague

- Constats :
  - mineur | environnement | deux écritures de la fiche par `bash -c` lancé depuis PowerShell l'ont abîmée : `` `n `` lu par PowerShell comme un saut de ligne (deux lignes, relevées par la revue), puis des accents graves lus par bash comme une substitution de commande, qui a relancé `npm run verifier` et collé sa sortie dans la fiche (`git diff --stat HEAD~1 -- registre/` : +350 au lieu de +50, commit `9438fc8`) | une ligne Markdown pleine d'accents graves passée par deux interpréteurs | au modèle : dans le `CLAUDE.md` global, écrire un texte qui contient des accents graves par un fichier ou un script (Python, Write), jamais par `printf` dans `bash -c` depuis PowerShell | lignes rétablies, fiche coupée, la session a écrit la suite en Python
  - mineur | architecture | le test des WOFF 1 charge `ops/images/commun/police.mjs` : la carte a relevé `tests -> images` hors du sens déclaré, que l'estimation de l'étape 1 n'avait pas prévu (`carte.py --racine .`, « Dépendances hors du sens déclaré (1) ») | l'étape « Architecte » estime les lignes par bloc, pas les imports nouveaux | dans la skill chantier, étape 1 : relever aussi les imports qu'un fichier neuf ajoutera entre blocs | `depend_de` de `tests` complété, décision inscrite dans la fiche
- Fiches closes : 0133, estimé 500, réel 403 (session 257, revue 146 en un tour), écart ×0,81
- Vérification : `npm run verifier` complet : 91 s à l'état de référence (380 tests, `efd8793`), puis 80, 76, 81, 87, 102 et 109 s aux étapes (382 à 396 tests) ; CI : `deploy.yml` sur `efd8793` (fusion de 0131), run 52356397860, succès ; celui de la fusion de 0133 à relever par la vague suivante
- Allers-retours avec l'auteur : aucun (un questionnaire de quatre questions puis une question, chacune répondue en une fois)
- Signaux atteints : aucun
- Mesures pour le modèle : aucune
- Migrations appliquées : aucune

### 2026-12-28 — Budget de poids servi par page (registre/0132)

Un plafond de 350 ko par page du portfolio, page entière, mesuré dans Chromium par `tests/poids-navigateur.test.mjs` (rouge au-delà, message à 80 %, rouge si une ressource demandée manque ou si une image rendue échappe au compte) ; les captures passent en WebP (PNG sans perte, identiques au pixel ; JPG q85), UserVoice de 372 à 172 ko, la plus lourde à 243,5 ko (tableau de bord, 70 %) ; le serveur des tests navigateur est mis en commun (`tests/serveur.mjs`) ; `CONTRAT.md` reçoit la règle « Léger ». Tranché par Jean : portfolio seul, sans la démo DentalSoft ; `blocs.json` inchangé.

#### Bloc de vague

- Constats :
  - mineur | mesure | la carte compte toute image citée (matrice : 608 505 octets gzip, registre/0127) quand Chromium charge 194,3 ko pour la même page : la grille complète (374 ko) est dans un `<details>` fermé, jamais chargée, et la CSS cite 29 fichiers de police quand Chromium en charge 3 (37,5 ko au lieu de 83,6) (`mesure-poids.mjs` et `mesure-navigateur.mjs`, hors du dépôt, registre/0132) | une lecture statique ne sait ni le chargement différé, ni les plages `unicode-range`, ni les blocs repliés | dans la skill architecte, « Marche mal quand » : le poids servi d'une page à images différées ou à polices découpées se mesure dans un navigateur ; au modèle, un exemple de contrôle de poids par navigateur | test de poids dans Chromium, page entière
  - mineur | revue | deux tours rendus PASSE SOUS RÉSERVE, comptés NE PASSE PAS parce que leur réserve changeait le code du test (attente muette, puis fragment d'adresse né de la correction de la collecte) : trois tours au lieu de deux, revue 351 pour 200 (registre/0132) | dans un chantier dont le livrable est un test, la frontière « il ne manque que des tests » / « défaut de code » se brouille : le test est le code | dans la skill chantier, « Cassures et verdict » : dire comment compter une réserve sur un test qui est le livrable | compté NE PASSE PAS, tour ciblé à chaque fois
- Fiches closes : 0132, estimé 500, réel 684 (session 333, revue 351 en trois tours), écart ×1,37
- Vérification : `npm run verifier` complet : 140 s sur `81ad149`, état de référence, 380 tests (check 31 s) ; 148 s sur `91cf744`, 385 tests ; 135 s sur `0473ba5`, 387 tests ; 140 s sur `8cfc0ea`, 388 tests ; 158 s après l'intégration de `main` (fusion de 0133), 404 tests ; le test de poids seul : 10 s, sous la charge de `verifier` : 48 à 57 s ; hook en vitesse rapide à chaque commit, vert ; CI : `deploy.yml` sur `7f342b3` (fusion de 0133), run 52366277360, succès, 105 s ; `deploy.yml` sur `f692f01` (fusion de 0132), run 52375523041, succès, 104 s ; hook de cette fusion : un premier passage rouge sur une erreur de l'environnement (`lstat 'C:\'`, `relief.test.mjs` non démarré), rejoué vert, 404 tests, 196 s
- Allers-retours avec l'auteur :
  - plafond : 1 retour, « on en gère que les pages de portfolio ici non ? », reposée avec le périmètre (portfolio seul ou avec la démo)
- Signaux atteints : aucun (réel ×1,37 de l'estimé, sous le double)
- Mesures pour le modèle :
  - 4.8, `M49-1`, entrée par écran | poids servi des 21 pages par `tests/poids-navigateur.test.mjs` : de 43,8 à 243,5 ko, page entière ; carte : démo DentalSoft seule, 57 509 octets gzip (`carte.py --racine .`) | écart face au contrôle de poids du projet | atteint : le contrôle existe ; la carte majore (matrice : 608 505 contre 194 300 dans Chromium, avant allègement)
- Migrations appliquées : aucune

### 2026-12-28 — Chemins du profil hors du dépôt (registre/0134)

Le chemin absolu du profil Windows du poste, écrit dans 61 fichiers suivis (93 occurrences, `prompts/`, `registre/`, `PASSATION.md`), est remplacé par `~\…` ou, pour un scratchpad clos ou un fichier personnel, par une description ; `tests/chemins-profil.test.mjs` refuse tout chemin de profil absolu dans les fichiers suivis, binaires compris, avec un motif générique (modèles `<nom>`, `%USERNAME%` permis) ; la lecture `git ls-files` est mise en commun dans `tests/outils.mjs`. L'historique git n'est pas réécrit (limite assumée).

#### Bloc de vague

- Constats :
  - mineur | estimation | l'avis d'architecte prévoyait +40 lignes au bloc `tests` (test de 45 lignes) ; le test en fait 108, contrôle de masse, cas et réserves de deux tours compris : bloc à 80,7 %, au-delà de l'alerte (`carte.py --racine .`) | l'estimation part d'un test comparable sans contrôle de masse ni réserves de revue | dans la skill architecte, « Prévoir » : compter le contrôle de masse dû par la spec et une marge de revue dans l'ajout d'un test | alerte posée à Jean, gardée et notée au « Reste »
  - mineur | git | un `git restore` qui rétablissait un cas injecté a aussi défait le remplacement non commité du même fichier ; le relevé l'a vu, le script l'a refait | cas injecté dans un fichier déjà modifié et non commité | dans la skill chantier, « Cassures » : injecter dans un fichier sans modification en cours, ou rétablir par l'édition inverse | remplacement refait, noté dans la fiche
  - mineur | revue | la fiche écrivait des formes de chemin suivies de « … » ou d'une parenthèse, sans nom, que le test refusait : le motif juge aussi la fiche qui le décrit | la fiche cite le motif qu'elle met en place | rien au modèle | formes écrites avec `<nom>`, permis par le tranché
- Fiches closes : 0134, estimé 510, réel 545 (session 258, regard neuf 78, revue 209 en deux tours), écart ×1,07
- Vérification : `npm run verifier` complet : 139 s à l'état de référence (404 tests, `0157517`), puis 122 et 129 s (407 tests) ; hook en vitesse rapide : 19 à 22 s ; CI : `deploy.yml` sur `0157517`, run 52378959693, succès ; celui de la fusion de 0134 à relever à la fusion
- Allers-retours avec l'auteur : deux questionnaires (quatre questions, puis deux), chacun répondu en une fois
- Signaux atteints : alerte du bloc `tests` (80,7 %)
- Mesures pour le modèle : aucune
- Migrations appliquées : aucune

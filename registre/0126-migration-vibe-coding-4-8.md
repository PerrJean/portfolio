# 0126 — Migration du modèle vibe-coding 4.2 vers 4.8

| nature | etape | statut | cout_estime | cout_reel | modele |
|---|---|---|---|---|---|
| `chantier` | `outil` | `clos 2026-12-28` | 450 | 814 | `claude-opus-5-5` |

Méthode : texte seul

**Demande** (discussion maître, 2026-12-28) : passer le Portfolio du modèle
vibe-coding 4.2 (tampon de `registre/0000`) à la 4.8, puis évaluer la section
« à paraître ». Source : dépôt local `vibe-coding`, commit `80fa41f` :
`guide/migration.md` (« La marche à suivre », puis chaque section au-delà de
la 4.2) et `CHANGELOG.md` (4.3 à 4.8 ; la 4.3 n'a pas de section de migration).
Chaque action se classe appliquée, adaptée ou écartée, avec son identifiant
`M..-.` quand elle en a un. Rien ne s'écrit sans le go de Jean. Numéro 0126 :
la discussion maître a réservé 0125.

**Coût estimé** : 450 (convention du projet, registre/0111) : 150 pour la
session, 100 par sous-agent prévu : relecture de cette liste avant le go
(spec), relecture du `CLAUDE.md` d'avant contre celui d'après, règle par règle
(guide, « Ramener `CLAUDE.md` sous son budget », point 6), relecture finale du
diff (revue).

**Branche** : `claude/chantier-0126-migration-4-8` (le guide propose
`migration-<version>` ; le nom `claude/chantier-*` garde les deux vitesses du
hook, registre/0106). `main` intégrée au départ (`0cb3132`, fusion de 0124).

**Spec relue** (sous-agent neuf, rôle spec, 109 milliers de tokens) : 14
points, tous repris dans cette version.

## Forme du Portfolio face au modèle

Le Portfolio n'a jamais copié le modèle : il en suit la doctrine avec ses
propres fichiers. L'équivalent passe avant la copie.

| Au modèle | Au Portfolio |
|---|---|
| `./verifier` (bash, niveaux, verrou) | `npm run verifier` (`ops/verifier.mjs`, registre/0107) |
| `.githooks/` | `ops/hooks/` (`pre-commit` à deux vitesses, `pre-merge-commit` qui joue tout) |
| `.github/workflows/verifier.yml` | `tests.yml` (sur pull request) et `deploy.yml` (sur `main`) ; aucune CI sur l'envoi d'une branche |
| tampon de `JOURNAL_METHODE.md` | tampon de `registre/0000-convention.md` |
| `outils/cout_chantier.py` | `cout_reel` = `get_usage` plus sous-agents (registre/0111) |
| `SUJETS.md`, `blocs.json`, backlog, `SESSIONS_PARALLELES.md` | absents |

Dépôt public (`gh repo view --json visibility` : `PUBLIC`).

## Classement proposé

Q1 à Q6 : les questions posées à Jean, plus bas.

### La marche à suivre

| Point | Classement | Raison |
|---|---|---|
| 1. Le poste : `git pull` de vibe-coding, installateur relancé | fait | par la discussion maître (`80fa41f`, skills reliées, hook `maj-main.py` déclaré) |
| 2. Session dans son worktree, branche de migration | adapté | branche `claude/chantier-0126-migration-4-8` |
| 6. Tampons | appliqué | voir « Tampons » |
| 7. Identifiants notés au journal | Q1 | |
| 8. Vérification, commit, fusion | appliqué | `npm run verifier`, hook, `--no-ff` |

### 4.3 (CHANGELOG seul)

| Ligne | Classement | Raison |
|---|---|---|
| Garde de publication `--plage`, `pre-push` | écartée | vise le dépôt vibe-coding ; ici le `pre-commit` contrôle chaque commit (secrets, données, termes, identité) |
| `verifier.yml` à chaque envoi, `tests/locaux.txt` | adaptée (avant) | `tests.yml` et `deploy.yml` ; les listes de termes arrivent par secrets (registre/0120), rien n'est sauté en CI |
| Installation Linux, verification-prealable, CI du dépôt | sans objet | poste ou dépôt du modèle |

### De 4.3 à 4.4

| Fichier | Classement | Raison |
|---|---|---|
| `SUJETS.md` | écartée | le registre tient les sujets ouverts et gelés (0004 ouvert, 0005 à 0007 gelés jusqu'au temps 2), son statut contrôlé par `registre-statut` : une carte ferait doublon |
| `CLAUDE.md`, « avant le premier fichier de code », « Cadrage » | écartée | ne sert qu'avec `SUJETS.md` |
| `CLAUDE.md`, trois lignes « Git » | adaptée (avant) | « Commit, push et fusion sans demander », fusion `--no-ff` hook vert ; le `pre-merge-commit` joue build et tous les tests sur l'arbre fusionné, à chaque fusion |
| `verifier`, contrôles nouveaux | Q6 | `ops/verifier.mjs` est propre ; manquent : titres en double d'un fichier en union, `cout_reel` d'un chantier clos, taille de `PASSATION.md` (4 449 octets, seuil 15 000) ; « outil absent » : `node --test` et le hook échouent déjà |
| `.githooks/pre-merge-commit` (CI rouge) | écartée | même raison que « Git » |
| `.gitattributes`, `PASSATION.md merge=union` | appliquée | une ligne ; deux sessions écrivent `PASSATION.md` en parallèle (cas du jour) ; son contrôle des titres en double : Q6 |
| `verifier.yml`, installation depuis le verrou | appliquée (avant) | `npm ci` dans les deux workflows |
| `PASSATION.md`, section par session | adaptée (avant) | la skill passation tient le format |
| `.claude/launch.json` | conforme | retiré du modèle ; le Portfolio déclare son propre serveur |

### De 4.4 à 4.5

| Fichier | Classement | Raison |
|---|---|---|
| `CLAUDE.md`, « Preuve » : un contrôle cite sa fiche | adaptée en partie | la règle vit dans « Une règle vérifiable devient un test » ; `accessibilite`, `brouillons` et `liens` ne citent aucune source, `animations`, `confidentialite` et `jumelles` citent le CONTRAT : au « Reste » |
| `CLAUDE.md`, « Commandes longues » | adaptée | sa place est le `CLAUDE.md` global (4.7), qui ne la porte pas : report demandé à la discussion maître, au « Reste » |
| `CLAUDE.md`, « Preuve » (niveaux) et « Tests » (condition, jamais durée) | adaptée | niveaux : `npm run verifier` et `--rapide` ; la phrase des tests entre dans `.claude/rules/tests.md` si Q2 le retient, sinon au socle |
| `PASSATION.md`, en-tête session maître | adaptée (avant) | la skill passation le porte |
| `verifier` (`--plage`, budgets, verrou), `lancer_tests.py`, `verrou_poste.py` | écartée | vérifieur propre en Node, deux vitesses au hook (registre/0080, 0106) |
| Niveaux, point 5 : retirer « une suite lourde à la fois », « mettre en pause l'autre session » | écartée | aucune de ces consignes dans `CLAUDE.md` ni `prompts/` ; pas de verrou du poste |
| `.githooks/pre-push` | écartée | la suite joue au `pre-commit` hors branche chantier, au `pre-merge-commit`, puis en CI |
| `ci_principale.sh`, `pre-merge-commit`, `pre-commit` (lecture de CI) | écartée | le `pre-merge-commit` juge l'arbre fusionné sur le poste |
| `verifier.yml`, deux jobs | écartée | `tests.yml` et `deploy.yml` jouent la suite complète |
| `termes_interdits.py` sur une plage | écartée | `verifier_confidentialite.py` à chaque commit, `tests/confidentialite.test.mjs` en CI |
| `JOURNAL_METHODE.md` et sa ligne `.gitattributes` | Q1 | |
| `outils/cout_chantier.py` | Q3 | |
| `registre/0000`, lignes de `cout_reel` | adaptée (avant) | arbitrage registre/0111 |
| `SUJETS.md`, événement « sessions parallèles » | écartée | pas de `SUJETS.md` |
| Liste de contrôle du premier jour | à relever | tests verts et dernière CI de `main` : relevés à la clôture ; journal : Q1 ; le projet n'est pas dans `outils/projets-lus.json` (fichier absent du poste) : au « Reste » |

### De 4.5 à 4.6

| Fichier | Classement | Raison |
|---|---|---|
| Backlog, colonne « touche » | écartée | pas de backlog |

### De 4.6 à 4.7

| Fichier | Classement | Raison |
|---|---|---|
| `CLAUDE.md` sous 400 mots | Q2 | 768 mots (`wc -w CLAUDE.md`) |
| `CLAUDE.md`, ligne « Sessions parallèles : lis SESSIONS_PARALLELES.md. » | Q5 | suit le fichier |
| `SESSIONS_PARALLELES.md` | Q5 | |
| `verifier`, Python présent si `--version` répond | écartée | le hook appelle `python … \|\| exit 1` : un alias du Store refuse le commit, il ne se tait pas |

### De 4.7 à 4.8

| Action | Classement | Raison |
|---|---|---|
| `M42-1` `blocs.json` | Q4 | projet de code sans `blocs.json` |
| `M45-1` durée des étapes | écartée | vérifieur propre, sans budget ni journal de durées |
| `M46-1` ligne chercher-l-existant | adaptée (ajout) | le `CLAUDE.md` n'a pas de ligne à remplacer : elle s'ajoute au socle |
| `M46-2` sixième puce du journal | Q1 | |
| `M48-1` type « refacto » au backlog | écartée | pas de backlog |
| `M49-1` `entree` des écrans | écartée pour l'instant | pas de `blocs.json` ; due avec `M42-1` |
| `M51-1` septième puce, tampon du journal | Q1 | |

### À paraître (évaluée ; le tampon n'en dépend pas)

| Action | Classement | Raison |
|---|---|---|
| `M60-1` `racine_servie` | écartée pour l'instant | pas de `blocs.json` ; due avec `M42-1`, `"racine_servie": "dist"` (le site est servi depuis ce sous-dossier) |
| `M62-1` relevé par modèle et prix | Q3 | |
| `M68-1` version de Node en CI | écartée | les deux workflows fixent `node-version: 24`, ni `engines` ni `.nvmrc` : cas que le guide écarte ; aucun fichier de `.github/` touché |
| `M68-2` tests par import | écartée | `node --test` lance tous les tests à chaque passage |
| `M68-3` prochain sujet dû | écartée | pas de `SUJETS.md` |
| `M61-1` (retirée) | écartée | jamais appliquée |
| `M54-1` règle de revue contraire | appliquée, rien à retirer | aucune règle de revue de code dans `CLAUDE.md` ni `.claude/rules/` ; le relevé des lourdeurs relit du texte |
| `M71-1` une CI par branche | Q5 | pas de CI sur l'envoi d'une branche ; dépôt public, pas de quota ; aucune phrase ne demande de réintégrer après chaque fusion |
| `M71-2` `ci_principale.sh` | adaptée (avant), sauf Q5 | le `pre-merge-commit` juge tout arbre fusionné sur le poste ; écart : le hook juge le disque, pas l'index (limite déjà écrite dans `plafond-lignes`) ; suit `M71-1` si Q5 retient une CI par branche |
| `M58-1` estimation par rôle, `Méthode :` | Q3 | |
| `M77-1` fusion jugée en CI en dépôt public | écartée, écart voulu | sans CI de branche, le `pre-merge-commit` juge chaque fusion sur le poste, principale avancée ou non ; à revoir si Q5 retient une CI par branche |
| `M72-1` plafond relevé sans avis | appliquée, rien à retirer | « au-delà de 80 lignes, scinde ou justifie » est aussi au modèle ; l'exception DentalSoft est un arbitrage de Jean (registre/0108) ; `M60-1` n'est pas due tant que `M42-1` ne l'est pas |
| `M73-1` règles chargées à la demande | Q2 | |
| `M79-1` tableau `Tour \| Verdict` | Q3 | |

### Tampons

`registre/0000` passe à « Modèle vibe-coding 4.8 » ; `CLAUDE.md` suit :
« version suivie 4.8 », « (guide 4.8) ».

## Questions à Jean

- **Q1 Journal** : créer `JOURNAL_METHODE.md` (gabarit 4.8, bloc de vague de
  la migration, `merge=union`), ou noter les identifiants dans cette fiche
  seule. Le journal permet au hook `maj-main.py` de dire les actions dues au
  démarrage et au dépôt du modèle de lire les retours ; la skill passation y
  écrit ensuite à chaque session qui livre.
- **Q2 `CLAUDE.md`** (`M73-1`, à l'essai ; Claude Code 2.1.288 au moins) :
  sous 400 mots, en déplaçant mot pour mot vers `.claude/rules/` les règles de
  code et de tests, le relevé des lourdeurs et l'ouverture d'un chantier, puis
  en comprimant le reste, C1 à C8 gardées telles quelles ; ou déplacer sans
  comprimer (environ 500 mots) ; ou seulement « Les règles de code », dont la
  ligne des tests ; ou rien.
- **Q3 Coût** (`M62-1`, `M58-1`, `M79-1`) : garder `get_usage`
  (registre/0111) et reporter dans la convention la ligne `Méthode :`, le
  tableau `Tour | Verdict` et l'estimation comme somme des rôles, la ligne
  `Méthode :` ajoutée aux cinq dernières fiches closes ; ou copier les quatre
  scripts du relevé ; ou rien.
- **Q4 `blocs.json`** (`M42-1`, avec `M49-1`, `M60-1`) : une fiche à part,
  avant le prochain chantier de code ; ou dans ce chantier ; ou écarter.
- **Q5 Sessions parallèles** (`M71-1`, avec `M71-2`, `M77-1` et la ligne de
  `CLAUDE.md`) : écarter (le poste juge, la skill chantier porte la
  conduite) ; ou une CI par branche, déclencheur `push` sur
  `claude/chantier-*` dans `tests.yml`, en fiche à part ; ou un
  `SESSIONS_PARALLELES.md` adapté.
- **Q6 Contrôles** : une fiche à part (titres en double des fichiers en union,
  `cout_reel` des chantiers clos) ; ou écarter.

## Tranché

Par Jean, 2026-12-28, au questionnaire (« question par question ») :
- Q1 : créer `JOURNAL_METHODE.md` (recommandé).
- Q2 : `CLAUDE.md` sous 400 mots (recommandé).
- Q3 : garder `get_usage` et reporter la convention (recommandé).
- Q4 : `blocs.json` en fiche à part (recommandé) : registre/0127.
- Q5 : d'abord « pas compris la question et les enjeux coût risque
  utilité » ; reposée avec le coût, le risque et l'utilité de chaque option,
  puis « Non, écarter » (recommandé).
- Q6 : contrôles en fiche à part (recommandé) : registre/0128.

## Fait

- `3b6ec39`, puis les corrections de revue : `CLAUDE.md` de 768 à 399 mots
  (`wc -w CLAUDE.md`) ; règles
  déplacées mot pour mot dans `.claude/rules/` : `code.md` (règles de code,
  « Comment on lance »), `tests.md` (« un test attend une condition, jamais
  une durée », 4.5), `redaction.md` (relevé des lourdeurs, postes visés),
  `chantier.md` (« Ouvrir un chantier », « Ce qui reste ouvert ») ; C1 à C8
  mot pour mot ; tampons à 4.8 ; ligne chercher-l-existant (`M46-1`). Le
  renvoi de `tests/plafond-lignes.test.mjs` vers « Les règles de code » vise
  désormais `.claude/rules/code.md` (commentaire et message, guide point 5).
  Les autres renvois trouvés sont dans des briefs de chantiers clos
  (`prompts/0108-test.md`, `0110-revue.md`, `9-verifier.md`) : laissés.
  Ce test n'a changé que dans un commentaire et un message : la voie du
  texte seul est gardée, et le dit ici.
- **Relecture règle par règle** (sous-agent neuf, rôle revue, 89 milliers de
  tokens), contre `git show 396e212:CLAUDE.md` : NE PASSE PAS, une règle
  perdue, le plafond de 100 lignes de `CONTRAT.md` (le hook le tenait) :
  rétabli ; une affaiblie, « une règle vérifiable devient un test, une règle
  de processus un hook », chargée sur le code seul : répétée dans
  `chantier.md`. Pertes mineures acceptées : « six champs », « sur
  maquettes », « le dépôt public fait foi », les postes visés lus seulement
  avec le contenu, la justification « projet personnel » de la règle Git.
  Motifs `paths:` jugés justes ; rien avant le premier `---` ; `git ls-files
  .claude/rules` liste les cinq fichiers.
- Convention (`registre/0000`) : tampon 4.8, ligne `Méthode :`, tableau
  `Tour | Verdict`, estimation par rôle et écart médian à la main (`M58-1`,
  `M79-1`). `Méthode :` ajoutée à 0107, 0108, 0115, 0117, 0120 (`skill
  complète`) et 0100, 0113, 0116, 0118, 0122 (`texte seul`), classées à la
  lecture de leur texte ; tableau des tours aux cinq premières.
- `.gitattributes` : `PASSATION.md` et `JOURNAL_METHODE.md` en union.
- `JOURNAL_METHODE.md` : gabarit 4.8, sans la ligne « Migrations comprises à
  la copie » (elle marquerait comme faites des actions que le projet n'a
  pas), section de la migration, 20 identifiants notés. Lu par
  `outils/migrations.py` du modèle : version 4.8, 20 notées, mesure `M73-1`
  revenue, « 1 action de migration non notée (M60-1) » : voulu, le rappel de
  registre/0127.
- Fiches inscrites : registre/0127 (`blocs.json`, `M42-1`, `M49-1`,
  `M60-1`) et registre/0128 (titres en double des fichiers en union,
  `cout_reel` des chantiers clos).

## Tours de revue

| Tour | Verdict | Nature | Défauts | De la famille d'avant ou nés de la correction |
|---|---|---|---|---|
| 1 | NE PASSE PAS | complet, `CLAUDE.md` d'avant contre d'après | 1 règle perdue, 1 affaiblie | — |
| 2 | NE PASSE PAS | complet, tout le diff | 1 bloquant (estimation « ajustée », contraire à 0111), 9 mineurs | 0 |
| 3 | NE PASSE PAS | ciblé, corrections du tour 2 | 1 (« si besoin » laissait sauter la lecture) | 1, né de la correction du point 7 |
| 4 | PASSE | ciblé, une ligne de `CLAUDE.md` | 0 | 0 |

Le tour 4 dépasse le plafond de trois tours de la skill (texte seul) : Jean
l'a demandé le 2026-12-28 (« Un 4e tour ciblé »), plutôt que de clore sans.

## Clôture (2026-12-28)

- **Vérification** : `npm run verifier` sur `85eee02` plus la ligne du tour
  4 (texte seul) : 331 tests, 331 verts, 76 s ; hook complet vert à
  l'intégration de `main` (`cd10115`, `f76061a` compris, playwright 1.65.1).
- **Coût réel** : 814, relevé au harnais (registre/0111) : session
  340 (`get_usage`), sous-agents 474 : spec 109, revue tour 1 89, tour
  2 118, tour 3 87, tour 4 73. Estimé 450 : session 150 pour 340 réels,
  sous-agents 300 (trois prévus) pour 474 (cinq).
- **Cause de l'écart** : deux tours de revue de plus que prévu, nés de la
  compression de `CLAUDE.md` et d'une phrase de la convention écrite au-delà
  du tranché ; une session longue (six sections du guide et le CHANGELOG
  lus, deux séries de questions, une reposée).
- Aucune remontée de modèle ; un seul modèle.

## Reste

- Hors du dépôt, pour la discussion maître : le `CLAUDE.md` global du poste
  n'a ni « Commandes longues » (4.5), ni la ligne « Preuve » au niveau de
  vérification (4.5), ni « Tout refus de hook se corrige ou se signale »
  (CHANGELOG) ; reports à la main que nomment les sections « Côté
  `global/` ». Le Portfolio n'est pas inscrit dans `outils/projets-lus.json`.
- Relevé par la relecture du tour 2, hors de ce chantier : le texte de
  registre/0124 venu de `main` écrit le chemin du profil du poste
  (`…\.local\share\ms-playwright`) dans le dépôt public ; registre/0121 le
  faisait déjà. À confirmer avec Jean.
- `CLAUDE.md` : l'exception « sauf si déjà en contexte » de la consigne de
  lecture est tombée au tour 3 ; relire une règle déjà lue ne coûte que des
  tokens.
- Trois tests sans source citée (`accessibilite`, `brouillons`, `liens`) :
  à compléter au passage d'un chantier qui les touche.
- `tests/infobulles-navigateur.test.mjs` attend des durées (`setTimeout`
  1500 en plafond, l. 115 ; `waitForTimeout(100)`, l. 423, 491, 510) : la
  règle de `.claude/rules/tests.md` (4.5) les vise ; à reprendre au passage.
- Le budget de 400 mots de `CLAUDE.md` n'est tenu par aucun test : à ajouter
  à registre/0128 si Jean le veut.
- Le chargement des quatre fichiers de règles (en-tête `paths:` avec un
  commentaire de tampon, comme au modèle) n'a pas été vu dans `/memory` :
  à regarder une fois dans une session qui écrit un fichier visé.

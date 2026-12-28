# 0000 — Convention

Modèle vibe-coding 4.8

Commune à tous les projets qui suivent le modèle. **En vigueur depuis le
2026-11-05** : les fiches antérieures gardent leur forme, leurs coûts et leur
numéro ; rien n'est renormalisé ni renuméroté.

## Un point = un fichier

`registre/NNNN-titre-court.md`, numéro à quatre chiffres, le plus grand
existant plus un, **un numéro par fichier** pour tout nouveau point. Un
sous-chantier reste une section de sa fiche. Une annexe vit hors de
`registre/`. Aucun index tenu à la main : la liste se calcule (`ls registre/`,
`grep`).

La fiche commence par :

```
# NNNN — Titre

| nature | etape | statut | cout_estime | cout_reel | modele |
|---|---|---|---|---|---|
| `chantier` | `<étape>` | `ouvert` | 120 | | `claude-opus-5-5` |
```

## Les six champs

| champ | valeurs |
|---|---|
| **nature** | `chantier` · `defaut` · `arbitrage` — trois, pas d'autre |
| **etape** | une valeur de la liste que ce projet déclare, ci-dessous |
| **statut** | `ouvert` · `en cours` · `gelé` · `clos AAAA-MM-JJ` · `écarté AAAA-MM-JJ` · `remplacé par NNNN`, toujours écrit, jamais déduit |
| **cout_estime** | un nombre seul, en milliers de tokens, posé avant de commencer |
| **cout_reel** | un nombre seul, en milliers de tokens, relevé à la clôture dans les compteurs de l'outil, jamais déclaré par l'agent |
| **modele** | l'identifiant exact (`claude-opus-5-5`) ; plusieurs séparés par une virgule |

- Une cellule de coût ne porte **qu'un nombre** ; le détail par sous-chantier
  va sous le tableau.
- `cout_reel` reste vide tant que le point n'est pas clos. Le coût d'un
  sous-agent se relève par la session qui l'a lancé. Un chantier mené en
  session principale n'a aucun coût mesurable : il passe par un sous-agent.
- Sous le tableau, dès le lancement, la ligne `Méthode : <valeur>` : `skill
  complète` (tests, code et revue par sous-agents), `texte seul` (ne touche
  ni script, ni test, ni configuration exécutée ; relecture par un sous-agent
  neuf) ou `session seule` (aucun sous-agent). La dernière ligne de ce nom fait foi
  (registre/0126).
- À la clôture, une ligne par tour de revue, en un tableau dont les deux
  premières colonnes sont `Tour`, un numéro seul, et `Verdict`
  (registre/0126).
- `remplacé par NNNN` marque une règle ou un arbitrage obsolète : on ne
  l'applique plus, on lit le point qui le remplace. Le point remplacé garde
  son fichier.

## Le tranché

Chaque fiche qui a reçu des réponses porte une section `## Tranché` : une
ligne par réponse, datée, avec qui a tranché. L'agent la consulte avant toute
question, et une question qui y figure n'est plus jamais présentée comme
ouverte.

## Étapes de ce projet

La convention commune n'en définit aucune : chaque projet déclare ici les
siennes, et `etape` ne prend que ces valeurs.

- `ligne`
- `structure`
- `contenu`
- `publication`
- `analyse`
- `outil`

## Mesure

**Recalibrage tous les 30 points clos**, avec cinq chiffres et un arrêt
possible :

1. ratio coût réel sur coût estimé (seuil 2) ;
2. part de défauts parmi les points clos (seuil 30 %) ;
3. taille du plus gros fichier (seuil : toute croissance continue) ;
4. durée de l'exécution la plus lente ;
5. lignes supprimées par ligne ajoutée.

Budget de l'outil qui sert à faire l'outil : **plafond 15 %**.

## Coût et estimation de ce projet

Arbitrage de Jean du 2026-11-09 (`registre/0111`), en vigueur à partir de
0111 ; les fiches closes avant gardent leur coût.

- **Coût réel** : le contexte de la session à la clôture (`get_usage`) plus
  chaque sous-agent, tous relevés au harnais. Pour ce projet, cette règle
  remplace « un chantier mené en session principale n'a aucun coût
  mesurable ».
- **Coût estimé** : 100 par sous-agent prévu (tests, code, revue, relevé,
  rédaction…), 150 pour la session (85 de charge fixe, 65 de travail), et
  100 de plus par tour de revue prévisible au-delà du premier (sécurité,
  outillage du commit).
- **Estimation par rôle** (registre/0126, guide 4.8) : sous le tableau, une
  ligne par rôle (session, spec, tests, code, revue, corrections, essai,
  autre), chacune prise aux valeurs ci-dessus ; la revue vaut un tour multiplié
  par les tours prévus. `cout_estime` est
  leur somme, jamais multipliée par l'écart médian, qui sert de contrôle.
- **Écart médian** : la médiane de `cout_reel / cout_estime` sur les cinq
  derniers chantiers clos de même méthode (ligne `Méthode :`), calculée à la
  main ; la revue par tour et le nombre de tours se lisent dans le tableau
  `Tour | Verdict`. Aucun script de relevé dans ce dépôt : `get_usage` et le
  harnais restent la source du coût réel.

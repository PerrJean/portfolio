# 0128 — Deux contrôles : titres en double des fichiers en union, coût des chantiers clos

| nature | etape | statut | cout_estime | cout_reel | modele |
|---|---|---|---|---|---|
| `chantier` | `outil` | `ouvert` | 550 | | `claude-opus-5-5` |

**Origine** : migration vers le modèle vibe-coding 4.8 (registre/0126),
contrôles nouveaux du vérifieur du modèle (section « De 4.3 à 4.4 » du guide
de migration), tranchés par Jean le 2026-12-28 : « fiche à part ».

**À faire**, deux tests dans `tests/`, joués par `npm run verifier` :
1. **Titres en double** : dans chaque fichier fusionné en union
   (`.gitattributes` : `PASSATION.md`, `JOURNAL_METHODE.md`, depuis
   registre/0126), aucun titre en double sous un même parent. Une fusion en
   union peut recopier une section entière sans conflit : ce test est la
   garde qui va avec l'union.
2. **Coût des chantiers clos** : une fiche `chantier` close porte un
   `cout_reel`, un nombre (convention, registre/0000 ; à côté de
   `registre-statut`). Les fiches closes avant l'arbitrage 0111 qui ne
   l'ont pas se recensent d'abord : exception nommée ou relevé, à trancher
   avec Jean.

**Écartés au même moment** : la taille de `PASSATION.md` (4 449 octets pour
un seuil de 15 000 au modèle) et « outil absent » (`node --test` et le hook
échouent déjà).

**Coût estimé** : 550 (convention, registre/0111), somme des rôles :
- session : 150 ;
- tests : 100 ;
- code : 100 ;
- revue : 200, deux tours de 100.

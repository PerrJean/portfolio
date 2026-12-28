---
# Modèle vibe-coding 4.8 (registre/0126)
paths:
  - "**/registre/**"
  - "**/prompts/**"
---
# Ouvrir un chantier

Un chantier se mène avec la skill globale `chantier` (guide 4.8). Ce qui est
propre au portfolio :

- La fiche s'inscrit au registre **avant**, coût estimé compris.
  **Recalibrage tous les 30 points** (`registre/0000`).
- Le sous-agent travaille sur un brief de `prompts/` qui ne nomme pas plus de
  deux fichiers à lire.
- **Pousser sur GitHub** (compte personnel de Jean) à chaque chantier clos.
- Une règle vérifiable devient un **test**, une règle de processus un **hook**.

## Ce qui reste ouvert

Le registre fait foi : chaque fiche écrit son statut (test
`registre-statut`). La liste se calcule :
`grep -lE '\| .(ouvert|en cours|gelé). \|' registre/*.md` (hors `0000`).

Au 2026-11-09 : `0004` acte III leadership (ouvert : l'acculturation des
équipes à l'IA). Gelés jusqu'au temps 2 : `0005` contact, `0006` mesure
d'audience, `0007` schéma OST. Prochain recalibrage au 146e point clos
(`registre/0111`).

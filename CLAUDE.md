# Portfolio — règles du projet

Budget 400 mots (`wc -w`) ; le reste dans `.claude/rules/` (selon les
fichiers) ou un skill.

## Le projet

Le portfolio de Jean, **pour un recruteur** : deux actes, UserVoice (écouter)
et Audit contenu (agir sur la qualité du contenu). Site statique Astro, FR
par défaut, EN en miroir. Étapes : ligne, structure, contenu (FR puis EN),
mise en ligne, temps 2 (acte III, OST, audience, scrollytelling). **Rien ne
se développe avant le go de Jean sur l'étape en cours.**

## Par où on entre

- `CONTRAT.md` : ce qui entre, ce qui sort, ce qui ne sort jamais (100 lignes, tenu par le hook).
- `SPEC.md` : le pourquoi (lecteur, récit, forme, ce qu'on a écarté).
- `registre/` : un point de décision par fichier, convention en `0000` ; il fait foi sur ce qui reste ouvert.
- [Guide vibe coding](https://github.com/PerrJean/vibe-coding), **version suivie 4.8**, sans copie ici.

## Les règles non négociables

- **C1** L'employeur n'est nommé **que dans « À propos »**. Ailleurs : « une
  plateforme EdTech », ou « une entreprise EdTech » quand « plateforme »
  prêterait à confusion (page Fusion).
- **C2** Chiffres **relatifs ou ordres de grandeur**. Jamais un chiffre
  interne en absolu.
- **C3** **Aucune donnée de personne** : ni verbatim, ni nom, ni e-mail.
- **C4** **Aucun nom interne** : table, champ, URL, schéma.
- **C5** Captures **sur données synthétiques** uniquement.
- **C6** **Aucune requête vers un tiers**, aucun cookie.
- **C7** Chaque page FR a **sa jumelle EN**.
- **C8** Le constat se formule **en levier**, jamais en défaut de l'employeur.

C1 à C4 : tenues par le hook, termes **hors du dépôt**.
**Ni secret ni donnée dans le dépôt.** Le hook refuse.

## Spécifier

- **Toute page, toute refonte se spécifie par questionnaire** avec Jean
  (séries de 4 questions à options, une recommandation), puis spec consolidée
  et go. Une hypothèse non commentée **n'est pas validée**.
- **Le recruteur d'abord** : chaque ajout répond à « que cherche-t-il, en
  combien de secondes ? ». Pas long et technique.

## Avant d'écrire

Lis les règles du fichier visé, si besoin : contenu du site,
`.claude/rules/redaction.md` ; code ou test, `code.md` et `tests.md` ;
chantier, `chantier.md`. Utilitaire, script ou skill :
chercher-l-existant.

## Git

**Commit, push et fusion sans demander** (Jean, 2026-11-09) :
commit à chaque étape, push dans la foulée ; chantier clos, fusion dans
`main` (`--no-ff`, hook vert), puis `main` poussé. Conflit de fusion : arrêt,
signalé à Jean.

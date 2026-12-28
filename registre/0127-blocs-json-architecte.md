# 0127 — La carte des blocs du code (`blocs.json`)

| nature | etape | statut | cout_estime | cout_reel | modele |
|---|---|---|---|---|---|
| `chantier` | `outil` | `ouvert` | 350 | | `claude-opus-5-5` |

**Origine** : migration vers le modèle vibe-coding 4.8 (registre/0126),
action `M42-1`, tranchée par Jean le 2026-12-28 : « fiche à part », à mener
**avant le prochain chantier de code**. Sans `blocs.json`, la skill `chantier`
appelle de toute façon la skill architecte au premier chantier de code ; la
fiche évite que cela tombe en plein chantier.

**À faire** : écrire `blocs.json` à la racine par la skill architecte
(section « Les conventions du projet ») : les blocs du code (gabarits Astro,
contenu, styles, scripts d'images `ops/images/`, vérifieur et hooks `ops/`,
tests), chacun avec ses chemins et son budget, puis lancer la carte.
Avec le même chantier :
- `M49-1` : `"entree": "<fichier HTML>"` au bloc de chaque écran ;
- `M60-1` : `"racine_servie": "dist"`, le site étant servi depuis ce
  sous-dossier après le build ;
- comparer chaque écran à ce que mesurent déjà les tests du projet (plafond
  de lignes, registre/0108) : le contrôle du projet fait foi.

**Coût estimé** : 350 (convention, registre/0111), somme des rôles :
- session : 150 ;
- autre (regard neuf de la skill architecte) : 100 ;
- revue : 100, un tour.

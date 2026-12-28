// Le site construit, lu par les tests et par l'outillage (registre/0133) :
// où il est, ses fichiers, ses pages, et son HTML sans code. tests/outils.mjs
// réexporte tout ; ops/alertes/phrases-longues.mjs s'en sert aussi. Avant
// 0133, ces fonctions vivaient dans tests/outils.mjs, et l'outillage
// dépendait des tests.
// Aucune dépendance : node:fs, node:path, expressions régulières simples.

import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

/** Racine du dépôt (deux dossiers au-dessus de ops/commun/). */
export const RACINE = fileURLToPath(new URL('../..', import.meta.url));

/** Le site construit : variable DIST, relative à la racine du dépôt (défaut : dist). */
export const DIST = resolve(RACINE, process.env.DIST || 'dist');

/**
 * Tous les fichiers de DIST, en chemins relatifs à DIST avec des « / »,
 * hors de labo/ (pages d'essai, ignorées dans tous les tests).
 */
export function fichiersDuSite() {
  const sortie = [];
  const parcourir = (dossier) => {
    for (const nom of readdirSync(dossier)) {
      const complet = join(dossier, nom);
      const rel = relative(DIST, complet).split('\\').join('/');
      if (rel === 'labo' || rel.startsWith('labo/')) continue;
      if (statSync(complet).isDirectory()) parcourir(complet);
      else sortie.push(rel);
    }
  };
  if (existsSync(DIST)) parcourir(DIST);
  return sortie.sort();
}

export const lire = (rel) => readFileSync(join(DIST, rel), 'utf8');

/**
 * Les présentations autonomes (registre/0092) : des fichiers HTML copiés tels
 * quels depuis public/usecase/, hors du gabarit du site (ni pied, ni jumelle,
 * ni relief). Les tests du gabarit ne les voient pas : pagesHtml() les écarte,
 * ici et nulle part ailleurs. Les tests qui doivent les couvrir (tiers) passent
 * { horsGabarit: true } ; confidentialité les couvre par fichiersDuSite().
 */
export const HORS_GABARIT = 'usecase/';
export const estHorsGabarit = (rel) => rel.startsWith(HORS_GABARIT);

export const pagesHtml = ({ horsGabarit = false } = {}) =>
  fichiersDuSite().filter((f) => f.endsWith('.html') && (horsGabarit || !estHorsGabarit(f)));

/**
 * Le HTML sans commentaires, et sans le contenu des <script> et <style>
 * (les balises ouvrantes restent, avec leurs attributs). À utiliser pour
 * chercher des balises sans se laisser tromper par du code.
 */
export function sansCode(html) {
  return html
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/(<script\b(?:[^>"']|"[^"]*"|'[^']*')*>)[\s\S]*?<\/script\s*>/gi, '$1</script>')
    .replace(/(<style\b(?:[^>"']|"[^"]*"|'[^']*')*>)[\s\S]*?<\/style\s*>/gi, '$1</style>');
}

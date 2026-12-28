// Outils partagés par les tests du site construit (registre/0021).
// Aucune dépendance : node:fs, node:path, expressions régulières simples.
// Ce fichier n'est pas un test (il ne finit pas en .test.mjs).

import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import assert from 'node:assert/strict';
import { RACINE, DIST, fichiersDuSite, lire, HORS_GABARIT, estHorsGabarit, pagesHtml, sansCode } from '../ops/commun/site.mjs';

// Le site construit (racine, DIST, fichiers, pages, HTML sans code) vit dans
// ops/commun/site.mjs, que l'outillage partage (registre/0133) : réexporté ici,
// les tests l'importent toujours d'ici.
export { RACINE, DIST, fichiersDuSite, lire, HORS_GABARIT, estHorsGabarit, pagesHtml, sansCode };

/** Les fichiers suivis par git (son index, ce que le hook va committer), relatifs à la racine, avec des « / » (registre/0134). */
export function fichiersSuivis() {
  const sortie = execFileSync('git', ['ls-files', '-z'], { cwd: RACINE, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  return sortie.split('\0').filter(Boolean);
}

/**
 * Les vingt pages et leurs jumelles, qui font foi (brief 2a, matrice :
 * registre/0061, projets 4 et 5 : registre/0070, tableau de bord client :
 * registre/0090, mon métier en clair : registre/0094).
 */
export const JUMELLES = [
  { fr: '/', en: '/en/' },
  { fr: '/projets/uservoice/', en: '/en/projects/uservoice/' },
  { fr: '/projets/analyse-nps/', en: '/en/projects/nps-analysis/' },
  { fr: '/projets/audit-contenu/', en: '/en/projects/content-audit/' },
  { fr: '/projets/matrice-competences/', en: '/en/projects/skills-matrix/' },
  { fr: '/projets/fusion-plateformes/', en: '/en/projects/platform-merger/' },
  { fr: '/projets/mises-en-situation/', en: '/en/projects/speaking-practice/' },
  { fr: '/projets/tableau-de-bord-client/', en: '/en/projects/client-dashboard/' },
  { fr: '/a-propos/', en: '/en/about/' },
  { fr: '/mon-metier/', en: '/en/my-job/' },
];

/** Les vingt pages à plat : { chemin, lang, jumelle, langJumelle }. */
export const PAGES = JUMELLES.flatMap(({ fr, en }) => [
  { chemin: fr, lang: 'fr', jumelle: en, langJumelle: 'en' },
  { chemin: en, lang: 'en', jumelle: fr, langJumelle: 'fr' },
]);

/** Le seul lien sortant attendu. */
export const LIENS_SORTANTS_PERMIS = ['https://www.linkedin.com/in/jean-perrier-b01b3281/'];

/** Échoue en clair si le site n'est pas construit. */
export function exigerDist() {
  assert.ok(
    existsSync(join(DIST, 'index.html')),
    `Site construit introuvable : ${join(DIST, 'index.html')} n'existe pas. ` +
      'Lance « npm run verifier » : il construit le site dans un dossier jetable puis lance tous les tests (registre/0107).',
  );
}

/** Chemin disque de l'index.html d'une page ('/projets/uservoice/' → dist/projets/uservoice/index.html). */
export function fichierDePage(chemin) {
  return join(DIST, ...chemin.split('/').filter(Boolean), 'index.html');
}

export const feuillesCss = () => fichiersDuSite().filter((f) => f.endsWith('.css'));
export const scriptsJs = () => fichiersDuSite().filter((f) => /\.(m?js|cjs)$/.test(f));

/** Contenus bruts des éléments <nom>…</nom> (pour <style> et <script>). */
export function contenus(html, nom) {
  const re = new RegExp(`<${nom}\\b(?:[^>"']|"[^"]*"|'[^']*')*>([\\s\\S]*?)<\\/${nom}\\s*>`, 'gi');
  return [...html.replace(/<!--[\s\S]*?-->/g, '').matchAll(re)].map((m) => m[1]);
}

const ENTITES = { '&amp;': '&', '&quot;': '"', '&#39;': "'", '&#x27;': "'", '&lt;': '<', '&gt;': '>' };
const decoder = (v) => v.replace(/&(?:amp|quot|#39|#x27|lt|gt);/g, (e) => ENTITES[e]);

/** Attributs d'une balise, noms en minuscules. Attribut sans valeur → ''. */
export function attributs(chaine) {
  const sortie = {};
  const re = /([^\s"'<>\/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
  for (const m of chaine.matchAll(re)) {
    const nom = m[1].toLowerCase();
    if (!(nom in sortie)) sortie[nom] = decoder(m[2] ?? m[3] ?? m[4] ?? '');
  }
  return sortie;
}

/**
 * Balises ouvrantes d'un nom donné (ou toutes si nom = null) :
 * [{ nom, attrs }]. Travaille sur sansCode(html).
 */
export function balises(html, nom = null) {
  const motif = nom ? nom : '[a-zA-Z][\\w:-]*';
  const re = new RegExp(`<(${motif})(?=[\\s/>])((?:[^>"']|"[^"]*"|'[^']*')*)>`, 'gi');
  return [...sansCode(html).matchAll(re)].map((m) => ({
    nom: m[1].toLowerCase(),
    attrs: attributs(m[2]),
  }));
}

/** Origine du site déclarée dans astro.config.mjs (champ site), ou null. */
export const ORIGINE_DU_SITE = (() => {
  try {
    const conf = readFileSync(join(RACINE, 'astro.config.mjs'), 'utf8');
    const m = conf.match(/\bsite\s*:\s*['"`]([^'"`]+)['"`]/);
    return m ? new URL(m[1]).origin : null;
  } catch {
    return null;
  }
})();

/**
 * Vrai si l'URL pointe vers un autre domaine : elle a une autorité
 * (« https:// », « // », etc.) et son origine n'est pas celle du site.
 * Les chemins relatifs, « data: », « mailto: », « # » ne sont pas tiers.
 */
export function estTiers(url) {
  const u = url.trim();
  if (!/^(?:[a-z][a-z0-9+.-]*:)?\/\//i.test(u)) return false;
  try {
    const origine = new URL(u, 'https://site.invalid').origin;
    return origine !== ORIGINE_DU_SITE;
  } catch {
    return true;
  }
}

/** Formate une liste de fautes pour un message d'échec lisible. */
export const liste = (fautes) => fautes.map((f) => `  - ${f}`).join('\n');

const VIDES = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);

/**
 * Les éléments d'un HTML (sur sansCode), dans l'ordre :
 * [{ nom, attrs, classes, parent, ancetres (le plus proche d'abord), precedent
 *    (le frère élément d'avant), rang (1 pour le premier enfant), debut, fin, texte() }].
 * Pas de fermeture implicite : suffisant pour le HTML qu'Astro produit.
 */
export function elements(html) {
  const source = sansCode(html);
  const re = /<(\/?)([a-zA-Z][\w:-]*)(?=[\s/>])((?:[^>"']|"[^"]*"|'[^']*')*)>/g;
  const tous = [];
  const pile = [];
  const dernier = new Map(); // parent → son dernier enfant élément vu
  for (const m of source.matchAll(re)) {
    const nom = m[2].toLowerCase();
    if (m[1]) {
      const k = pile.map((e) => e.nom).lastIndexOf(nom);
      if (k >= 0) for (const e of pile.splice(k)) e.fin = m.index + m[0].length;
      continue;
    }
    const attrs = attributs(m[3]);
    const parent = pile.at(-1) ?? null;
    const precedent = dernier.get(parent) ?? null;
    const el = {
      nom,
      attrs,
      classes: (attrs.class ?? '').split(/\s+/).filter(Boolean),
      parent,
      ancetres: [...pile].reverse(),
      precedent,
      rang: precedent ? precedent.rang + 1 : 1,
      debut: m.index,
      fin: null,
      texte: () => source.slice(el.debut, el.fin ?? undefined).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim(),
    };
    tous.push(el);
    dernier.set(parent, el);
    if (VIDES.has(nom) || /\/\s*$/.test(m[3])) el.fin = m.index + m[0].length;
    else pile.push(el);
  }
  return tous;
}

/**
 * Les lignes d'un texte Markdown hors des blocs de code, pour les contrôles
 * qui lisent titres et tableaux (registre/0128) : { hors: [{ ligne, n }],
 * blocOuvert }. Les lignes de clôture ne sont pas rendues ; n compte depuis 1 ;
 * blocOuvert est la ligne qui ouvre un bloc jamais refermé, ou null.
 * Clôtures comme au rendu Markdown (registre/0133) : trois ` ou trois ~ ou
 * plus ouvrent un bloc (après des `, la langue ne contient pas de `) ; dans le
 * bloc, seule ferme une ligne du même caractère, au moins aussi longue, suivie
 * d'espaces ou de tabulations seuls (« ```sh » n'y ferme rien). Écart accepté
 * avec le rendu : une clôture indentée n'en est pas une.
 */
export function horsBlocsDeCode(texte) {
  const hors = [];
  let ouvert = null; // { marque, n }
  texte.split(/\r?\n/).forEach((ligne, i) => {
    const m = ligne.match(/^(`{3,}|~{3,})(.*)$/);
    if (ouvert) {
      if (m && m[1][0] === ouvert.marque[0] && m[1].length >= ouvert.marque.length && /^[ \t]*$/.test(m[2])) ouvert = null;
      return;
    }
    if (m && !(m[1][0] === '`' && m[2].includes('`'))) {
      ouvert = { marque: m[1], n: i + 1 };
      return;
    }
    hors.push({ ligne, n: i + 1 });
  });
  return { hors, blocOuvert: ouvert ? ouvert.n : null };
}

/**
 * Tirage pseudo-aléatoire reproductible pour les contrôles de masse
 * (mulberry32) : même graine, même suite de nombres dans [0, 1[
 * (registre/0128).
 */
export function mulberry32(graine) {
  let a = graine;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

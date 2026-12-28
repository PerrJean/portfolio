// Test — Le poids servi de chaque page, dans un vrai navigateur (registre/0132).
// Plafond : 350 000 octets par page du portfolio, page entière (tout ce que
// Chromium charge quand on la fait défiler jusqu'en bas, images différées
// comprises ; une image d'un <details> fermé n'est pas chargée, donc pas
// comptée). Au-delà de 80 %, le test reste vert et le dit en diagnostic.
// Poids d'un fichier : gzip niveau 9 pour le texte, taille brute pour les
// binaires (images, polices), comme les sert GitHub Pages. Les 21 pages du
// gabarit (pagesHtml()), sans la démo de usecase/ (tranché de registre/0132),
// à 375 × 812 et à 1280 × 800, en parallèle. Le test attend des conditions
// (chaque image rendue chargée, polices prêtes), jamais une durée.

import { describe, test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { gzipSync } from 'node:zlib';
import { chromium } from 'playwright';
import { DIST, exigerDist, pagesHtml, fichiersDuSite, liste } from './outils.mjs';
import { servir, fichierDemande } from './serveur.mjs';

const PLAFOND = 350_000; // octets par page (registre/0132, tranché 4)
const ALERTE = 0.8; // part du plafond au-delà de laquelle un message s'affiche

const LARGEURS = [
  { nom: '375 × 812', viewport: { width: 375, height: 812 } },
  { nom: '1280 × 800', viewport: { width: 1280, height: 800 } },
];
const TEXTE = /\.(html|css|m?js|svg|json|xml|txt)$/i;
const PARALLELE = 4; // pages ouvertes à la fois, par largeur

const tailles = new Map();
/** Le poids servi d'un fichier : gzip 9 pour le texte, brut sinon. */
function poidsServi(fichier) {
  if (!tailles.has(fichier)) {
    const octets = readFileSync(fichier);
    tailles.set(fichier, TEXTE.test(fichier) ? gzipSync(octets, { level: 9 }).length : octets.length);
  }
  return tailles.get(fichier);
}

const url = (rel) => '/' + rel.replace(/(^|\/)index\.html$/, '$1');
const nomDe = (fichier) => relative(DIST, fichier).split(sep).join('/');

/** Les images rendues hors d'un <details> fermé (dans la page). */
const IMAGES_RENDUES = () =>
  [...document.images].filter((i) => i.getClientRects().length > 0 && !i.closest('details:not([open])'));

/** Fait défiler jusqu'en bas, d'un demi-écran par rendu, puis attend que chaque
 *  image rendue hors d'un <details> fermé soit chargée (ou en échec) et les
 *  polices prêtes. Rend l'adresse de chaque image rendue. Une image qui ne se
 *  charge jamais fait échouer l'attente (délai de playwright) : l'erreur
 *  nomme alors la page, la largeur et ces images. */
async function chargerEntiere(page, ici) {
  await page.evaluate(async () => {
    const cadre = () => new Promise((ok) => requestAnimationFrame(() => ok()));
    for (let y = 0; y < document.documentElement.scrollHeight; y += window.innerHeight / 2) {
      window.scrollTo(0, y);
      await cadre();
    }
    window.scrollTo(0, document.documentElement.scrollHeight);
    await cadre();
  });
  const rendues = `(${IMAGES_RENDUES})()`;
  try {
    await page.waitForFunction(`${rendues}.every((i) => i.complete)`);
  } catch (erreur) {
    const enAttente = await page.evaluate(`${rendues}.filter((i) => !i.complete).map((i) => (i.currentSrc || i.src).replace(location.origin, ''))`);
    throw new Error(`${ici} : images rendues jamais chargées : ${enAttente.join(', ')} (${erreur.message.split('\n')[0]})`);
  }
  await page.evaluate(() => document.fonts.ready.then(() => true));
  return page.evaluate(`${rendues}.map((i) => i.currentSrc || i.src)`);
}

/** Garde de la collecte : les images rendues (adresses absolues) qu'aucune demande
 *  notée ne couvre, en chemins du site. Le fragment (« #… ») ne part pas avec la
 *  requête : il est retiré avant la comparaison. Les adresses hors du site (data:) sont écartées. */
function oublieesDe(images, demandes, base) {
  return images
    .map((a) => a.split('#')[0])
    .filter((a) => a.startsWith(base) && !demandes.has(a))
    .map((a) => a.slice(base.length));
}

/** Mesure une page : { poids, fichiers: [[nom, octets]], manquants: [adresse], oubliees: [adresse] }. */
async function mesurer(contexte, base, rel, largeur) {
  const page = await contexte.newPage();
  // Chaque demande est notée dès qu'elle part ; son poids se lit sur le disque,
  // pas sur le transfert : attendre la fin des transferts n'ajoute rien.
  const demandes = new Set();
  page.on('request', (r) => r.url().startsWith(base) && demandes.add(r.url()));
  await page.goto(base + url(rel), { waitUntil: 'load' });
  const images = await chargerEntiere(page, `${rel} (${largeur})`);
  await page.close();
  const oubliees = oublieesDe(images, demandes, base);
  const fichiers = new Map();
  const manquants = [];
  for (const adresse of demandes) {
    const { fichier } = fichierDemande(DIST, adresse.slice(base.length));
    if (fichier) fichiers.set(nomDe(fichier), poidsServi(fichier));
    else manquants.push(adresse.slice(base.length));
  }
  const poids = [...fichiers.values()].reduce((s, n) => s + n, 0);
  return { poids, fichiers: [...fichiers].sort((a, b) => b[1] - a[1]), manquants, oubliees };
}

/** Les fautes et les alertes d'une mesure, en phrases. */
function juger(rel, largeur, { poids, fichiers, manquants, oubliees }) {
  const fautes = [];
  const alertes = [];
  for (const m of manquants) fautes.push(`${rel} (${largeur}) : ${m} demandé, aucun fichier ne lui répond`);
  for (const o of oubliees) fautes.push(`${rel} (${largeur}) : image ${o} rendue, absente des requêtes comptées`);
  const part = Math.round((poids / PLAFOND) * 100);
  if (poids > PLAFOND) {
    const lourds = fichiers.slice(0, 3).map(([n, o]) => `${n} ${o}`).join(', ');
    fautes.push(`${rel} (${largeur}) : ${poids} octets, plafond ${PLAFOND} (${part} %) ; les plus lourds : ${lourds}`);
  } else if (poids > PLAFOND * ALERTE) alertes.push(`${rel} (${largeur}) : ${poids} octets, ${part} % du plafond de ${PLAFOND}`);
  return { fautes, alertes };
}

describe('poids servi (registre/0132) : les règles du compte', () => {
  const mesure = (poids, manquants = [], oubliees = []) => ({ poids, fichiers: [['a.webp', poids]], manquants, oubliees });
  test('plafond et alerte : bornes comprises', () => {
    assert.deepEqual(juger('p', 'l', mesure(PLAFOND)).fautes, []);
    assert.equal(juger('p', 'l', mesure(PLAFOND + 1)).fautes.length, 1);
    assert.deepEqual(juger('p', 'l', mesure(PLAFOND * ALERTE)).alertes, []);
    assert.equal(juger('p', 'l', mesure(PLAFOND * ALERTE + 1)).alertes.length, 1);
    assert.deepEqual(juger('p', 'l', mesure(PLAFOND + 1)).alertes, [], 'au-delà du plafond : une faute, pas une alerte');
  });
  test('une image rendue absente des requêtes comptées est une faute, même dans une page légère', () => {
    assert.equal(juger('p', 'l', mesure(1, [], ['/captures/x.webp'])).fautes.length, 1);
  });
  test('garde de la collecte : fragment retiré, hors site écarté, image non demandée signalée', () => {
    const base = 'http://127.0.0.1:1';
    const demandes = new Set([`${base}/a.webp`, `${base}/b.webp?v=1`]);
    const images = [`${base}/a.webp#x`, `${base}/b.webp?v=1`, 'data:image/png;base64,AAAA', `${base}/c.webp`];
    assert.deepEqual(oublieesDe(images, demandes, base), ['/c.webp']);
  });
  test('deux largeurs : téléphone et bureau', () => {
    assert.deepEqual(LARGEURS.map((l) => l.viewport.width), [375, 1280]);
  });
  test('une ressource demandée sans fichier est une faute, même dans une page légère', () => {
    assert.equal(juger('p', 'l', mesure(1, ['/captures/x.webp'])).fautes.length, 1);
  });
  test('le texte compte compressé, les binaires bruts', () => {
    exigerDist();
    const html = join(DIST, 'index.html');
    assert.equal(poidsServi(html), gzipSync(readFileSync(html), { level: 9 }).length);
    assert.ok(poidsServi(html) < statSync(html).size);
    const binaire = fichiersDuSite().find((f) => /\.(webp|png|jpg|woff2)$/.test(f));
    assert.ok(binaire, 'aucun binaire dans le site construit');
    assert.equal(poidsServi(join(DIST, binaire)), statSync(join(DIST, binaire)).size);
  });
});

describe('poids servi (registre/0132) : chaque page du portfolio, page entière, dans Chromium', () => {
  let serveur;
  let navigateur;
  let base;
  before(async () => {
    exigerDist();
    serveur = await servir(DIST);
    base = `http://127.0.0.1:${serveur.address().port}`;
    navigateur = await chromium.launch();
  });
  after(async () => {
    await navigateur?.close();
    serveur?.close();
  });

  for (const { nom, viewport } of LARGEURS) {
    test(`${PLAFOND} octets au plus par page, à ${nom}`, async (t) => {
      const pages = pagesHtml();
      assert.ok(pages.length > 0, 'aucune page à mesurer');
      const contexte = await navigateur.newContext({ viewport, reducedMotion: 'reduce' });
      const fautes = [];
      const mesurees = [];
      try {
        const file = [...pages];
        const ouvrier = async () => {
          for (let rel = file.shift(); rel !== undefined; rel = file.shift()) {
            const jugement = juger(rel, nom, await mesurer(contexte, base, rel, nom));
            mesurees.push(rel);
            fautes.push(...jugement.fautes);
            for (const a of jugement.alertes) t.diagnostic(`alerte à 80 % : ${a}`);
          }
        };
        await Promise.all(Array.from({ length: PARALLELE }, ouvrier));
      } finally {
        await contexte.close();
      }
      assert.deepEqual(mesurees.sort(), [...pages].sort(), 'chaque page est mesurée, une fois');
      assert.equal(
        fautes.length,
        0,
        `Pages trop lourdes ou ressources absentes :\n${liste(fautes)}\n` +
          'Allège les images (WebP sans perte pour une capture, registre/0132) ou range une image lourde dans un <details>.',
      );
    });
  }
});

// Pas de titre en double sous un même parent dans les fichiers fusionnés en
// union (.gitattributes : merge=union ; registre/0126, registre/0128). Une
// fusion en union peut recopier une section entière sans conflit : ce test est
// la garde qui va avec l'union. Ne demande pas le site construit.
//
// Règles (modèle vibe-coding 4.4, plus les cas de registre/0128) : titre =
// ligne en « # » (niveau = nombre de #, indentée : pas un titre) ; les blocs
// de code se lisent comme au rendu Markdown (horsBlocsDeCode, tests/outils.mjs,
// registre/0133) ; un bloc non refermé fait échouer ; double = même titre sous
// le même parent.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { RACINE, horsBlocsDeCode, mulberry32 } from './outils.mjs';

/** Les titres en double d'un texte : { doubles: [{ titre, parent, lignes }], blocOuvert }. */
function titresEnDouble(texte) {
  const doubles = [];
  const vus = new Map();
  let pile = [];
  const { hors, blocOuvert } = horsBlocsDeCode(texte);
  for (const { ligne: brut, n } of hors) {
    if (!/^#+ /.test(brut)) continue;
    const titre = brut.trimEnd();
    const niveau = titre.indexOf(' ');
    const parents = pile.filter((p) => p.niveau < niveau);
    const cle = `${parents.map((p) => p.titre).join('\n')}\n>${titre}`;
    if (vus.has(cle)) doubles.push({ titre, parent: parents.at(-1)?.titre ?? '', lignes: [vus.get(cle), n] });
    else vus.set(cle, n);
    pile = [...parents, { niveau, titre }];
  }
  return { doubles, blocOuvert };
}

/** Les fichiers dont git rend merge=union (lecture, pas une règle). */
function fichiersEnUnion() {
  const suivis = execFileSync('git', ['ls-files', '-z'], { cwd: RACINE, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  const sortie = execFileSync('git', ['check-attr', '-z', '--stdin', 'merge'], { cwd: RACINE, encoding: 'utf8', input: suivis, maxBuffer: 64 * 1024 * 1024 });
  const champs = sortie.split('\0');
  const union = [];
  for (let i = 0; i + 2 < champs.length; i += 3) if (champs[i + 2] === 'union') union.push(champs[i]);
  return union;
}

const messageDouble = (fichier, d) =>
  d.lignes.slice(1).map((l) => `${fichier}:${l} : « ${d.titre} » sous « ${d.parent} », déjà ligne ${d.lignes[0]} : `
    + 'une fusion en union a recopié la section ; garder un seul exemplaire (réunir les contenus), supprimer l\'autre.');

/** Gardes : liste non vide, avec les deux fichiers connus, chacun sur le disque. */
function fautesGarde(fichiers, existe) {
  const fautes = [];
  if (fichiers.length === 0) fautes.push('aucun fichier en union : .gitattributes mal lu');
  for (const f of ['PASSATION.md', 'JOURNAL_METHODE.md']) if (!fichiers.includes(f)) fautes.push(`${f} n'est plus en union`);
  for (const f of fichiers) if (!existe(f)) fautes.push(`${f} : en union mais absent du disque`);
  return fautes;
}

const un = (texte) => titresEnDouble(texte).doubles;
const dbl = (texte) => un(texte).map((d) => [d.titre, d.lignes]);

test('même titre sous le même parent : un double, premier exemplaire d\'abord', () => {
  assert.deepEqual(dbl('# P\n## X\ntexte\n## X\n'), [['## X', [2, 4]]]);
  assert.match(String(un('# P\n## X\n## X')[0]?.parent), /# P/);
});

test('trois exemplaires : deux doubles, chacun renvoyé au premier exemplaire', () => {
  assert.deepEqual(dbl('# A\n## X\n## X\n## X\n'), [['## X', [2, 3]], ['## X', [2, 4]]]);
});

test('même titre sous deux parents : permis', () => {
  assert.deepEqual(dbl('# A\n## X\n# B\n## X\n'), []);
});

test('un titre retire ceux de son niveau et plus profonds du parent', () => {
  assert.deepEqual(dbl('# A\n## X\n### Y\n## Z\n### Y\n'), []);
  assert.deepEqual(dbl('# A\n## X\n### Y\n## X\n### Y\n'), [['## X', [2, 4]], ['### Y', [3, 5]]]);
});

test('une clôture ``` ouvre un bloc dont les titres ne comptent pas', () => {
  assert.deepEqual(dbl('# A\n## X\n```\n## X\n```\n## X\n'), [['## X', [2, 6]]]);
});

test('CRLF : même verdict que LF', () => {
  const lf = '# A\n## X\n## X\n';
  assert.deepEqual(dbl(lf), [['## X', [2, 3]]]);
  assert.deepEqual(un(lf.replace(/\n/g, '\r\n')), un(lf));
});

test('espaces en fin de titre : retirées, le double se voit', () => {
  assert.deepEqual(dbl('# A\n## X  \n## X\n'), [['## X', [2, 3]]]);
});

test('~~~ est une clôture aussi, refermée par ~~~', () => {
  assert.deepEqual(dbl('# A\n## X\n~~~\n## X\n~~~\n## X\n'), [['## X', [2, 6]]]);
});

test('``` n\'est refermée que par ```, pas par ~~~', () => {
  assert.deepEqual(dbl('```\n~~~\n## X\n```\n## X\n## X\n'), [['## X', [5, 6]]]);
});

test('~~~ n\'est refermée que par ~~~, pas par ```', () => {
  assert.deepEqual(dbl('~~~\n```\n## X\n~~~\n## X\n## X\n'), [['## X', [5, 6]]]);
});

// Clôtures comme au rendu Markdown (registre/0133) : une fermeture est du même
// caractère que l'ouverture, au moins aussi longue, suivie d'espaces seuls.
test('```sh dans un bloc ouvert ne le ferme pas', () => {
  assert.deepEqual(dbl('# A\n## X\n```\n```sh\n## X\n```\n## X\n'), [['## X', [2, 7]]]);
});

test('```sh hors bloc ouvre un bloc', () => {
  assert.deepEqual(dbl('# A\n## X\n```sh\n## X\n```\n## X\n'), [['## X', [2, 6]]]);
});

test('```` n\'est fermée ni par ``` ni par ```sh, mais par `````', () => {
  const texte = '# A\n## X\n````\n```\n## X\n```sh\n## X\n`````\n## X\n';
  assert.deepEqual(titresEnDouble(texte), { doubles: [{ titre: '## X', parent: '# A', lignes: [2, 9] }], blocOuvert: null });
});

test('~~~~ n\'est fermée que par quatre ~ ou plus', () => {
  assert.equal(titresEnDouble('~~~~\n~~~\n').blocOuvert, 1);
  assert.equal(titresEnDouble('~~~~\n~~~~~\n').blocOuvert, null);
});

test('``` suivi d\'espaces ou d\'une tabulation ferme le bloc', () => {
  assert.equal(titresEnDouble('```\n## X\n```  \n').blocOuvert, null);
  assert.equal(titresEnDouble('```\n## X\n```\t\n').blocOuvert, null);
});

test('```a`b n\'ouvre pas de bloc : ses titres comptent', () => {
  assert.deepEqual(dbl('# A\n## X\n```a`b\n## X\n'), [['## X', [2, 4]]]);
  assert.equal(titresEnDouble('# A\n```a`b\n').blocOuvert, null);
});

test('~~~ ouvre un bloc même avec un ` dans sa langue', () => {
  assert.equal(titresEnDouble('~~~a`b\n## X\n').blocOuvert, 1);
});

test('clôture indentée : pas une clôture, écart au rendu accepté', () => {
  assert.equal(titresEnDouble(' ```\n## X\n').blocOuvert, null);
  assert.equal(titresEnDouble('```\n ```\n').blocOuvert, 1);
});

test('bloc non refermé en fin de fichier : la ligne de la clôture est rendue', () => {
  assert.equal(titresEnDouble('# A\n```\n## X\n').blocOuvert, 2);
  assert.equal(titresEnDouble('# A\n~~~\ntexte').blocOuvert, 2);
});

test('bloc refermé : pas de bloc ouvert', () => {
  assert.equal(titresEnDouble('# A\n```\n## X\n```\n').blocOuvert, null);
});

test('titre indenté : pas un titre, comme au modèle', () => {
  assert.deepEqual(dbl('## X\n ## X\n## X\n'), [['## X', [1, 3]]]);
});

test('plus de six # : titre de ce niveau', () => {
  assert.deepEqual(dbl('# A\n####### X\n####### X\n'), [['####### X', [2, 3]]]);
});

test('le message nomme le fichier, la ligne de la copie, le parent et le premier exemplaire', () => {
  const [m] = messageDouble('PASSATION.md', { titre: '## X', parent: '# Passation', lignes: [36, 52] });
  assert.match(m, /^PASSATION\.md:52 : « ## X » sous « # Passation », déjà ligne 36 : une fusion en union a recopié la section/);
});

test('garde : liste vide refusée', () => {
  assert.notDeepEqual(fautesGarde([], () => true), []);
});

test('garde : liste vide, la faute dit que .gitattributes est mal lu', () => {
  assert.ok(fautesGarde([], () => true).some((f) => f.includes('.gitattributes mal lu')));
});

test('garde : PASSATION.md ou JOURNAL_METHODE.md absents de la liste refusés', () => {
  assert.equal(fautesGarde(['JOURNAL_METHODE.md'], () => true).length, 1);
  assert.equal(fautesGarde(['PASSATION.md'], () => true).length, 1);
});

test('garde : fichier en union absent du disque refusé', () => {
  assert.equal(fautesGarde(['PASSATION.md', 'JOURNAL_METHODE.md', 'X.md'], (f) => f !== 'X.md').length, 1);
  assert.deepEqual(fautesGarde(['PASSATION.md', 'JOURNAL_METHODE.md'], () => true), []);
});

/** Fautes de titres des fichiers lus : doubles et bloc ouvert (lire : fichier → texte). */
function fautesTitres(fichiers, lire) {
  const fautes = [];
  for (const f of fichiers) {
    const { doubles, blocOuvert } = titresEnDouble(lire(f));
    for (const d of doubles) fautes.push(...messageDouble(f, d));
    if (blocOuvert) fautes.push(`${f}:${blocOuvert} : bloc de code jamais refermé, les titres qui suivent échappent au contrôle`);
  }
  return fautes;
}

test('contrôle des titres : un double et un bloc ouvert font chacun une faute', () => {
  const textes = { 'A.md': '# A\n```\n', 'B.md': '# B\n## X\n## X\n', 'C.md': '# C\n## X\n' };
  const fautes = fautesTitres(Object.keys(textes), (f) => textes[f]);
  assert.equal(fautes.length, 2);
  assert.match(fautes[0], /^A\.md:2 : bloc de code jamais refermé/);
  assert.match(fautes[1], /^B\.md:3 : « ## X »/);
});

/** Fautes de l'union : gardes, puis titres des fichiers présents. */
const fautesUnion = (union, existe, lire) => [...fautesGarde(union, existe), ...fautesTitres(union.filter(existe), lire)];

test('contrôle de l\'union : garde et titres de chaque fichier présent, absent jamais lu', () => {
  const textes = { 'X.md': '# X\n## A\n## A\n', 'PASSATION.md': '# P\n## B\n## B\n' };
  const lire = (f) => { if (!(f in textes)) throw new Error(`${f} lu`); return textes[f]; };
  const fautes = fautesUnion(['X.md', 'PASSATION.md', 'Absent.md'], (f) => f in textes, lire);
  assert.deepEqual(fautes.map((f) => f.split(' ')[0]), ['JOURNAL_METHODE.md', 'Absent.md', 'X.md:3', 'PASSATION.md:3']);
});

test('les fichiers en union du dépôt n\'ont aucun titre en double ni bloc ouvert', () => {
  const fautes = fautesUnion(fichiersEnUnion(), (f) => existsSync(join(RACINE, f)), (f) => readFileSync(join(RACINE, f), 'utf8'));
  assert.deepEqual(fautes, [], `\n${fautes.join('\n')}`);
});

// Contrôle de masse : documents tirés (mulberry32, graine 128), 500 cas.
const MOTS = ['Fait', 'Reste', 'Décisions', 'Bloc', 'Mesures'];

/** Un document sans double : lignes, et pour chaque titre sa ligne, son niveau, son parent. */
function documentTire(a) {
  const entier = (n) => Math.floor(a() * n);
  const lignes = [], titres = [], vus = new Set();
  let pile = [];
  for (let k = 5 + entier(20); k > 0; k--) {
    const niveau = 1 + entier(7);
    const ligne = `${'#'.repeat(niveau)} ${MOTS[entier(MOTS.length)]}`;
    const parents = pile.filter((p) => p.niveau < niveau);
    const cle = `${parents.map((p) => p.ligne).join('/')}>${ligne}`;
    if (vus.has(cle)) continue;
    vus.add(cle);
    pile = [...parents, { niveau, ligne }];
    titres.push({ i: lignes.length, niveau, ligne, parent: parents.at(-1)?.ligne ?? '' });
    lignes.push(ligne + (a() < 0.2 ? '  ' : ''));
    for (let j = entier(3); j > 0; j--) lignes.push('texte');
    if (a() < 0.3) {
      const cloture = a() < 0.5 ? '```' : '~~~';
      lignes.push(cloture, '# commentaire', ligne, cloture === '```' ? '~~~' : '```', cloture);
    }
  }
  return { lignes, titres };
}

test('masse : 500 documents tirés n\'ont aucun double ni bloc ouvert', () => {
  const a = mulberry32(128);
  for (let n = 0; n < 500; n++) {
    const { lignes } = documentTire(a);
    const texte = lignes.join(a() < 0.5 ? '\n' : '\r\n') + '\n';
    assert.deepEqual(titresEnDouble(texte), { doubles: [], blocOuvert: null }, `cas ${n}`);
  }
});

test('masse : une section feuille recopiée après elle-même fait un double, aux lignes et sous le parent prévus', () => {
  const a = mulberry32(128);
  for (let n = 0; n < 500; n++) {
    const { lignes, titres } = documentTire(a);
    const feuilles = titres.filter((t, j) => !titres[j + 1] || titres[j + 1].niveau <= t.niveau);
    const t = feuilles[Math.floor(a() * feuilles.length)];
    const j = titres.indexOf(t);
    const fin = titres[j + 1]?.i ?? lignes.length;
    const copie = [...lignes.slice(0, fin), ...lignes.slice(t.i, fin), ...lignes.slice(fin)];
    const { doubles, blocOuvert } = titresEnDouble(copie.join(a() < 0.5 ? '\n' : '\r\n') + '\n');
    assert.equal(blocOuvert, null, `cas ${n}`);
    assert.equal(doubles.length, 1, `cas ${n} : ${JSON.stringify(doubles)}`);
    assert.equal(doubles[0].titre, t.ligne, `cas ${n}`);
    assert.deepEqual(doubles[0].lignes, [t.i + 1, fin + 1], `cas ${n}`);
    if (t.parent) assert.ok(String(doubles[0].parent).includes(t.parent), `cas ${n} : parent`);
  }
});

// Contrôle de masse des clôtures (registre/0133) : textes faits de lignes de
// clôture variées (mulberry32, graine 133), 3 000 cas, comparés à une version
// naïve de la règle, sans expression régulière.
function horsBlocsNaif(lignes) {
  const hors = [];
  let ouvert = null;
  lignes.forEach((l, i) => {
    const c = l[0];
    let k = 0;
    if (c === '`' || c === '~') while (l[k] === c) k++;
    const reste = l.slice(k);
    if (ouvert) {
      if (k >= 3 && c === ouvert.c && k >= ouvert.k && [...reste].every((x) => x === ' ' || x === '\t')) ouvert = null;
      return;
    }
    if (k >= 3 && !(c === '`' && reste.includes('`'))) {
      ouvert = { c, k, n: i + 1 };
      return;
    }
    hors.push(i + 1);
  });
  return { hors, blocOuvert: ouvert ? ouvert.n : null };
}

test('masse : 3 000 textes de clôtures tirés, même découpage que la version naïve', () => {
  const a = mulberry32(133);
  const entier = (n) => Math.floor(a() * n);
  const SUITES = ['', '', 'sh', ' ', '\t', '  ', 'a`b', ' x', '`', '~', 'sh ', '\u00a0'];
  for (let n = 0; n < 3000; n++) {
    const lignes = [];
    for (let k = 1 + entier(12); k > 0; k--) {
      const r = a();
      if (r < 0.15) lignes.push(['texte', '## X', ' ```', ''][entier(4)]);
      else lignes.push((a() < 0.5 ? '`' : '~').repeat(2 + entier(4)) + SUITES[entier(SUITES.length)]);
    }
    const attendu = horsBlocsNaif(lignes);
    const { hors, blocOuvert } = horsBlocsDeCode(lignes.join(a() < 0.5 ? '\n' : '\r\n'));
    assert.deepEqual({ hors: hors.map((h) => h.n), blocOuvert }, attendu, `cas ${n} : ${JSON.stringify(lignes)}`);
    assert.deepEqual(hors.map((h) => h.ligne), attendu.hors.map((i) => lignes[i - 1]), `cas ${n} : lignes rendues`);
  }
});

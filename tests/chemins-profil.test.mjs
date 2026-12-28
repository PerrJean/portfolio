// Aucun chemin absolu de profil Windows dans les fichiers suivis : le dépôt est
// public (registre/0134). Écrire `~\…` pour le profil, ou décrire en mots.
// Formes refusées, quel que soit le nom, nom court en ~1 compris :
// C:\Users\<nom> (barres \ ou /, simples ou doublées), /c/Users/<nom> et
// /mnt/c/Users/<nom> (Git Bash, WSL), C--Users-<nom> (dossiers de l'agent).
// Exception nommée : un nom qui commence par <, %, $ ou { est un modèle
// (<nom>, %USERNAME%, $env:USERNAME, {user}), pas un nom.
// Lecture en octets (latin1) de chaque fichier suivi présent sur le disque,
// binaires compris : .gitattributes (fins de ligne, binary) n'y change rien.
// Limite : un texte en UTF-16 n'est pas lu comme tel ; le dépôt n'en a pas.
// Les cas se bâtissent par morceaux : ce fichier ne doit pas se refuser.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { RACINE, fichiersSuivis, liste, mulberry32 } from './outils.mjs';

const NOM = String.raw`[^\s\\/<%$\{]`; // premier caractère d'un nom ; <, %, $ et { ouvrent un modèle
const MOTIF = String.raw`[a-z]:[\\/]+users[\\/]+${NOM}|(?<![\w.~/-])/(?:mnt/)?[a-z]/users/${NOM}|[a-z]--users-${NOM}`;
const PROFIL = new RegExp(MOTIF, 'gi');
const EN = new RegExp(MOTIF, 'iy'); // collé à une position : le contrôle de masse juge chaque début

/** Les chemins de profil d'un texte : [{ ligne, forme }], la forme sans le nom. */
function cheminsDeProfil(texte) {
  return [...texte.matchAll(PROFIL)].map((m) => ({
    ligne: texte.slice(0, m.index).split('\n').length,
    forme: `${m[0].slice(0, -1)}…`,
  }));
}

/** Les fautes d'un fichier lu en octets ; latin1 garde chaque octet, binaires compris. */
const fautesDuFichier = (rel, octets) =>
  cheminsDeProfil(octets.toString('latin1')).map(({ ligne, forme }) => `${rel}:${ligne} : ${forme}`);

test('aucun fichier suivi ne contient de chemin absolu de profil', () => {
  const suivis = fichiersSuivis(), fautes = [];
  let lus = 0, absents = 0, binaires = 0;
  for (const rel of suivis) {
    const complet = join(RACINE, rel);
    if (!existsSync(complet) || !statSync(complet).isFile()) { absents++; continue; }
    const octets = readFileSync(complet);
    if (Buffer.isBuffer(octets) && octets.includes(0)) binaires++;
    fautes.push(...fautesDuFichier(rel, octets));
    lus++;
  }
  // La lecture elle-même : chaque fichier suivi lu ou absent, et des binaires lus en octets.
  const attendus = fichiersSuivis().length;
  assert.ok(lus + absents === attendus && binaires > 0, `${lus} lus (${binaires} binaires), ${absents} absents, ${attendus} suivis`);
  assert.equal(fautes.length, 0, `Chemins de profil (registre/0134), à écrire ~\\… :\n${liste(fautes)}`);
});

const U = ['Us', 'ers'].join(''); // morceaux : jamais un chemin entier dans ce fichier
const REFUSES = [
  ['C:', U, 'Nom', 'x'].join('\\'), ['c:', U.toLowerCase(), 'nom'].join('/'), ['C:', U, 'Nom Prenom'].join('\\\\'),
  `/c/${U}/nom`, `(/mnt/c/${U}/nom)`, `C--${U}-Nom-Prenom-Projet`, ['C:', U, 'NOMPRE~1', 'AppData'].join('/'),
  `fin de ligne ${['C:', U, 'Nom'].join('\\')}\nPrenom\\Portfolio`,
];
const PERMIS = [
  '~\\Portfolio\\.claude', ['C:', U, '<nom>'].join('\\'), ['C:', U, '%USERNAME%'].join('\\'),
  ['C:', U, '$env:USERNAME'].join('\\'), `/c/${U}/{user}`, 'C:\\Program Files\\Git', 'git diff HEAD~1',
  `https://exemple.org/a/${U}/nom`, `C:\\${U}`,
];

test('le motif refuse chaque forme et laisse les modèles', () => {
  for (const t of REFUSES) assert.equal(cheminsDeProfil(t).length, 1, `non vu : ${t}`);
  for (const t of PERMIS) assert.deepEqual(cheminsDeProfil(t), [], `refusé à tort : ${t}`);
  assert.equal(cheminsDeProfil(`a\n\n${REFUSES[0]}`)[0].ligne, 3);
  const binaire = Buffer.concat([Buffer.from([0x89, 0, 0xff]), Buffer.from(REFUSES[0], 'latin1')]);
  assert.equal(fautesDuFichier('x.png', binaire).length, 1, 'chemin non vu dans des octets');
});

// Les blancs de \s en JavaScript, écrits un à un.
const BLANCS = '\t\n\v\f\r \u00a0\u1680\u2000\u2001\u2002\u2003\u2004\u2005\u2006\u2007\u2008\u2009\u200a\u2028\u2029\u202f\u205f\u3000\ufeff';

/** Version naïve, sans expression régulière : vrai si un chemin de profil commence en i. */
function naif(t, i) {
  const bas = t.toLowerCase(), lettre = (c) => c >= 'a' && c <= 'z', sep = (c) => c === '\\' || c === '/';
  const nom = (c) => c !== undefined && !BLANCS.includes(c) && !'\\/<%${'.includes(c);
  const apres = (j, mot) => (bas.startsWith(mot, j) ? j + mot.length : -1);
  if (lettre(bas[i]) && t[i + 1] === ':' && sep(t[i + 2])) {
    let j = i + 2; while (sep(t[j])) j++;
    j = apres(j, 'users'); if (j < 0 || !sep(t[j])) return false;
    while (sep(t[j])) j++; return nom(t[j]);
  }
  if (t[i] === '/' && !(i > 0 && (lettre(bas[i - 1]) || (t[i - 1] >= '0' && t[i - 1] <= '9') || '_.~/-'.includes(t[i - 1])))) {
    let j = bas.startsWith('mnt/', i + 1) ? i + 5 : i + 1;
    return lettre(bas[j]) && t[j + 1] === '/' && (j = apres(j + 2, 'users/')) > 0 && nom(t[j]);
  }
  return lettre(bas[i]) && (i = apres(i + 1, '--users-')) > 0 && nom(t[i]);
}

test('masse : 4 000 textes tirés, motif et version naïve d’accord à chaque position', () => {
  const hasard = mulberry32(134);
  const morceaux = ['C:', 'c:', '\\', '/', '\\\\', U, 'users', '-', '--', 'mnt', 'c', 'x', 'N', '~1', '<', '%', '$', '{', ' ',
    '\n', '\u00a0', '`', '.', '_', '7', `C:\\${U}\\`, `c:/${U}/`, `/c/${U}/`, `/mnt/c/${U}/`, `C--${U}-`];
  let debuts = 0;
  for (let k = 0; k < 4000; k++) {
    let t = ''; for (let n = 1 + Math.floor(hasard() * 12); n > 0; n--) t += morceaux[Math.floor(hasard() * morceaux.length)];
    for (let i = 0; i < t.length; i++) {
      EN.lastIndex = i;
      const vu = EN.test(t);
      assert.equal(vu, naif(t, i), `désaccord en ${i} sur ${JSON.stringify(t)}`);
      if (vu) debuts++;
    }
  }
  assert.ok(debuts >= 1000, `trop peu de chemins tirés : ${debuts}`);
});

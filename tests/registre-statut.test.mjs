// Chaque fiche du registre écrit son statut (registre/0000 : « toujours
// écrit, jamais déduit » ; registre/0110). Ne demande pas le site construit.
//
// Fiches lues : registre/NNNN-*.md, sauf 0000 (la convention elle-même).
// Le statut se lit dans le premier tableau de la fiche, colonne « statut »,
// accents graves retirés. Valeurs permises : ouvert, en cours, gelé,
// clos AAAA-MM-JJ, écarté AAAA-MM-JJ, remplacé par NNNN (dont la fiche NNNN
// doit exister).

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { RACINE, horsBlocsDeCode, mulberry32 } from './outils.mjs';

const REGISTRE = join(RACINE, 'registre');
const STATUT = /^(ouvert|en cours|gelé|(clos|écarté) (\d{4}-\d{2}-\d{2})|remplacé par (\d{4}))$/;

/** Vrai si AAAA-MM-JJ est une date du calendrier (refuse 2026-13-45, 2026-02-31). */
const dateReelle = (d) => {
  const t = new Date(`${d}T00:00:00Z`);
  return !Number.isNaN(t.getTime()) && t.toISOString().startsWith(d);
};

const cellules = (ligne) => ligne.split('|').slice(1, -1).map((c) => c.trim());

/** Le premier tableau hors blocs de code : { colonnes } (Map nom → valeur) ou { refus }. */
function enTete(texte) {
  const hors = horsBlocsDeCode(texte).hors.map((h) => h.ligne);
  const debut = hors.findIndex((l) => l.startsWith('|'));
  if (debut < 0 || !hors[debut + 2]?.startsWith('|')) return { refus: 'pas de tableau en tête' };
  const net = (c) => c.replace(/`/g, '').trim();
  const valeurs = cellules(hors[debut + 2]);
  return { colonnes: new Map(cellules(hors[debut]).map((nom, i) => [net(nom), net(valeurs[i] ?? '')])) };
}

/** Le statut écrit dans le premier tableau, ou une raison de refus. */
function statutDe(texte) {
  const { refus, colonnes } = enTete(texte);
  if (refus) return { refus };
  if (!colonnes.has('statut')) return { refus: 'pas de colonne statut' };
  return { valeur: colonnes.get('statut') };
}

/** Le verdict sur le coût : sans objet, chiffré, vide, pas un nombre, pas de colonne. */
function coutDe(texte) {
  const { colonnes } = enTete(texte);
  if (!colonnes || colonnes.get('nature') !== 'chantier' || !(colonnes.get('statut') ?? '').startsWith('clos')) {
    return { verdict: 'sans objet', valeur: '' };
  }
  if (!colonnes.has('cout_reel')) return { verdict: 'pas de colonne', valeur: '' };
  const valeur = colonnes.get('cout_reel');
  if (valeur === '') return { verdict: 'vide', valeur };
  const lu = valeur.replace(/[\u00a0\u202f]/g, ' ');
  const nombre = /^[1-9]\d*$/.test(lu) || /^[1-9]\d{0,2}( \d{3})+$/.test(lu);
  return { verdict: nombre ? 'chiffré' : 'pas un nombre', valeur };
}
const FICHE = /^\d{4}-.+\.md$/;
const tous = readdirSync(REGISTRE);
const fiches = tous.filter((f) => FICHE.test(f) && !f.startsWith('0000')).sort();
const numeros = new Set(fiches.map((f) => f.slice(0, 4)));

test('le registre a des fiches, toutes nommées NNNN-titre.md', () => {
  assert.ok(fiches.length > 100, `${fiches.length} fiches seulement`);
  // Une fiche mal nommée échapperait sans bruit au contrôle du statut.
  assert.deepEqual(tous.filter((f) => !FICHE.test(f)), [], 'registre/0000 : un point = un fichier NNNN-titre.md');
});

test('chaque fiche du registre écrit un statut permis', () => {
  const fautes = [];
  for (const f of fiches) {
    const { refus, valeur } = statutDe(readFileSync(join(REGISTRE, f), 'utf8'));
    if (refus) { fautes.push(`${f} : ${refus}`); continue; }
    const m = STATUT.exec(valeur);
    if (!m) fautes.push(`${f} : statut « ${valeur} » hors des valeurs de registre/0000`);
    else if (m[3] && !dateReelle(m[3])) fautes.push(`${f} : date ${m[3]} impossible`);
    else if (m[4] && !numeros.has(m[4])) fautes.push(`${f} : remplacé par ${m[4]}, fiche absente`);
  }
  assert.deepEqual(fautes, [], `\n${fautes.join('\n')}`);
});

// ---- Coût des chantiers clos (registre/0128) ----------------------------
// Une fiche `chantier` close porte un `cout_reel` en nombre seul (registre/0000) :
// entier, ou milliers séparés par une espace (« 1 220 », insécable admise).
// Les 28 fiches closes avant 0111 sans nombre sont des exceptions nommées ; une
// exception qui n'a plus lieu d'être rougit (comme tests/plafond-lignes.test.mjs).

/** Une fiche inventée : colonnes en objet (ordre conservé, null retire la colonne). */
const fiche = (cols, { eol = '\n', avant = '' } = {}) => {
  const c = { nature: '`chantier`', statut: '`clos 2026-12-28`', cout_reel: '514', ...cols };
  const noms = Object.keys(c).filter((n) => c[n] !== null);
  return ['# 0999 — Essai', '', avant, `| ${noms.join(' | ')} |`, `|${noms.map(() => '---|').join('')}`,
    `| ${noms.map((n) => c[n]).join(' | ')} |`, '', '**Origine**'].join(eol);
};
const verdict = (cols, opts) => coutDe(fiche(cols, opts)).verdict;

test('enTete : espaces dans les accents graves retirées, ligne de valeurs courte lue vide', () => {
  assert.equal(verdict({ cout_reel: '` 514 `' }), 'chiffré');
  assert.equal(coutDe('| nature | statut | cout_reel |\n|---|---|---|\n| chantier | clos 2026-12-28 |\n').verdict, 'vide');
});

test('enTete : colonnes par leur nom, accents graves et espaces bordantes retirés', () => {
  const { colonnes } = enTete(fiche({ cout_reel: ' 1 220 ' }));
  assert.equal(colonnes.get('nature'), 'chantier');
  assert.equal(colonnes.get('statut'), 'clos 2026-12-28');
  assert.equal(colonnes.get('cout_reel'), '1 220');
});

test('enTete : un tableau dans un bloc de code ne compte pas', () => {
  const bloc = '```\n| nature | statut |\n|---|---|\n| `x` | `ouvert` |\n```';
  assert.equal(enTete(fiche({}, { avant: bloc })).colonnes.get('statut'), 'clos 2026-12-28');
  assert.equal(enTete(fiche({}, { avant: bloc.replaceAll('```', '~~~') })).colonnes.get('statut'), 'clos 2026-12-28');
});

test('enTete : ```sh ou ``` dans un bloc ``` ou ```` ne le ferment pas (registre/0133)', () => {
  const faux = '| nature | statut |\n|---|---|\n| `x` | `ouvert` |';
  assert.equal(enTete(fiche({}, { avant: `\`\`\`sh\n\`\`\`text\n${faux}\n\`\`\`` })).colonnes.get('statut'), 'clos 2026-12-28');
  assert.equal(enTete(fiche({}, { avant: `\`\`\`\`\n\`\`\`\n${faux}\n\`\`\`\`` })).colonnes.get('statut'), 'clos 2026-12-28');
});

test('enTete : pas de tableau, refus nommé', () => {
  assert.deepEqual(enTete('# 0999\n\nrien\n'), { refus: 'pas de tableau en tête' });
});

test('enTete : en-tête sans ligne de valeurs, refus nommé', () => {
  assert.deepEqual(enTete('| nature | statut |\n|---|---|\n'), { refus: 'pas de tableau en tête' });
});

test('coût : une fiche sans tableau est sans objet', () => {
  assert.equal(coutDe('# 0999\n\nrien\n').verdict, 'sans objet');
});

test('coût : une fiche qui n\'est pas un chantier clos est sans objet', () => {
  assert.equal(verdict({ nature: '`arbitrage`', cout_reel: '' }), 'sans objet');
  assert.equal(verdict({ statut: '`ouvert`', cout_reel: '' }), 'sans objet');
  assert.equal(verdict({ statut: '`écarté 2026-12-28`', cout_reel: '—' }), 'sans objet');
  assert.equal(coutDe('| nature | cout_reel |\n|---|---|\n| `chantier` | — |\n').verdict, 'sans objet');
});

test('coût : colonnes lues par leur nom, quel que soit l\'ordre', () => {
  const t = '| cout_reel | statut | nature |\n|---|---|---|\n| 514 | `clos 2026-12-28` | `chantier` |\n';
  assert.equal(coutDe(t).verdict, 'chiffré');
});

test('coût : un tableau dans un bloc de code ne compte pas', () => {
  const faux = '```\n| nature | statut | cout_reel |\n|---|---|---|\n| `chantier` | `clos 2026-12-28` | 514 |\n```';
  assert.equal(verdict({ cout_reel: '' }, { avant: faux }), 'vide');
});

test('coût : accents graves et espaces autour de la valeur retirés', () => {
  assert.equal(verdict({ cout_reel: '`514`' }), 'chiffré');
  assert.equal(verdict({ cout_reel: '   514   ' }), 'chiffré');
});

test('coût : chantier clos avec cout_reel vide, refusé', () => {
  assert.equal(verdict({ cout_reel: '' }), 'vide');
});

test('coût : CRLF, même verdict', () => {
  assert.equal(verdict({}, { eol: '\r\n' }), 'chiffré');
  assert.equal(verdict({ cout_reel: '' }, { eol: '\r\n' }), 'vide');
});

test('coût : chantier clos sans colonne cout_reel, refusé', () => {
  const t = '| nature | statut |\n|---|---|\n| `chantier` | `clos 2026-12-28` |\n';
  assert.equal(coutDe(t).verdict, 'pas de colonne');
});

test('coût : milliers à l\'espace, insécable ou fine insécable, admis', () => {
  for (const v of ['1 220', '1\u00a0220', '1\u202f220', '12 345 678']) assert.equal(verdict({ cout_reel: v }), 'chiffré', v);
});

test('coût : décimal, zéro, texte ajouté, mauvais groupes : pas un nombre', () => {
  for (const v of ['1,5', '1.220', '1,220', '0', '012', '514 (revue)', '12 34', '1  220', '1 22', ' 1 220 3', '—', 'non mesurable']) {
    assert.equal(verdict({ cout_reel: v }), 'pas un nombre', v);
  }
});

const SRC = 'registre/0128, tranché 1';
const EXCEPTIONS = new Map([...[
  '0003', '0008', '0009', '0010', '0011', '0012', '0013', '0014', '0017', '0018', '0019', '0055', '0057', '0059',
  '0062', '0064', '0065', '0066', '0067', '0069', '0084', '0085', '0087', '0109', // « — »
  '0002', '0029', '0035', '0106', // « non mesurable »
].map((n) => [n, SRC])]);

const lireFiche = (n) => { const f = fiches.find((x) => x.startsWith(n)); return f ? readFileSync(join(REGISTRE, f), 'utf8') : null; };

/** Exceptions caduques : fiche absente, pas un chantier clos, ou valeur vide ou chiffrée. */
function fautesExceptions(exceptions, lire) {
  const fautes = [];
  for (const [n, source] of exceptions) {
    const t = lire(n);
    const { colonnes } = t ? enTete(t) : {};
    const v = colonnes?.get('cout_reel') ?? '';
    const ok = colonnes?.get('nature') === 'chantier' && (colonnes.get('statut') ?? '').startsWith('clos') && v !== '' && !/\d/.test(v);
    if (!ok) fautes.push(`registre/${n} : exception caduque, à retirer du test (${source})`);
  }
  return fautes;
}

test('exceptions : 28 entrées, chacune avec sa source', () => {
  assert.equal(EXCEPTIONS.size, 28);
  assert.deepEqual([...new Set(EXCEPTIONS.values())], [SRC]);
});

test('garde des exceptions : fiche absente, ouverte, autre nature ou chiffrée : caduque', () => {
  const cas = (t) => fautesExceptions(new Map([['0003', SRC]]), () => t);
  assert.equal(cas(null).length, 1);
  assert.equal(cas(fiche({ cout_reel: '—' })).length, 0);
  assert.equal(cas(fiche({ statut: '`ouvert`', cout_reel: '—' })).length, 1);
  assert.equal(cas(fiche({ nature: '`arbitrage`', cout_reel: '—' })).length, 1);
  assert.equal(cas(fiche({ cout_reel: '120' })).length, 1);
  assert.equal(cas(fiche({ cout_reel: '' })).length, 1);
  assert.equal(cas(fiche({ statut: null, cout_reel: '—' })).length, 1);
  assert.equal(cas(fiche({ cout_reel: null })).length, 1);
  assert.equal(cas('| nature | cout_reel |\n|---|---|\n| chantier | — |\n').length, 1);
});

/** Chantiers clos sans coût chiffré, hors exceptions : fiches en [nom, texte]. */
function fautesCouts(lues, exceptions) {
  const fautes = [];
  for (const [f, texte] of lues) {
    const { verdict: v, valeur } = coutDe(texte);
    if (v === 'sans objet' || v === 'chiffré' || exceptions.has(f.slice(0, 4))) continue;
    fautes.push(`registre/${f} : chantier clos, cout_reel « ${valeur} » : relever le coût réel (compteurs de l'outil à la clôture, registre/0111), en nombre seul (1 220 admis).`);
  }
  return fautes;
}

test('contrôle du coût : seul un chantier clos chiffré, ou en exception, passe', () => {
  const lues = [
    ['0900-a.md', fiche({ cout_reel: '514' })],
    ['0901-b.md', fiche({ cout_reel: '514 (revue)' })],
    ['0902-c.md', fiche({ cout_reel: null })],
    ['0903-d.md', fiche({ cout_reel: '' })],
    ['0904-e.md', fiche({ cout_reel: '—' })],
    ['0905-f.md', fiche({ statut: '`ouvert`', cout_reel: '' })],
  ];
  const fautes = fautesCouts(lues, new Map([['0904', SRC]]));
  assert.deepEqual(fautes.map((f) => f.slice(9, 13)), ['0901', '0902', '0903']);
  assert.match(fautes[0], /cout_reel « 514 \(revue\) » : relever le coût réel/);
});

/** Fautes du registre : exceptions caduques, puis chantiers clos sans coût chiffré. */
const fautesRegistre = (lues, lire, exceptions) => [...fautesExceptions(exceptions, lire), ...fautesCouts(lues, exceptions)];

test('contrôle du registre : exception caduque et coût manquant, chacun signalé', () => {
  const lues = [['0901-b.md', fiche({ cout_reel: '514 (revue)' })], ['0904-e.md', fiche({ cout_reel: '120' })], ['0905-f.md', fiche({ cout_reel: '—' })]];
  const fautes = fautesRegistre(lues, (n) => lues.find(([f]) => f.startsWith(n))?.[1] ?? null, new Map([['0904', SRC], ['0905', SRC]]));
  assert.equal(fautes.length, 2);
  assert.match(fautes[0], /^registre\/0904 : exception caduque/);
  assert.match(fautes[1], /^registre\/0901-b\.md : chantier clos/);
});

test('chaque chantier clos du registre a un coût réel chiffré, sauf les exceptions nommées', () => {
  const lues = fiches.map((f) => [f, readFileSync(join(REGISTRE, f), 'utf8')]);
  const fautes = fautesRegistre(lues, lireFiche, EXCEPTIONS);
  assert.deepEqual(fautes, [], `\n${fautes.join('\n')}`);
});

// Contrôle de masse : en-têtes tirés (mulberry32, graine 128), 500 cas.
const FAMILLES = [
  ['chiffré', ['514', '7', '1 220', '1\u00a0070', '12\u202f345', '999 999 999']],
  ['pas un nombre', ['1,5', '1.220', '0', '012', '12 34', '1  220', '1 22', '—', 'non mesurable (session)', '514 (revue)', '120 min']],
  ['vide', ['']],
];

test('masse : coutDe rend le verdict de la famille sur 500 fiches tirées', () => {
  const a = mulberry32(128);
  const pick = (l) => l[Math.floor(a() * l.length)];
  for (let n = 0; n < 500; n++) {
    const nature = pick(['chantier', 'chantier', 'arbitrage', 'defaut']);
    const statut = pick(['clos 2026-12-28', 'clos 2026-10-01', 'ouvert', 'en cours', 'écarté 2026-11-01', 'remplacé par 0007']);
    const [attendu, valeurs] = pick(FAMILLES);
    const valeur = pick(valeurs);
    const marque = (v) => (a() < 0.5 ? `\`${v}\`` : v);
    const val = { nature: marque(nature), statut: marque(statut), cout_reel: marque(valeur), etape: '`outil`', cout_estime: pick(['—', '100', '']), modele: '`m`' };
    const sansColonne = a() < 0.1;
    const cols = {};
    for (const k of Object.keys(val).sort(() => a() - 0.5)) cols[k] = sansColonne && k === 'cout_reel' ? null : val[k];
    const clos = nature === 'chantier' && statut.startsWith('clos');
    const voulu = !clos ? 'sans objet' : sansColonne ? 'pas de colonne' : attendu;
    const texte = fiche(cols, { eol: a() < 0.5 ? '\n' : '\r\n' });
    assert.equal(coutDe(texte).verdict, voulu, `cas ${n} : ${nature} / ${statut} / « ${valeur} »${sansColonne ? ' sans colonne' : ''}`);
  }
});
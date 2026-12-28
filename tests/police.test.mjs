// Les fichiers WOFF 1 de la police, que lit ops/images/commun/police.mjs,
// existent dans node_modules et se lisent (registre/0133). La police 6.0 les
// a retirés (registre/0130) sans qu'aucun test ne le voie : les scripts
// d'images ne tournent pas dans verifier. Ne demande pas le site construit.
//
// Les graisses viennent des appels écrits dans ops/images (`police(400)`,
// `avecPolicesTtf([400, 800])`) : une graisse ajoutée à un script est
// contrôlée sans toucher à ce test.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { RACINE, liste } from './outils.mjs';
import { police } from '../ops/images/commun/police.mjs';

/** Les graisses passées en nombres à police(…) et avecPolicesTtf([…]) dans un source. */
function graissesAppelees(source) {
  const graisses = new Set();
  for (const m of source.matchAll(/\bpolice\(\s*(\d+)\s*\)/g)) graisses.add(Number(m[1]));
  for (const m of source.matchAll(/\bavecPolicesTtf\(\s*\[([\d\s,]+)\]/g))
    for (const g of m[1].split(',').map((x) => x.trim()).filter(Boolean)) graisses.add(Number(g));
  return graisses;
}

/** Toutes les graisses appelées dans les scripts d'ops/images, triées. */
function graissesDesImages() {
  const dossier = join(RACINE, 'ops', 'images');
  const toutes = new Set();
  for (const f of readdirSync(dossier, { recursive: true }).map(String).filter((f) => f.endsWith('.mjs')))
    for (const g of graissesAppelees(readFileSync(join(dossier, f), 'utf8'))) toutes.add(g);
  return [...toutes].sort((a, b) => a - b);
}

test('la lecture des appels voit police(…) et avecPolicesTtf([…])', () => {
  const source = "const P = { 400: police(400), 700: police( 700 ) };\nawait avecPolicesTtf([400, 800], async () => {});";
  assert.deepEqual([...graissesAppelees(source)].sort((a, b) => a - b), [400, 700, 800]);
  assert.deepEqual([...graissesAppelees('police(graisse); avecPolicesTtf(liste)')], []);
});

test('chaque graisse que lisent les scripts d\'images a son WOFF 1 dans node_modules', () => {
  const graisses = graissesDesImages();
  assert.ok(graisses.length > 0, 'aucun appel à police(…) ni avecPolicesTtf([…]) relevé dans ops/images : lecture des appels à revoir.');
  const fautes = [];
  for (const g of graisses) {
    try {
      assert.ok(police(g).largeur('Portfolio', 16) > 0, 'chasse nulle');
    } catch (e) {
      fautes.push(`graisse ${g} : ${String(e.message).split('\n')[0]}`);
    }
  }
  assert.deepEqual(
    fautes,
    [],
    'Police illisible par ops/images/commun/police.mjs (fichier WOFF 1 absent de @fontsource/atkinson-hyperlegible-next, ' +
      `ou plus du WOFF 1) : la version 6 les a retirés (registre/0130) ; garder la 5 ou adapter police.mjs :\n${liste(fautes)}`,
  );
});

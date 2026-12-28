// L'outillage (ops/) ne charge rien de tests/ (registre/0133) : ce qu'ils
// partagent vit dans ops/commun/, que tests/outils.mjs réexporte. blocs.json
// le dit (`outillage` : `depend_de: []`) ; la carte de la skill architecte le
// contrôle, mais elle vit hors du dépôt : ce test le tient dans verifier.
// Ne demande pas le site construit.
//
// Imports lus : `from '…'`, `import '…'` et `import('…')` à chaîne littérale,
// commentaires de ligne écartés ; un chemin relatif qui mène sous tests/ est
// une faute.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { RACINE, liste } from './outils.mjs';

/** Les chemins relatifs importés par un module, résolus depuis `fichier` (relatif à la racine). */
function importsVersTests(fichier, source) {
  const code = source.split(/\r?\n/).filter((l) => !/^\s*\/\//.test(l)).join('\n');
  const re = /(?:\bfrom\s*|\bimport\s*\(\s*|\bimport\s+)(['"`])(\.{1,2}\/[^'"`]+)\1/g;
  const tests = resolve(RACINE, 'tests') + sep;
  return [...code.matchAll(re)]
    .map((m) => m[2])
    .filter((spec) => resolve(RACINE, dirname(fichier), spec).startsWith(tests));
}

/** Les modules d'ops/, chemins relatifs à la racine, à barres droites. */
function modulesOps() {
  return readdirSync(join(RACINE, 'ops'), { recursive: true })
    .map((f) => String(f))
    .filter((f) => /\.(m?js|cjs)$/.test(f))
    .map((f) => relative(RACINE, join(RACINE, 'ops', f)).split(sep).join('/'));
}

test('la lecture des imports voit un chargement de tests/ sous toutes ses formes', () => {
  const f = 'ops/alertes/exemple.mjs';
  assert.deepEqual(importsVersTests(f, "({ a } = await import('../../tests/outils.mjs'));"), ['../../tests/outils.mjs']);
  assert.deepEqual(importsVersTests(f, "import { a } from \"../../tests/outils.mjs\";"), ['../../tests/outils.mjs']);
  assert.deepEqual(importsVersTests(f, "import '../../tests/x.mjs';"), ['../../tests/x.mjs']);
  assert.deepEqual(importsVersTests(f, "import { a } from '../commun/site.mjs';"), []);
  assert.deepEqual(importsVersTests(f, "// await import('../../tests/outils.mjs')"), []);
});

test('aucun module d\'ops/ ne charge un fichier de tests/', () => {
  const modules = modulesOps();
  assert.ok(modules.includes('ops/commun/site.mjs'), 'ops/commun/site.mjs introuvable : le module commun a bougé.');
  const fautes = modules.flatMap((f) =>
    importsVersTests(f, readFileSync(join(RACINE, f), 'utf8')).map((spec) => `${f} : charge ${spec}`),
  );
  assert.deepEqual(
    fautes,
    [],
    `L'outillage ne dépend pas des tests (registre/0133) ; mettre ce qu'ils partagent dans ops/commun/ :\n${liste(fautes)}`,
  );
});

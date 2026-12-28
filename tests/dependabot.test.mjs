// Alerte Dependabot au démarrage des sessions (registre/0125) : lecture du
// remote et ligne montrée. Sans réseau : seules les fonctions pures.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { lireOrigine, resumer } from '../ops/alertes/dependabot.mjs';

test('le compte et le dépôt se lisent dans le remote', () => {
  assert.deepEqual(lireOrigine('https://PerrJean@github.com/PerrJean/portfolio.git\n'),
    { compte: 'PerrJean', depot: 'PerrJean/portfolio' });
  assert.deepEqual(lireOrigine('https://github.com/PerrJean/portfolio'),
    { compte: null, depot: 'PerrJean/portfolio' });
  assert.deepEqual(lireOrigine('git@github.com:PerrJean/portfolio.git'),
    { compte: null, depot: 'PerrJean/portfolio' });
  assert.equal(lireOrigine('https://gitlab.com/a/b.git'), null);
  assert.equal(lireOrigine(''), null);
});

const alerte = (severity, name) => ({ security_advisory: { severity }, dependency: { package: { name } } });

test('rien d\'ouvert : aucune ligne', () => {
  assert.equal(resumer('a/b', [], []), null);
});

test('alertes et PR : gravités, paquets, lien vers les alertes', () => {
  const ligne = resumer('a/b',
    [alerte('high', 'domutils'), alerte('medium', 'domutils'), alerte('medium', 'css-what')],
    [{}, {}]);
  assert.equal(ligne,
    'Dependabot, a/b : 3 alertes ouvertes (1 haute, 2 modérées ; domutils, css-what), 2 PR à trier. ' +
    'https://github.com/a/b/security/dependabot');
});

test('PR seules : lien vers les PR de Dependabot', () => {
  assert.equal(resumer('a/b', [], [{}]),
    'Dependabot, a/b : 1 PR à trier. https://github.com/a/b/pulls?q=is%3Apr+is%3Aopen+author%3Aapp%2Fdependabot');
});

test('au-delà de cinq paquets, la liste s\'arrête', () => {
  const ligne = resumer('a/b', ['p1', 'p2', 'p3', 'p4', 'p5', 'p6'].map((n) => alerte('low', n)), []);
  assert.match(ligne, /6 basses ; p1, p2, p3, p4, p5…\)/);
});

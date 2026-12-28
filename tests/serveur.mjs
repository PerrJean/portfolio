// Le petit serveur local des tests navigateur (registre/0132) : il sert le
// site construit à Chromium, sur 127.0.0.1, port libre. Une seule copie,
// importée par les tests *-navigateur.test.mjs.
// Ce fichier n'est pas un test (il ne finit pas en .test.mjs).

import http from 'node:http';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { extname, join, normalize, sep } from 'node:path';

/** Types servis, par extension ; les autres en application/octet-stream. */
export const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.gif': 'image/gif',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ico': 'image/x-icon',
  '.xml': 'application/xml',
  '.txt': 'text/plain',
};

/**
 * Le fichier du disque qu'une adresse demande, sous `racine` :
 * { fichier } s'il existe (« /x/ » donne x/index.html), sinon { code } :
 * 400 adresse indécodable, 403 hors de la racine, 404 absent.
 */
export function fichierDemande(racine, adresse) {
  const base = normalize(racine + sep);
  let chemin;
  try {
    chemin = decodeURIComponent(new URL(adresse, 'http://local').pathname);
  } catch {
    return { code: 400 };
  }
  let fichier = normalize(join(racine, chemin));
  if (!fichier.startsWith(base) && fichier !== normalize(racine)) return { code: 403 };
  if (existsSync(fichier) && statSync(fichier).isDirectory()) fichier = join(fichier, 'index.html');
  if (!existsSync(fichier)) return { code: 404 };
  return { fichier };
}

/** Sert `racine` sur 127.0.0.1, port libre ; rend le serveur, à fermer par l'appelant. */
export function servir(racine) {
  const serveur = http.createServer((req, res) => {
    const { fichier, code } = fichierDemande(racine, req.url);
    if (!fichier) return res.writeHead(code).end();
    res.writeHead(200, { 'content-type': TYPES[extname(fichier).toLowerCase()] ?? 'application/octet-stream' });
    res.end(readFileSync(fichier));
  });
  return new Promise((ok) => serveur.listen(0, '127.0.0.1', () => ok(serveur)));
}

// Alerte non bloquante (registre/0125) : au démarrage d'une session Claude Code
// (hook SessionStart, déclaré dans .claude/settings.json), les alertes et les
// pull requests Dependabot ouvertes sur le dépôt GitHub du site, en une ligne
// montrée à Jean et donnée à l'agent. Rien à signaler, pas de réseau, pas de
// gh, pas de droits : aucune sortie. Sort toujours avec le code 0.
//
// Le compte et le dépôt se lisent dans l'URL du remote origin
// (https://<compte>@github.com/<propriétaire>/<dépôt>.git). Le jeton du compte
// vient du trousseau de gh (gh auth token --user <compte>) : il passe par
// l'environnement du seul processus gh, jamais sur le disque.
//
// Lancement à la main : node ops/alertes/dependabot.mjs

import { execFileSync } from 'node:child_process';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const DELAI_MS = 8000;
const PAQUETS_MAX = 5;
const GRAVITES = [
  ['critical', 'critique', 'critiques'],
  ['high', 'haute', 'hautes'],
  ['medium', 'modérée', 'modérées'],
  ['low', 'basse', 'basses'],
];

/** { compte, depot } d'une URL de remote GitHub, compte à null s'il n'y en a pas ; null hors GitHub. */
export function lireOrigine(url) {
  const texte = (url || '').trim();
  const https = texte.match(/^https:\/\/(?:([^@/:]+)(?::[^@/]*)?@)?github\.com\/([^/\s]+\/[^/\s]+?)(?:\.git)?\/?$/);
  if (https) return { compte: https[1] ?? null, depot: https[2] };
  const ssh = texte.match(/^(?:ssh:\/\/)?git@github\.com[:/]([^/\s]+\/[^/\s]+?)(?:\.git)?\/?$/);
  return ssh ? { compte: null, depot: ssh[1] } : null;
}

const pluriel = (n, un, plusieurs) => `${n} ${n > 1 ? plusieurs : un}`;

/** La ligne à montrer, ou null s'il n'y a rien d'ouvert. */
export function resumer(depot, alertes, prs) {
  const nA = alertes.length;
  const nP = prs.length;
  if (nA === 0 && nP === 0) return null;
  const morceaux = [];
  if (nA > 0) {
    const parGravite = GRAVITES
      .map(([cle, un, plusieurs]) => {
        const n = alertes.filter((a) => a.security_advisory?.severity === cle).length;
        return n ? pluriel(n, un, plusieurs) : null;
      })
      .filter(Boolean);
    const paquets = [...new Set(alertes.map((a) => a.dependency?.package?.name).filter(Boolean))];
    const nommes = paquets.slice(0, PAQUETS_MAX).join(', ') + (paquets.length > PAQUETS_MAX ? '…' : '');
    const detail = [parGravite.join(', '), nommes].filter(Boolean).join(' ; ');
    morceaux.push(pluriel(nA, 'alerte ouverte', 'alertes ouvertes') + (detail ? ` (${detail})` : ''));
  }
  if (nP > 0) morceaux.push(pluriel(nP, 'PR à trier', 'PR à trier'));
  const lien = nA > 0
    ? `https://github.com/${depot}/security/dependabot`
    : `https://github.com/${depot}/pulls?q=is%3Apr+is%3Aopen+author%3Aapp%2Fdependabot`;
  return `Dependabot, ${depot} : ${morceaux.join(', ')}. ${lien}`;
}

function lancer(commande, args, env) {
  return execFileSync(commande, args, {
    encoding: 'utf8',
    timeout: DELAI_MS,
    env,
    stdio: ['ignore', 'pipe', 'ignore'],
    windowsHide: true,
  });
}

function principal() {
  try {
    const origine = lireOrigine(lancer('git', ['remote', 'get-url', 'origin'], process.env));
    if (!origine) return;
    const env = { ...process.env };
    if (origine.compte) env.GH_TOKEN = lancer('gh', ['auth', 'token', '--user', origine.compte], process.env).trim();
    const api = (chemin) => JSON.parse(lancer('gh', ['api', chemin], env));
    const alertes = api(`repos/${origine.depot}/dependabot/alerts?state=open&per_page=100`);
    const prs = api(`repos/${origine.depot}/pulls?state=open&per_page=100`)
      .filter((p) => p.user?.login === 'dependabot[bot]');
    const ligne = resumer(origine.depot, alertes, prs);
    if (!ligne) return;
    process.stdout.write(JSON.stringify({
      systemMessage: ligne,
      hookSpecificOutput: {
        hookEventName: 'SessionStart',
        additionalContext: `${ligne} Dis-le à Jean au début de ta première réponse et propose de trier ces alertes et PR.`,
      },
    }));
  } catch {
    // Hors ligne, gh absent ou sans droits, réponse illisible : rien, sans bloquer la session.
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) principal();

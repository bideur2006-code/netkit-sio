#!/usr/bin/env node
// Serveur de NetKit SIO : Node.js seul, aucune dépendance à installer.
//   npm start                      → http://localhost:8080
//   PORT=3000 HOTE=0.0.0.0 npm start
// Il sert les fichiers du projet et, comme l'autoindex de nginx, liste le contenu des dossiers
// sans index.html : c'est ce que lit l'accueil pour découvrir les rubriques et les pages.
// Une page ajoutée dans rubriques/ apparaît donc sans redémarrer le serveur.
'use strict';
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const RACINE = __dirname;
const PORT = Number(process.env.PORT) || 8080;
const HOTE = process.env.HOTE || process.env.HOST || '0.0.0.0';

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.gif': 'image/gif', '.webp': 'image/webp', '.ico': 'image/x-icon',
  '.sh': 'text/plain; charset=utf-8', '.txt': 'text/plain; charset=utf-8', '.md': 'text/plain; charset=utf-8',
  '.woff2': 'font/woff2', '.pdf': 'application/pdf',
};
// Jamais servis : fichiers du serveur et de git, fichiers cachés.
const INTERDITS = new Set(['serveur.js', 'package.json', 'package-lock.json', 'node_modules']);

const echapper = t => t.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

function repondre(res, code, corps, type = 'text/plain; charset=utf-8', extra = {}) {
  res.writeHead(code, { 'Content-Type': type, 'X-Content-Type-Options': 'nosniff', 'Cache-Control': 'no-cache', ...extra });
  res.end(corps);
}

function lister(res, dossier, url) {
  const entrees = fs.readdirSync(dossier, { withFileTypes: true })
    .filter(e => !e.name.startsWith('.') && !INTERDITS.has(e.name))
    .map(e => e.name + (e.isDirectory() ? '/' : ''))
    .sort();
  const liens = entrees.map(n => `<a href="${encodeURIComponent(n.replace(/\/$/, '')) + (n.endsWith('/') ? '/' : '')}">${echapper(n)}</a>`);
  repondre(res, 200, `<!doctype html><meta charset="utf-8"><title>Index de ${echapper(url)}</title>`
    + `<h1>Index de ${echapper(url)}</h1><pre><a href="../">../</a>\n${liens.join('\n')}</pre>\n`, TYPES['.html']);
}

const serveur = http.createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') return repondre(res, 405, 'Méthode non autorisée', undefined, { Allow: 'GET, HEAD' });
  let url;
  try { url = decodeURIComponent(new URL(req.url, 'http://x').pathname); }
  catch { return repondre(res, 400, 'Adresse invalide'); }
  const morceaux = url.split('/').filter(Boolean);
  if (url.includes('\0') || morceaux.some(m => m.startsWith('.') || INTERDITS.has(m)))
    return repondre(res, 403, 'Interdit');
  const chemin = path.join(RACINE, ...morceaux);
  if (chemin !== RACINE && !chemin.startsWith(RACINE + path.sep)) return repondre(res, 403, 'Interdit');

  let infos;
  try { infos = fs.statSync(chemin); } catch { return repondre(res, 404, 'Introuvable'); }
  let fichier = chemin;
  if (infos.isDirectory()) {
    if (!url.endsWith('/')) return repondre(res, 301, '', undefined, { Location: url + '/' });
    const index = path.join(chemin, 'index.html');
    if (!fs.existsSync(index)) return lister(res, chemin, url);
    fichier = index;
  }
  const type = TYPES[path.extname(fichier).toLowerCase()] || 'application/octet-stream';
  res.writeHead(200, { 'Content-Type': type, 'X-Content-Type-Options': 'nosniff', 'Cache-Control': 'no-cache' });
  if (req.method === 'HEAD') return res.end();
  fs.createReadStream(fichier).on('error', () => res.destroy()).pipe(res);
});

serveur.listen(PORT, HOTE, () => {
  const adresse = HOTE === '0.0.0.0' || HOTE === '::' ? 'localhost' : HOTE;
  console.log(`NetKit SIO : http://${adresse}:${PORT}  (Ctrl+C pour arrêter)`);
});

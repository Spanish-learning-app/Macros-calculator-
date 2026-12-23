// Builds dist/katori.html: the whole app (JS, CSS, data) in one self-contained file that opens
// offline by double-click (file://). Usage: npm run build:single
//
// esbuild runs through npx (pinned), so a clean checkout needs no install step. The file carries a
// fingerprint of app/, and scripts/publish-files.mjs refuses to publish while it is out of date.
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { appFingerprint } from './app-fingerprint.mjs';

const ESBUILD = 'esbuild@0.24.0';
const esbuild = (args, options = {}) =>
  execFileSync('npx', ['--yes', ESBUILD, ...args, '--minify', '--log-level=warning'], {
    encoding: 'utf8',
    maxBuffer: 64 * 1024 * 1024,
    stdio: ['pipe', 'pipe', 'inherit'],
    ...options,
  });

const js = esbuild(['app/main.js', '--bundle', '--format=iife', '--target=es2020']);
const css = esbuild(['--bundle', '--loader=css'], {
  cwd: 'app/styles',
  input: "@import './tokens.css'; @import './base.css';",
});

const head = readFileSync('app/index.html', 'utf8')
  .match(/<head>([\s\S]*?)<\/head>/)[1]
  .replace(/<link rel="stylesheet"[^>]*>\s*/g, '')
  .replace(/<script[^>]*><\/script>\s*/g, '');
const safe = (source) => source.replace(/<\/script/gi, '<\\/script');

const html = `<!doctype html>
<!-- katori-app:${appFingerprint()} -->
<html lang="en">
<head>${head}<style>${css}</style>
</head>
<body>
<div id="app"><noscript>Katori needs JavaScript to run.</noscript></div>
<script>${safe(js)}</script>
</body>
</html>
`;
mkdirSync('dist', { recursive: true });
writeFileSync('dist/katori.html', html);
console.log(`dist/katori.html ${(html.length / 1024).toFixed(0)} KB`);

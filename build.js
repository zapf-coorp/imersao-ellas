// ============================================================
// BUILD SCRIPT — gera a pasta dist/ pronta para produção
// Uso: node build.js
// ============================================================

import { build } from 'esbuild';
import { execSync } from 'child_process';
import { cpSync, rmSync, mkdirSync } from 'fs';

const DIST = 'dist';

// 1. Limpa dist/
console.log('🗑  Limpando dist/...');
rmSync(DIST, { recursive: true, force: true });
mkdirSync(DIST);

// 2. CSS — Sass minificado
console.log('🎨  Compilando CSS...');
execSync(
  `npx sass assets/scss/main.scss ${DIST}/assets/css/style.css --style=compressed --no-source-map`,
  { stdio: 'inherit' }
);

// 3. JS — bundle + minify com esbuild
console.log('⚡  Bundlando JS...');
await build({
  entryPoints: ['assets/js/main.js'],
  bundle: true,
  minify: true,
  format: 'iife',
  outfile: `${DIST}/assets/js/main.js`,
  platform: 'browser',
  target: ['es2018'],
});

// 4. Copia estáticos
console.log('📁  Copiando arquivos estáticos...');
cpSync('assets/img', `${DIST}/assets/img`, { recursive: true });
cpSync('index.html', `${DIST}/index.html`);
cpSync('robots.txt', `${DIST}/robots.txt`);

// 5. Ajusta o index.html: troca type="module" por script normal
import { readFileSync, writeFileSync } from 'fs';
let html = readFileSync(`${DIST}/index.html`, 'utf8');
html = html.replace(
  '<script type="module" src="assets/js/main.js"></script>',
  '<script src="assets/js/main.js"></script>'
);
writeFileSync(`${DIST}/index.html`, html);

console.log('\n✅  Build concluído em dist/');

/* Собирает tools/glass/main.tsx в delolife/assets/glass.js.
   Нужен только после правок в tools/glass: готовый файл лежит в репозитории. */
import { build } from 'esbuild';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
const at = (p) => fileURLToPath(new URL(p, import.meta.url));
const r = await build({
  entryPoints: [at('main.tsx')], outfile: at('../../delolife/assets/glass.js'),
  bundle: true, minify: true, format: 'iife', target: 'es2020', charset: 'utf8', metafile: true,
  jsx: 'automatic', jsxImportSource: 'preact',
  alias: { react: 'preact/compat', 'react/jsx-runtime': 'preact/jsx-runtime' },
  banner: { js: '/*! Liquid Glass UI, MIT, © 2026 Bilal Abdullah Gürşen, github.com/bilalgursen/liquid-glass | Preact, MIT, © Jason Miller */' },
});
for (const [f, o] of Object.entries(r.metafile.outputs)) console.log(f, Math.round(o.bytes / 1024) + ' КБ');
// MIT требует класть рядом полный текст лицензии
fs.writeFileSync(at('../../delolife/assets/glass.LICENSE.txt'), [
  'glass.js включает две библиотеки.', 'Liquid Glass UI, https://github.com/bilalgursen/liquid-glass', fs.readFileSync(at('vendor/LICENSE'), 'utf8'),
  'Preact, https://github.com/preactjs/preact', fs.readFileSync(at('../../node_modules/preact/LICENSE'), 'utf8')].join('\n\n'));

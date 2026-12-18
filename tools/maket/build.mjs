/* Макет приложения «Мой клуб»: один файл без внешних запросов.
     npm run maket  →  maket/index.html (чёрно-белый) и maket/v1.html (коричневый)
   Экраны и логика — app.html, вид — app.css, отличия второго варианта — v1.css.
   Шрифты, знак и снимки берутся из файлов сайта и вшиваются внутрь. */
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { build } from 'esbuild';

const at = (p) => fileURLToPath(new URL(p, import.meta.url));
const asset = (p) => at(`../../delolife/assets/${p}`);
const uri = (buf, type) => `data:${type};base64,${buf.toString('base64')}`;

const font = (family, file, weight, type, format) => `@font-face{font-family:"${family}";src:url("${uri(fs.readFileSync(asset(`fonts/${file}`)), type)}") format("${format}");font-weight:${weight};font-display:swap}`;
const logo = uri(await sharp(asset('logo.png')).resize({ width: 420 }).png({ palette: true, quality: 80, effort: 10 }).toBuffer(), 'image/png');
const base = [
  font('Delovaya Antiqua', 'DelovayaAntiqua-Regular.woff2', 400, 'font/woff2', 'woff2'),
  ...[['regular', 400], ['medium', 500], ['semibold', 600]].map(([n, w]) => font('Gilroy', `gilroy-${n}.ttf`, w, 'font/ttf', 'truetype')),
  `:root{--logo:url("${logo}")}`,
  fs.readFileSync(at('app.css'), 'utf8'),
].join('\n');

// стекло нижней панели — та же линза, что в шапке сайта
const lens = (await build({
  stdin: { contents: "import { lens } from './lens'; lens(document.querySelector('.tabs .lg'), { bezel: 20, bend: 44, filter: 'blur(5px) saturate(1.5)' })", resolveDir: at('../glass'), loader: 'ts' },
  bundle: true, minify: true, format: 'iife', write: false, target: 'es2020',
})).outputFiles[0].text.trim();

let html = fs.readFileSync(at('app.html'), 'utf8').replace('@@LENS@@', () => lens);
for (const [mark, name] of html.matchAll(/@@PHOTO (\w+)@@/g)) {
  const shot = uri(await sharp(asset(`photo/${name}.webp`)).resize(1120, 620, { fit: 'cover' }).webp({ quality: 68 }).toBuffer(), 'image/webp');
  html = html.replace(mark, () => shot);
}

fs.mkdirSync(at('../../maket'), { recursive: true });
for (const [file, extra] of [['index.html', ''], ['v1.html', fs.readFileSync(at('v1.css'), 'utf8')]]) {
  fs.writeFileSync(at(`../../maket/${file}`), html.replace('@@STYLE@@', () => `\n${base}\n${extra}`));
  console.log(`maket/${file}`, Math.round(fs.statSync(at(`../../maket/${file}`)).size / 1024) + ' КБ');
}

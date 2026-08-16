/**
 * Условные ассеты Elementor: подгружаются только по действию пользователя
 * (открытие лайтбокса, попапа, инициализация слайдера), поэтому их нет
 * ни в HTML, ни в сетевом логе при обычной загрузке страницы.
 * Пути взяты из реестра AssetsLoader в frontend.min.js.
 *
 *   node tools/mirror-conditionals.mjs
 */

import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(fileURLToPath(new URL('..', import.meta.url)));
const OUT = path.join(ROOT, 'clubfirst');

const HEADERS = {
  'User-Agent':
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
  Cookie: 'beget=begetok',
};

const E = '/wp-content/plugins/elementor/assets/';
const P = '/wp-content/plugins/elementor-pro/assets/';

const URLS = [
  // AssetsLoader.assets.script
  E + 'lib/dialog/dialog.min.js',
  E + 'lib/share-link/share-link.min.js',
  E + 'lib/swiper/swiper.min.js',
  E + 'lib/swiper/v8/swiper.min.js',
  // AssetsLoader.assets.style
  E + 'lib/swiper/css/swiper.min.css',
  E + 'lib/swiper/v8/css/swiper.min.css',
  E + 'css/conditionals/dialog.min.css',
  E + 'css/conditionals/lightbox.min.css',
  '/wp-content/uploads/elementor/css/custom-lightbox.min.css',
  // прочее, что Elementor дергает по условию
  E + 'lib/waypoints/waypoints.min.js',
  E + 'lib/e-gallery/js/e-gallery.min.js',
  E + 'lib/e-gallery/css/e-gallery.min.css',
  P + 'css/conditionals/popup.min.css',
  P + 'lib/sticky/jquery.sticky.min.js',
  P + 'lib/smartmenus/jquery.smartmenus.min.js',
  P + 'lib/lottie/lottie.min.js',
];

function rewrite(t) {
  return t
    .replace(/https?:\\\/\\\/(www\.)?clubfirst\.ru/g, '')
    .replace(/https?:\/\/(www\.)?clubfirst\.ru/g, '')
    .replace(/(^|[^\w.\-\\])\/\/(www\.)?clubfirst\.ru/g, '$1');
}

let ok = 0;
const skipped = [];
const gone = [];

for (const u of URLS) {
  const file = path.join(OUT, ...u.split('/'));
  if (fs.existsSync(file) && fs.statSync(file).size > 0) {
    skipped.push(u);
    continue;
  }
  try {
    const res = await fetch('https://clubfirst.ru' + u, {
      headers: HEADERS,
      signal: AbortSignal.timeout(60000),
    });
    if (!res.ok) {
      gone.push(`${res.status} ${u}`);
      continue;
    }
    const buf = Buffer.from(await res.arrayBuffer());
    await fsp.mkdir(path.dirname(file), { recursive: true });
    if (/\.(js|css)$/i.test(u)) {
      await fsp.writeFile(file, rewrite(buf.toString('utf8')), 'utf8');
    } else {
      await fsp.writeFile(file, buf);
    }
    ok++;
    console.log(`  + ${u} (${buf.length} b)`);
  } catch (e) {
    gone.push(`ERR ${u} — ${e.message}`);
  }
}

console.log(`\nСкачано: ${ok}, уже было: ${skipped.length}`);
if (gone.length) {
  console.log('Нет на сервере (в этой сборке плагина не используется):');
  for (const g of gone) console.log('  · ' + g);
}

/**
 * Скелет страницы: секции верхнего уровня, заголовки, кнопки, медиа.
 *   node tools/outline.mjs [путь-к-html]
 */
import fs from 'node:fs';

const file = process.argv[2] || 'site/index.html';
const h = fs.readFileSync(file, 'utf8');

const strip = (s) => s.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();

const marks = [];
const re = /<section[^>]*class="([^"]*elementor-(?:section|top-section)[^"]*)"[^>]*data-id="([^"]+)"/g;
let m;
while ((m = re.exec(h))) marks.push({ idx: m.index, id: m[2], cls: m[1] });

console.log(`Файл: ${file}`);
console.log(`Секций верхнего уровня: ${marks.length}\n`);

marks.forEach((s, i) => {
  const end = i + 1 < marks.length ? marks[i + 1].idx : h.length;
  const chunk = h.slice(s.idx, end);

  const heads = [...chunk.matchAll(/<h([1-4])[^>]*>([\s\S]{0,200}?)<\/h\1>/g)]
    .map((x) => `h${x[1]}: ${strip(x[2])}`)
    .filter((t) => t.length > 5)
    .slice(0, 4);

  const btns = [...chunk.matchAll(/elementor-button-text"?>([^<]{1,60})</g)]
    .map((x) => x[1].trim())
    .filter(Boolean);

  const vids = [...chunk.matchAll(/<video[^>]*src="([^"]+)"/g)].map((x) => x[1]);
  const imgs = (chunk.match(/<img /g) || []).length;
  const forms = (chunk.match(/<form /g) || []).length;
  const bg = [...chunk.slice(0, 3000).matchAll(/background-image:\s*url\("?([^")]+)/g)].map((x) => x[1]);

  const tags = [];
  if (vids.length) tags.push(`ВИДЕО×${vids.length}`);
  if (forms) tags.push(`ФОРМА×${forms}`);
  if (imgs) tags.push(`img×${imgs}`);
  if (/swiper|n2-ss-/.test(chunk)) tags.push('СЛАЙДЕР');
  if (/elementor-widget-posts/.test(chunk)) tags.push('ЛЕНТА');

  console.log(`${String(i + 1).padStart(2)}. [${s.id}] ${tags.join(' ') || '—'}`);
  heads.forEach((t) => console.log(`      ${t.slice(0, 130)}`));
  if (btns.length) console.log(`      КНОПКИ: ${[...new Set(btns)].slice(0, 5).join(' | ')}`);
  vids.forEach((v) => console.log(`      video: ${v}`));
  bg.slice(0, 2).forEach((b) => console.log(`      bg: ${b}`));
});

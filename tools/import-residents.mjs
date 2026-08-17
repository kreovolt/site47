/**
 * Забирает резидентов с живого сайта клуба delolife.club.
 *   node tools/import-residents.mjs          — обновить данные и фото
 *   node tools/import-residents.mjs --dry    — только показать, что нашлось
 *
 * Данные лежат прямо в разметке (сайт на Tilda, карточки t776), поэтому
 * браузер не нужен: качаем страницу и разбираем её регулярками.
 *
 * На выходе:
 *   tools/site/residents-data.mjs      — имена, должности, отрасли
 *   delolife/assets/photo/residents/   — портреты в webp
 *
 * Запускать заново, когда меняется состав клуба. Отрасль проставляется
 * по ключевым словам из должности и почти наверняка местами промахнётся —
 * это черновик для правки руками, а не истина.
 */

import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = path.resolve(fileURLToPath(new URL('..', import.meta.url)));
const OUT_PHOTO = path.join(ROOT, 'delolife', 'assets', 'photo', 'residents');
const OUT_DATA = path.join(ROOT, 'tools', 'site', 'residents-data.mjs');
const SRC = 'https://delolife.club';
const DRY = process.argv.includes('--dry');

/* Отрасли под фильтр на странице резидентов. Порядок важен: побеждает
   первое совпадение, поэтому узкие темы стоят выше широких. */
const INDUSTRIES = [
  ['med',    'Медицина',      /клиник|медицин|стоматолог|здоров|аптек|врач|космето|диамид|техника медицины/i],
  ['build',  'Строительство', /строитель|девелоп|недвижимост|ремонт|окна|кровл|фасад|ландшафт|проектир|архитект/i],
  ['it',     'IT и digital',  /\bIT\b|digital|сайт|разработк|автоматизац|цифров|программ|маркетплейс|интернет|реклам|маркетинг|SMM/i],
  ['prod',   'Производство',  /производств|завод|фабрик|станк|химическ|мебел|пластик|метал|швейн|пищев|технолог/i],
  ['retail', 'Торговля',      /магазин|торгов|сеть|дистрибуц|опт|розниц|поставк|продаж|кондитерск|мясн|продукт/i],
  ['serv',   'Услуги',        /.*/],
];

function industry(text) {
  for (const [cat, catName, re] of INDUSTRIES) if (re.test(text)) return { cat, catName };
  return { cat: 'serv', catName: 'Услуги' };
}

/** Кириллица → латиница для адреса страницы. */
const TRANSLIT = {
  а:'a', б:'b', в:'v', г:'g', д:'d', е:'e', ё:'e', ж:'zh', з:'z', и:'i', й:'j',
  к:'k', л:'l', м:'m', н:'n', о:'o', п:'p', р:'r', с:'s', т:'t', у:'u', ф:'f',
  х:'h', ц:'c', ч:'ch', ш:'sh', щ:'sch', ъ:'', ы:'y', ь:'', э:'e', ю:'yu', я:'ya',
};
const slugify = (s) =>
  s.toLowerCase().split('').map((c) => (TRANSLIT[c] !== undefined ? TRANSLIT[c] : c))
    .join('').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** Разобрать карточки t776 из разметки. */
function parseCards(html) {
  const cards = [];
  // каждая карточка начинается с js-product и содержит фото, имя и описание
  const re = /data-original="(https:\/\/static\.tildacdn\.com\/[^"]+)"[\s\S]{0,900}?js-product-name"[^>]*>\s*([^<]+?)\s*<\/div>[\s\S]{0,300}?t776__descr[^>]*>\s*([\s\S]*?)\s*<\/div>/g;
  let m;
  while ((m = re.exec(html))) {
    const [, photo, name, descrRaw] = m;
    const descr = descrRaw.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ')
      .replace(/\$\s*/g, ' ').replace(/\s+/g, ' ').trim();
    cards.push({ photo, name: name.replace(/\s+/g, ' ').trim(), descr });
  }
  return cards;
}

/** Убрать дубли: один и тот же человек стоит и в президиуме, и в общем списке. */
function dedupe(cards) {
  const byName = new Map();
  for (const c of cards) {
    const key = c.name.toLowerCase().replace(/\s+/g, ' ');
    const prev = byName.get(key);
    // оставляем вариант с более подробным описанием
    if (!prev || c.descr.length > prev.descr.length) byName.set(key, c);
  }
  return [...byName.values()];
}

const html = await (await fetch(SRC)).text();
const all = dedupe(parseCards(html));

// «noroot.png» у Tilda — пустая заглушка вместо фотографии
const withPhoto = all.filter((c) => !/noroot\.(png|jpg)/i.test(c.photo));
const noPhoto = all.length - withPhoto.length;

console.log(`Найдено карточек: ${all.length}, из них с фотографией: ${withPhoto.length}` +
            (noPhoto ? `, без фото: ${noPhoto} (пропускаем)` : ''));

/* Президиум — те, у кого в описании «Президент» или «Вип-резидент».
   Их показываем на главной, остальных — на странице резидентов. */
const people = withPhoto.map((c) => {
  const isHead = /президент/i.test(c.descr) && !/вип-резидент/i.test(c.descr);
  const isVip = /вип-резидент/i.test(c.descr);
  // «Вип-резидент клуба "Деловая Жизнь". Собственник сети…» — первая
  // фраза одинакова у всех и в карточке ничего не добавляет
  const role = c.descr
    .replace(/^вип-резидент клуба\s*"?деловая жизнь"?[.,]?\s*/i, '')
    .replace(/^президент клуба\s*"?деловая жизнь"?[.,]?\s*/i, '')
    .trim();
  return {
    slug: slugify(c.name),
    name: c.name,
    role: role || c.descr,
    tier: isHead ? 'head' : isVip ? 'vip' : 'res',
    ...industry(c.descr),
    photoSrc: c.photo,
  };
});

const seenSlug = new Set();
for (const p of people) {
  let s = p.slug, i = 2;
  while (seenSlug.has(s)) s = `${p.slug}-${i++}`;
  seenSlug.add(s);
  p.slug = s;
}

console.log(`Президиум: ${people.filter((p) => p.tier !== 'res').length}, ` +
            `остальные резиденты: ${people.filter((p) => p.tier === 'res').length}`);
console.log('\nОтрасли (проставлены по ключевым словам, проверить руками):');
for (const [cat, catName] of INDUSTRIES) {
  const n = people.filter((p) => p.cat === cat).length;
  if (n) console.log(`  ${catName.padEnd(16)} ${n}`);
}

if (DRY) {
  console.log('\nПервые пять:');
  people.slice(0, 5).forEach((p) => console.log(`  ${p.name} — ${p.role.slice(0, 60)} [${p.catName}]`));
  process.exit(0);
}

/* --- фотографии -------------------------------------------------------- */
await fsp.mkdir(OUT_PHOTO, { recursive: true });

let скачано = 0, пропущено = 0, ошибок = 0;
for (const p of people) {
  const file = path.join(OUT_PHOTO, `${p.slug}.webp`);
  p.photo = `residents/${p.slug}.webp`;
  if (fs.existsSync(file)) { пропущено++; continue; }
  try {
    const buf = Buffer.from(await (await fetch(p.photoSrc)).arrayBuffer());
    // 3:4 под карточку, с запасом на плотные экраны
    await sharp(buf)
      .resize(640, 854, { fit: 'cover', position: 'attention' })
      .webp({ quality: 82, effort: 5 })
      .toFile(file);
    скачано++;
    if (скачано % 20 === 0) console.log(`  скачано ${скачано}…`);
  } catch (e) {
    ошибок++;
    console.log(`  ! ${p.name}: ${e.message}`);
    p.photo = null;
  }
}
console.log(`\nФото: скачано ${скачано}, уже было ${пропущено}` + (ошибок ? `, ошибок ${ошибок}` : ''));

/* --- файл данных ------------------------------------------------------- */
const ready = people.filter((p) => p.photo);
const q = (s) => `'${String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;

const body = ready.map((p) =>
  `  { slug: ${q(p.slug)}, name: ${q(p.name)}, tier: ${q(p.tier)}, cat: ${q(p.cat)}, catName: ${q(p.catName)},\n` +
  `    role: ${q(p.role)},\n` +
  `    photo: ${q(p.photo)} },`
).join('\n');

await fsp.writeFile(OUT_DATA,
`/**
 * Резиденты клуба — выгрузка с delolife.club.
 * Сгенерировано: node tools/import-residents.mjs
 * Править руками смысла нет: следующий запуск перезапишет файл.
 *
 * tier: head — президент, vip — президиум, res — резидент.
 * cat проставлен по ключевым словам и местами наверняка врёт —
 * поправить можно в таблице INDUSTRIES в самом импортёре.
 */

export const RESIDENTS = [
${body}
];
`, 'utf8');

console.log(`\nДанные: tools/site/residents-data.mjs (${ready.length} человек)`);
console.log(`Фото:   delolife/assets/photo/residents/`);

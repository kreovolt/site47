/**
 * Отрасли резидентов — те же двенадцать, что в «Карте компетенций» на главной.
 * Кнопка отрасли на главной ведёт на /residents/?f=<id> — там включается
 * этот же фильтр.
 *
 * Отрасль каждого резидента проставлена вручную по его описанию (18.12.2026).
 * Таблица держится отдельно от residents-data.mjs: тот файл перезаписывает
 * импортёр, а эта разметка должна пережить повторную выгрузку. Новый
 * резидент, которого нет в таблице, получает отрасль по старой метке
 * импортёра (FALLBACK) — потом его стоит дописать сюда.
 */
import { RESIDENTS as RAW } from './residents-data.mjs';

export const INDUSTRIES = [
  { id: 'prod',   name: 'Производство' },
  { id: 'build',  name: 'Строительство и девелопмент', short: 'Строительство' },
  { id: 'retail', name: 'Торговля и дистрибуция',      short: 'Торговля' },
  { id: 'it',     name: 'IT и digital' },
  { id: 'serv',   name: 'Профессиональные услуги',     short: 'Услуги' },
  { id: 'med',    name: 'Медицина и здоровье',         short: 'Медицина' },
  { id: 'logist', name: 'Логистика и транспорт',       short: 'Логистика' },
  { id: 'horeca', name: 'HoReCa' },
  { id: 'edu',    name: 'Образование' },
  { id: 'fin',    name: 'Финансы и право' },
  { id: 'realty', name: 'Недвижимость' },
  { id: 'media',  name: 'Реклама и медиа' },
];

const BY_SLUG = {
  prod: `irina-yuzhaninova konstantin-gonza vitalij-oshev vladimir-lipnyagov maksim-vinogradov
    vladimir-shavshukov elena-vinogradova irina-ragozina evgenij-ragozin ajna-yakupova
    ekaterina-moskaleva natalya-nikitina mariya-piotrovskaya`,
  build: `zhulanov-denis artem-shumakov dmitrij-nikitin danil-yakushev lyudmila-dolgih`,
  retail: `aleksandr-sidoruk loginenko-ekaterina natalya-shvecova kristina-starikova lyudmila-yunusova
    anna-mushegyan olga-novoselova nadezhda-kasatkina irina-dyldina marina-petushkova matvej-makarov`,
  it: `valentina-stepanova irina-yavan evgeniya-tihonova sergej-medvedev marina-belyaeva`,
  serv: `ekaterina-volochkova valentina-arzamasova marina-myzina evgenij-patrakov olesya-malyugina
    anna-borodina tatyana-golubaeva svetlana-tavabilova anatolij-yuzhaninov aleksandr-korenyakin
    dmitrij-tylec aleksej-sigaev konstantin-seleznev eduard-mirzamuhametov artem-kuznecov
    andrej-nikiforov natalya-semyannikova natalya-glazova igor-ermakov shumitova-venera olga-shvecova`,
  med: `marina-mosina irina-starkova alena-starkova tatyana-goryacheva denis-stepanov yuliya-kornilova
    olga-prudnikova irina-kuznecova yuliya-krepak tatyana-semencova nadezhda-blank yuliya-ogarkova
    tatyana-leonidova ekaterina-trofimova olga-lyadova`,
  logist: `erika-scherbinina evgeniya-chepkasova`,
  horeca: `ekaterina-pavlina irina-smirnova lyubov-shumkova natalya-oborina olga-sozinova dmitrij-tihonov
    tatyana-bulycheva ekaterina-chernobrovina irina-tarasova`,
  edu: `alena-pisareva galina-schelchkova tatyana-berestova elena-chernikova evgenij-luchnikov`,
  fin: `olga-shlyakova olga-zemcova natalya-ivaschenko natalya-pischalnikova natalya-zykova
    irina-koksharova lyudmila-drobnich sergej-volok aleksej-borcov elena-babukova marina-boyarskih
    veronika-bushueva oksana-volozheninova margarita-sokolova`,
  realty: `lejli-dolya ivan-sokolov tatyana-loginova nadezhda-ahmetova tatyana-ganeva tatyana-zotova elena-orlova`,
  media: `natalya-kalashnikova nikolaj-gilev elena-teterleva kseniya-shumakova`,
};

// старые метки импортёра → новые отрасли (для резидентов не из таблицы)
const FALLBACK = { prod: 'prod', build: 'build', it: 'it', retail: 'retail', serv: 'serv', med: 'med' };

const NAME = Object.fromEntries(INDUSTRIES.map((x) => [x.id, x.name]));
// на карточке резидента — короткое: «Профессиональные услуги» капсом
// не влезает в карточку на телефоне
const SHORT = Object.fromEntries(INDUSTRIES.map((x) => [x.id, x.short || x.name]));
const OF = {};
for (const [id, list] of Object.entries(BY_SLUG)) {
  for (const slug of list.split(/\s+/).filter(Boolean)) {
    if (OF[slug]) throw new Error(`industries.mjs: ${slug} стоит в двух отраслях`);
    OF[slug] = id;
  }
}

export const RESIDENTS = RAW.map((r) => {
  const cat = OF[r.slug] || FALLBACK[r.cat] || 'serv';
  return { ...r, cat, catName: NAME[cat], catShort: SHORT[cat] };
});

// ошибка в адресе в таблице — ловим на сборке, а не на живом сайте
const known = new Set(RAW.map((r) => r.slug));
for (const slug of Object.keys(OF)) {
  if (!known.has(slug)) throw new Error(`industries.mjs: резидента ${slug} нет в residents-data.mjs`);
}

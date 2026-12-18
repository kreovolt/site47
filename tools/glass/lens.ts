/* Лёгкое стекло для того, что ездит над всей страницей: капсула шапки,
   меню, кнопка «наверх», подложка под разделами.
   Библиотека рисует фон под стеклом на холсте сама, и над большими
   фотографиями прокрутка от этого спотыкалась. Здесь край преломляет сам
   браузер: backdrop-filter с картой смещений, без единого кадра на JS.
   Умеют это браузеры на Chromium; в Safari и Firefox остаётся матовое
   стекло с тем же светлым краем (стили .lg в site.css). */

const NS = 'http://www.w3.org/2000/svg'
const chromium = !!(navigator as any).userAgentData?.brands?.some((b: any) => b.brand === 'Chromium')

const defs = document.createElementNS(NS, 'svg')
defs.setAttribute('aria-hidden', 'true')
defs.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden'

/** Кусок карты: красный — сдвиг по x, зелёный — по y, 128 — на месте. */
function tile(w: number, h: number, shift: (x: number, y: number) => [number, number]) {
  const c = document.createElement('canvas')
  c.width = w; c.height = h
  const g = c.getContext('2d')!
  const d = g.createImageData(w, h)
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const [dx, dy] = shift(x + 0.5, y + 0.5)
    const i = (y * w + x) * 4
    d.data[i] = 128 + dx * 127; d.data[i + 1] = 128 + dy * 127; d.data[i + 2] = 128; d.data[i + 3] = 255
  }
  g.putImageData(d, 0, 0)
  return c.toDataURL()
}

const el = (name: string, attrs: Record<string, string | number>) => {
  const n = document.createElementNS(NS, name)
  for (const k in attrs) n.setAttribute(k, String(attrs[k]))
  return n
}

let count = 0

/** Линза по форме элемента: девять кусков, как у резиновой рамки.
    Меняется размер — двигаются куски, карта не пересчитывается. */
export function lens(layer: HTMLElement, { bezel = 16, bend = 34, filter = '' }) {
  if (!chromium) return
  const id = `lg-${++count}`
  const f = el('filter', { id, filterUnits: 'userSpaceOnUse', primitiveUnits: 'userSpaceOnUse', 'color-interpolation-filters': 'sRGB', x: 0, y: 0 })
  defs.append(f)
  let made = ''
  let parts: Element[] = []

  const size = () => {
    const w = Math.round(layer.offsetWidth)
    const h = Math.round(layer.offsetHeight)
    if (w < 8 || h < 8) return
    const r = Math.min(parseFloat(getComputedStyle(layer).borderTopLeftRadius) || 0, w / 2, h / 2)
    // угол карты вмещает и скругление, и всю ширину грани
    const c = Math.floor(Math.min(Math.max(r, bezel), w / 2, h / 2))
    const b = Math.min(bezel, c)
    const key = `${c}|${r}|${b}`
    if (key !== made) {
      made = key
      const fall = (d: number) => (d >= b ? 0 : Math.pow(1 - Math.max(0, d) / b, 2.2))
      const corner = (sx: number, sy: number) => tile(c, c, (x, y) => {
        const px = sx > 0 ? x : c - x // расстояние от своей стороны
        const py = sy > 0 ? y : c - y
        const ix = r - px, iy = r - py
        if (ix > 0 && iy > 0) {
          const l = Math.hypot(ix, iy) || 1
          const k = fall(r - l)
          return [(sx * ix / l) * k, (sy * iy / l) * k]
        }
        return px < py ? [sx * fall(px), 0] : [0, sy * fall(py)]
      })
      const img = (href: string) => el('feImage', { href, preserveAspectRatio: 'none' })
      parts = [
        img(corner(1, 1)), img(corner(-1, 1)), img(corner(1, -1)), img(corner(-1, -1)),
        img(tile(1, c, (_, y) => [0, fall(y)])), img(tile(1, c, (_, y) => [0, -fall(c - y)])),
        img(tile(c, 1, (x) => [fall(x), 0])), img(tile(c, 1, (x) => [-fall(c - x), 0])),
      ]
      parts.forEach((p, i) => p.setAttribute('result', `p${i}`))
      const merge = el('feMerge', { result: 'map' })
      merge.append(el('feMergeNode', { in: 'flat' }), ...parts.map((_, i) => el('feMergeNode', { in: `p${i}` })))
      f.replaceChildren(
        el('feFlood', { 'flood-color': 'rgb(128,128,128)', result: 'flat' }), ...parts, merge,
        el('feDisplacementMap', { in: 'SourceGraphic', in2: 'map', scale: bend, xChannelSelector: 'R', yChannelSelector: 'G' }),
      )
    }
    f.setAttribute('width', String(w)); f.setAttribute('height', String(h))
    const at = (i: number, x: number, y: number, pw: number, ph: number) => {
      const p = parts[i]
      // кусок нулевой ширины браузер растянул бы на всю область
      p.setAttribute('x', String(x)); p.setAttribute('y', String(y))
      p.setAttribute('width', String(Math.max(pw, 0.01))); p.setAttribute('height', String(Math.max(ph, 0.01)))
    }
    at(0, 0, 0, c, c); at(1, w - c, 0, c, c); at(2, 0, h - c, c, c); at(3, w - c, h - c, c, c)
    at(4, c, 0, w - 2 * c, c); at(5, c, h - c, w - 2 * c, c); at(6, 0, c, c, h - 2 * c); at(7, w - c, c, c, h - 2 * c)
  }
  new ResizeObserver(size).observe(layer)
  size()
  layer.style.backdropFilter = `url(#${id}) ${filter}`.trim()
}

/** Подложить стеклянный слой первым внутрь элемента. */
export function layer(host: Element, opts: Parameters<typeof lens>[1]) {
  const i = document.createElement('i')
  i.className = 'lg'
  i.setAttribute('aria-hidden', 'true')
  host.prepend(i)
  lens(i, opts)
}

document.body.append(defs)

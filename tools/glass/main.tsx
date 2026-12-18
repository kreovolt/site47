/* Жидкое стекло на статичных страницах.
   Само стекло — библиотека Liquid Glass UI (папка vendor, файлы без
   правок). Здесь только то, что нужно сайту без React: какие элементы
   сделать стеклянными, с какими настройками и когда их выключать.
   Сборка: npm run glass → delolife/assets/glass.js */
import { options, render } from 'preact'
import { createPortal } from 'preact/compat'
import { GLASS_CSS, GlassLayer, type GlassLayerProps } from './vendor/glass-layer'
import { layer, lens } from './lens'

/* Залитые кнопки: стекло берёт цвет из background самой кнопки.
   Закреплённые (в шапке и меню) не набухают: иначе движок сливает их,
   как капли, с кнопками страницы, которые проезжают под шапкой. */
const SPECS: [string, GlassLayerProps][] = [
  ['.hdr .btn--primary', { material: 'tinted', swell: false, pull: false }],
  [':not(.hdr *):is(.btn--primary, .btn--solid, .btn--light)', { material: 'tinted' }],
]

/* Стили библиотеки — один раз в <head>, а не копией в каждой кнопке:
   это умеет React 19, здесь делаем сами. */
options.vnode = ((prev) => (v: any) => {
  if (v.type === 'style' && v.props.href === 'liquid-glass') v.type = () => null
  prev?.(v)
})(options.vnode)
document.head.insertAdjacentHTML('beforeend', `<style>${GLASS_CSS}</style>`)

const hosts = SPECS.flatMap(([sel, spec]) => [...document.querySelectorAll<HTMLElement>(sel)].map((host) => ({ host, spec })))
for (const { host } of hosts) host.dataset.glassHost = ''
render(<>{hosts.map(({ host, spec }) => createPortal(<GlassLayer {...spec} />, host))}</>, document.createElement('div'))

/* Кнопки в шапке меняют цвет, когда она собирается в капсулу. Класс при
   этом меняется у шапки, а не у кнопки — говорим стеклу перечитать цвет. */
const hdr = document.getElementById('hdr')
if (hdr) new MutationObserver(() => {
  hdr.querySelectorAll('[data-glass-host]').forEach((n) => n.dispatchEvent(new Event('glass-measure')))
}).observe(hdr, { attributes: true, attributeFilter: ['class'] })

/* То, что ездит над страницей или лежит на видео и больших снимках */
const each = (sel: string, fn: (n: HTMLElement) => void) => document.querySelectorAll<HTMLElement>(sel).forEach(fn)
each('.hdr__bar', (n) => layer(n, { bezel: 20, bend: 44, filter: 'blur(5px) saturate(1.5)' }))
each('.menu', (n) => layer(n, { bezel: 26, bend: 60, filter: 'blur(14px) saturate(1.5)' }))
each('.totop', (n) => layer(n, { bezel: 20, bend: 40, filter: 'blur(1.5px) saturate(1.4)' }))
each('.btn--glass', (n) => layer(n, { bezel: 18, bend: 44, filter: 'blur(2px) saturate(1.4)' }))
each('.proof', (n) => layer(n, { bezel: 20, bend: 50, filter: 'blur(4px) saturate(1.4)' }))
each('.chip-dark, .plate', (n) => layer(n, { bezel: 14, bend: 30, filter: 'blur(3px) saturate(1.4)' }))
each('.geo__go', (n) => layer(n, { bezel: 14, bend: 30, filter: 'blur(2px) saturate(1.3)' }))
each('.nav__pill', (n) => lens(n, { bezel: 13, bend: 16 }))
document.documentElement.classList.add('glass')

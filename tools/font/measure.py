"""Сравнение шрифтов при равной высоте прописных: толщина штрихов и ширина строк.
py -3 tools/font/measure.py путь.ttf [путь2 ...]"""
import sys
import freetype
from fontTools.ttLib import TTFont
from fontTools.pens.boundsPen import BoundsPen

def cap(path):
    f = TTFont(path); gs = f.getGlyphSet(); p = BoundsPen(gs)
    gs[f.getBestCmap()[ord('H')]].draw(p)
    return p.bounds[3], f['head'].unitsPerEm

def face_at(path, px=600):
    c, upm = cap(path); fc = freetype.Face(path); fc.set_pixel_sizes(0, int(px * upm / c)); return fc

def runs(fc, ch, frac=.5):
    fc.load_char(ch, freetype.FT_LOAD_RENDER | freetype.FT_LOAD_NO_HINTING)
    b = fc.glyph.bitmap; buf = b.buffer; row = int(b.rows * frac); out = []; r = 0
    for x in range(b.width):
        if buf[row * b.pitch + x] > 127: r += 1
        elif r: out.append(r); r = 0
    return out + ([r] if r else [])

def width(fc, text):
    t = 0
    for ch in text:
        fc.load_char(ch, freetype.FT_LOAD_NO_HINTING); t += fc.glyph.advance.x / 64
    return round(t)

for p in sys.argv[1:]:
    fc = face_at(p)
    print(p.split('/')[-1], '| прописная', cap(p)[0])
    print('   И', runs(fc, 'И'), ' О', runs(fc, 'О'), ' Л', runs(fc, 'Л'), ' Е (горизонтали)', [len(runs(fc, 'Е', f)) for f in (.04,)], runs(fc, 'Н', .52))
    print('   СИЛЬНОЕ ОКРУЖЕНИЕ', width(fc, 'СИЛЬНОЕ ОКРУЖЕНИЕ'), ' ПРЕИМУЩЕСТВО', width(fc, 'ПРЕИМУЩЕСТВО'), ' ДЕЛОВАЯ ЖИЗНЬ', width(fc, 'ДЕЛОВАЯ ЖИЗНЬ'))

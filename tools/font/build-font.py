"""Delovaya Antiqua — заголовочный шрифт сайта «Деловой Жизни».

Производная от Forum (© 2011 Denis Masharov, SIL Open Font License 1.1).
Рисунок букв — Forum; доработка под плотность и ширину ST Rome, который
стоял на сайте в пробной версии:

  1. всё увеличено так, что прописные стали 0,70 кегля, как у ST Rome
     (у Forum 0,66) — сайт подогнан под эти размеры, кегли не трогаем;
  2. буквы немного шире (HSCALE);
  3. штрих наращён по контуру (FreeType FT_Outline_EmboldenXY): вертикальные
     толще горизонтальных — как в антикве, иначе контраст пропадает;
  4. межбуквенные промежутки чуть больше (TRACK);
  5. дорисован знак рубля ₽ — в Forum его нет, а на сайте он в цифрах.

Имя «Forum» по лицензии зарезервировано за автором, поэтому у производной
своё имя. Лицензия та же — OFL, файл лежит рядом со шрифтом.

Запуск:  py -3 tools/font/build-font.py
Нужны:   py -3 -m pip install fonttools brotli freetype-py
"""
import ctypes
import os
import sys

import freetype
from fontTools.ttLib import TTFont
from fontTools.ttLib.scaleUpem import scale_upem
from fontTools.ttLib.tables._g_l_y_f import GlyphCoordinates

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SRC = os.path.join(ROOT, 'tools', 'font', 'src', 'Forum-Regular.ttf')
OUT_DIR = os.path.join(ROOT, 'delolife', 'assets', 'fonts')
TMP = os.path.join(ROOT, 'tools', 'font', 'src', '_scaled.ttf')

# Подобрано замером против ST Rome Regular при равной высоте прописных
# (tools/font/measure.py): штрих 83–86 против 83–88, ширина строк −5…+0,5 %.
CAP_TARGET = 700      # высота прописных, единиц на 1000
HSCALE = float(os.environ.get('HSCALE', 1.10))
EMBOLDEN_X = int(os.environ.get('EMB_X', 24))   # прибавка к вертикальным штрихам
EMBOLDEN_Y = int(os.environ.get('EMB_Y', 16))   # прибавка к горизонтальным
TRACK = int(os.environ.get('TRACK', 18))        # добавка к ширине каждой буквы

FAMILY = 'Delovaya Antiqua'
PS_NAME = 'DelovayaAntiqua-Regular'


def scaled_copy():
    """Шаг 1: равномерный масштаб всего шрифта — контуров, метрик, кернинга."""
    f = TTFont(SRC)
    cap = f['OS/2'].sCapHeight
    k = (CAP_TARGET - EMBOLDEN_Y) / cap   # наращивание штриха добавит прописным EMBOLDEN_Y
    # Масштабируем сами, а не через fontTools.scaleUpem: в кернинге Forum
    # часть пар записана значением 32767 (ошибка исходника), и после
    # умножения оно не влезает в формат. Межстрочные метрики (ascent,
    # descent) не трогаем — строка в CSS задаётся line-height, а запас
    # над прописными у Forum большой.
    glyf, hmtx = f['glyf'], f['hmtx']
    for name in f.getGlyphOrder():
        g = glyf[name]
        if g.isComposite():
            for c in g.components:
                c.x, c.y = round(c.x * k), round(c.y * k)
        elif g.numberOfContours > 0:
            g.coordinates = GlyphCoordinates([(round(x * k), round(y * k)) for x, y in g.coordinates])
        adv, lsb = hmtx[name]
        hmtx[name] = (round(adv * k), round(lsb * k))
    # устаревшая таблица kern дублирует GPOS — браузеры берут GPOS
    if 'kern' in f:
        del f['kern']
    fix_kerning(f, k * HSCALE)
    f.save(TMP)
    return k


def fix_kerning(f, mul):
    """Кернинг: ×mul, мусорные значения — в ноль, и включить для кириллицы."""
    gpos = f['GPOS'].table
    dropped = 0
    def fix(v):
        nonlocal dropped
        if v is None or not hasattr(v, 'XAdvance'):
            return
        if abs(v.XAdvance) > 1000:
            v.XAdvance = 0; dropped += 1
        else:
            v.XAdvance = round(v.XAdvance * mul)
    for lk in gpos.LookupList.Lookup:
        for st in lk.SubTable:
            if lk.LookupType == 9:
                st = st.ExtSubTable
            if st.Format == 1:
                for ps in st.PairSet:
                    for r in ps.PairValueRecord:
                        fix(r.Value1)
            else:
                for c1 in st.Class1Record:
                    for c2 in c1.Class2Record:
                        fix(c2.Value1)
    # фича kern прописана только для латиницы — кириллица её не получала.
    # Даём те же правила скриптам cyrl и DFLT.
    import copy
    from fontTools.ttLib.tables import otTables
    recs = gpos.ScriptList.ScriptRecord
    latn = next(r for r in recs if r.ScriptTag == 'latn')
    for tag in ('DFLT', 'cyrl'):
        if not any(r.ScriptTag == tag for r in recs):
            r = otTables.ScriptRecord(); r.ScriptTag = tag; r.Script = copy.deepcopy(latn.Script)
            recs.append(r)
    recs.sort(key=lambda r: r.ScriptTag)
    gpos.ScriptList.ScriptCount = len(recs)
    print(f'кернинг: мусорных пар обнулено {dropped}, включён для DFLT и cyrl')


def embolden_and_widen(f):
    face = freetype.Face(open(TMP, "rb"))   # путь с кириллицей FreeType на Windows не открывает
    glyf, hmtx = f['glyf'], f['hmtx']
    order = f.getGlyphOrder()
    lib = freetype.raw
    lib.FT_Outline_EmboldenXY.argtypes = [ctypes.c_void_p, ctypes.c_long, ctypes.c_long]
    dx = EMBOLDEN_X / 2 + TRACK / 2       # сдвиг вправо: прибавка делится поровну на оба поля
    dy = EMBOLDEN_Y / 2                   # и вверх: линия шрифта остаётся на месте
    flags = freetype.FT_LOAD_NO_SCALE | freetype.FT_LOAD_NO_HINTING | freetype.FT_LOAD_NO_RECURSE
    for gid, name in enumerate(order):
        g = glyf[name]
        adv, lsb = hmtx[name]
        if g.isComposite():
            # составные (Ё, Й…) собраны из уже доработанных частей — двигаем
            # только смещения деталей по горизонтали вслед за масштабом
            for c in g.components:
                c.x = round(c.x * HSCALE)
        elif g.numberOfContours > 0:
            face.load_glyph(gid, flags)
            ol = face.glyph.outline
            n = ol.n_points
            if n != len(g.coordinates):
                sys.exit(f'{name}: FreeType дал {n} точек, а в шрифте {len(g.coordinates)}')
            # сначала растягиваем по ширине, потом наращиваем штрих —
            # так прибавка у штриха одинаковая, а не растянутая
            pts = ol._FT_Outline.points
            for i in range(n):
                pts[i].x = round(pts[i].x * HSCALE)
            lib.FT_Outline_EmboldenXY(ctypes.byref(ol._FT_Outline), EMBOLDEN_X, EMBOLDEN_Y)
            g.coordinates = GlyphCoordinates([(round(pts[i].x + dx), round(pts[i].y + dy)) for i in range(n)])
            g.recalcBounds(glyf)
        if adv:
            hmtx[name] = (round(adv * HSCALE) + EMBOLDEN_X + TRACK, round(lsb * HSCALE + dx))
    # левое поле в hmtx обязано совпадать с левым краем контура
    for name in order:
        g = glyf[name]
        if g.numberOfContours:
            g.recalcBounds(glyf)
            hmtx[name] = (hmtx[name][0], g.xMin)
    # кернинг — тоже по ширине
    if 'kern' in f:
        for t in f['kern'].kernTables:
            t.kernTable = {k: round(v * HSCALE) for k, v in t.kernTable.items()}


def add_ruble(f):
    """₽ = буква Р + горизонтальная перекладина через ножку ниже чаши."""
    glyf, hmtx, cmap = f['glyf'], f['hmtx'], f.getBestCmap()
    src = cmap[ord('Р')]
    g = glyf[src]
    if g.isComposite():
        sys.exit('Р составная — перекладину добавить не к чему')
    from fontTools.pens.ttGlyphPen import TTGlyphPen
    gs = f.getGlyphSet()
    pen = TTGlyphPen(gs)
    gs[src].draw(pen)
    # ножка Р: самая левая вертикаль. Ищем её края по точкам на середине высоты чаши
    coords = list(g.coordinates)
    ymid = CAP_TARGET * 0.25
    xs = sorted(x for x, y in coords if abs(y - ymid) < CAP_TARGET * 0.2)
    stem_l = min(x for x, y in coords)
    stem_r = xs[1] if len(xs) > 1 else stem_l + 90
    # толщина перекладины — как горизонталь чаши; высота — как в начертании знака
    bar = 58
    y0 = round(CAP_TARGET * 0.20)
    x0 = stem_l - 70
    x1 = stem_r + 230
    pen.moveTo((x0, y0)); pen.lineTo((x0, y0 + bar)); pen.lineTo((x1, y0 + bar)); pen.lineTo((x1, y0)); pen.closePath()
    ruble = pen.glyph()
    adv, lsb = hmtx[src]
    name = 'ruble'
    f.setGlyphOrder(f.getGlyphOrder() + [name])
    glyf[name] = ruble
    ruble.recalcBounds(glyf)
    hmtx[name] = (max(adv, x1 + 40), min(lsb, x0))
    for t in f['cmap'].tables:
        if t.isUnicode():
            t.cmap[0x20BD] = name
    if 'post' in f and hasattr(f['post'], 'extraNames'):
        pass
    f['maxp'].numGlyphs = len(f.getGlyphOrder())


def strip_hinting(f):
    """Хинтинг Forum написан под его контуры — после доработки он вреден.
    В браузерах заголовки рисуются сглаженными и без него."""
    for t in ('fpgm', 'prep', 'cvt ', 'hdmx', 'LTSH', 'VDMX'):
        if t in f:
            del f[t]
    for name in f.getGlyphOrder():
        g = f['glyf'][name]
        if hasattr(g, 'program'):
            from fontTools.ttLib.tables import ttProgram
            g.program = ttProgram.Program(); g.program.fromBytecode(b'')
    if 'gasp' in f:
        f['gasp'].gaspRange = {0xFFFF: 0x000F}


def rename(f):
    name = f['name']
    copyright_ = ('Copyright (c) 2011, Denis Masharov <denis.masharov@gmail.com>, '
                  'with Reserved Font Name "Forum". Modified 2026 for Delovaya Zhizn business club.')
    for rec in list(name.names):
        if rec.nameID in (1, 3, 4, 6, 16, 17, 21, 22):
            name.removeNames(nameID=rec.nameID)
    for nid, val in {0: copyright_, 1: FAMILY, 2: 'Regular', 3: f'{PS_NAME};2026',
                     4: f'{FAMILY} Regular', 5: 'Version 1.000', 6: PS_NAME,
                     13: 'This Font Software is licensed under the SIL Open Font License, Version 1.1.',
                     14: 'https://openfontlicense.org'}.items():
        name.setName(val, nid, 3, 1, 0x409)
        name.setName(val, nid, 1, 0, 0)
    f['OS/2'].usWeightClass = 400
    f['OS/2'].sCapHeight = CAP_TARGET


def main():
    k = scaled_copy()
    f = TTFont(TMP)
    embolden_and_widen(f)
    add_ruble(f)
    strip_hinting(f)
    rename(f)
    os.makedirs(OUT_DIR, exist_ok=True)
    ttf = os.path.join(ROOT, 'tools', 'font', 'src', f'{PS_NAME}.ttf')
    f.save(ttf)
    f.flavor = 'woff2'
    out = os.path.join(OUT_DIR, f'{PS_NAME}.woff2')
    f.save(out)
    os.remove(TMP)
    with open(os.path.join(ROOT, 'tools', 'font', 'src', 'OFL.txt'), encoding='utf-8') as s, \
         open(os.path.join(OUT_DIR, 'DelovayaAntiqua-OFL.txt'), 'w', encoding='utf-8') as d:
        d.write(s.read())
    print(f'масштаб ×{k:.3f}, ширина ×{HSCALE}, штрих +{EMBOLDEN_X}/{EMBOLDEN_Y}, разрядка +{TRACK}')
    print(f'{out}: {os.path.getsize(out) // 1024} КБ, глифов {len(f.getGlyphOrder())}')


if __name__ == '__main__':
    main()

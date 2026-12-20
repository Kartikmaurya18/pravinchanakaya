# Makes the light font files in src/assets/fonts from the full ones in node_modules/@fontsource.
#
# Every Hindi and English letter, joined letter and sign is kept, so this never needs to run again
# for a change of text. Run it only to change a font. What is left out: instructions that only old
# Windows screens use (40% of the size), and signs for Sanskrit and European languages.
#
# Usage, from the project folder:
#   pip install fonttools brotli
#   python scripts/fonts.py
import shutil
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont

SOURCE = Path('node_modules/@fontsource')
OUT = Path('src/assets/fonts')

FONTS = [('anek-devanagari', 'anek', 800), ('mukta', 'mukta', 400), ('mukta', 'mukta', 700)]
RUPEE = 0x20B9


def span(first, last):
    return list(range(first, last + 1))


# Vowels, consonants, the signs that join to them, letters with a dot, and full stops and digits
HINDI = (
    span(0x901, 0x903) + span(0x905, 0x90B) + span(0x90D, 0x939) + span(0x93C, 0x943) + [0x945]
    + span(0x947, 0x94D) + [0x950] + span(0x958, 0x95F) + span(0x964, 0x970)
    + [0x20, 0xA0, 0x200C, 0x200D, 0x25CC]
)
# Typewriter keys, then: © « ° ± ² ³ · » ¼ ½ ¾ × ÷ é – — ‘ ’ “ ” • … € ™ −
LATIN = span(0x20, 0x7E) + [
    0xA0, 0xA9, 0xAB, 0xB0, 0xB1, 0xB2, 0xB3, 0xB7, 0xBB, 0xBC, 0xBD, 0xBE, 0xD7, 0xF7, 0xE9,
    0x2013, 0x2014, 0x2018, 0x2019, 0x201C, 0x201D, 0x2022, 0x2026, 0x20AC, 0x2122, 0x2212,
]


def light(path, letters):
    font = TTFont(path)
    options = subset.Options()
    options.hinting = False
    options.glyph_names = False
    options.notdef_outline = True
    # The rules that join Hindi letters are on by default. Equal-width digits are used in the bills.
    options.layout_features = options.layout_features + ['tnum']
    subsetter = subset.Subsetter(options)
    subsetter.populate(unicodes=letters)
    subsetter.subset(font)
    return font


def add_rupee(latin, hindi):
    """The ₹ sign is only in the Hindi files. Copied over, or one ₹ makes an English page load all of Hindi."""
    glyph = hindi['glyf'][hindi.getBestCmap()[RUPEE]]
    assert not glyph.isComposite() and latin['head'].unitsPerEm == hindi['head'].unitsPerEm
    latin.setGlyphOrder(latin.getGlyphOrder() + ['rupee'])
    latin['glyf']['rupee'] = glyph
    latin['hmtx']['rupee'] = hindi['hmtx'][hindi.getBestCmap()[RUPEE]]
    for table in latin['cmap'].tables:
        if table.isUnicode():
            table.cmap[RUPEE] = 'rupee'


def save(font, name):
    font.flavor = 'woff2'
    font.save(OUT / name)
    print(f'{name}: {(OUT / name).stat().st_size / 1024:.0f} KB')


OUT.mkdir(parents=True, exist_ok=True)
for package, name, weight in FONTS:
    files = SOURCE / package / 'files'
    hindi_path = files / f'{package}-devanagari-{weight}-normal.woff2'
    latin = light(files / f'{package}-latin-{weight}-normal.woff2', LATIN)
    add_rupee(latin, TTFont(hindi_path))
    save(light(hindi_path, HINDI), f'{name}-hindi-{weight}.woff2')
    save(latin, f'{name}-latin-{weight}.woff2')
    # The fonts' licence (SIL Open Font License) has to travel with them
    shutil.copy(SOURCE / package / 'LICENSE', OUT / f'{name}-LICENSE.txt')

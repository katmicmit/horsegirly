"""Builds index.html (the homepage), sires.html, stables.html, quarterish.html (served at /sires, /stables and /quarterish) and sitemap.xml from the design file: python3 build.py path/to/ArrivalsBoard.dc.html
Then run: node prerender.cjs, which adds a plain copy of each page for search engines."""
import datetime, json, re, sys

SITE = 'https://horsegirly.com/'
source = open(sys.argv[1], encoding='utf8').read()
# The page titles live in the design file, which also uses them when someone moves between pages.
titles = dict(re.findall(r"(home|sires|stables|quarterish): '([^']*)'", re.search(r'const TITLES = \{(.*?)\};', source)[1]))
PAGES = [
    ('home', 'index.html', '', 'Foal Watch 2027 | HorseGirly',
     "A fan-made watchlist of quarter horse foals due in 2027: parents, due dates and arrivals from Running Springs "
     "(Katie Van Slyke), Hitchcock Quarter Horses and more."),
    ('sires', 'sires.html', 'sires', 'Quarter Horse Sires | HorseGirly',
     "The quarter horse sires behind the foals on Foal Watch 2027, ranked by number of foals, Super Sires show standing "
     "and estimated stud fee."),
    ('stables', 'stables.html', 'stables', 'Fantasy Stables | HorseGirly',
     "Quarter horse fantasy league: draft five foals due in 2027, name your stable and share it with friends."),
    ('quarterish', 'quarterish.html', 'quarterish', 'Quarterish',
     "The essential quarter horse news aggregator: show wins, big sales, top sires and ranch news, with a link to "
     "every source."),
]

def swap(pattern, new):
    global s
    s, n = re.subn(pattern, lambda m: new, s, count=1)
    assert n == 1, pattern

for name, file, path, short, about in PAGES:
    s = source
    swap(r'<html lang="en">', f'<html lang="en" data-page="{name}">')
    swap(r'<title>.*?</title>', f'<title>{titles[name]}</title>')
    swap(r'<meta name="description"[^>]*>', '\n'.join([
        f'<meta name="description" content="{about}">',
        f'<link rel="canonical" href="{SITE}{path}">',
        '<link rel="icon" href="favicon.svg" type="image/svg+xml">',
        '<link rel="icon" href="favicon.png" type="image/png" sizes="96x96">',
        '<link rel="apple-touch-icon" href="apple-touch-icon.png">',
        '<meta property="og:type" content="website">',
        '<meta property="og:site_name" content="' + ('Quarterish' if name == 'quarterish' else 'HorseGirly') + '">',
        f'<meta property="og:title" content="{short}">',
        f'<meta property="og:description" content="{about}">',
        f'<meta property="og:url" content="{SITE}{path}">',
        f'<meta property="og:image" content="{SITE}{"preview-quarterish.png" if name == "quarterish" else "preview.png"}">',
        '<meta property="og:image:width" content="1200">',
        '<meta property="og:image:height" content="630">',
        '<meta name="twitter:card" content="summary_large_image">',
        '<script type="application/ld+json">' + json.dumps({
            '@context': 'https://schema.org', '@type': 'WebSite', 'name': 'HorseGirly',
            'alternateName': 'HorseGirly Foal Watch', 'url': SITE, 'description': PAGES[0][4]}) + '</script>',
    ]))
    tag = '<script src="./support.js"></script>'
    swap(re.escape(tag), tag + '\n<script src="./links.js" defer></script>')
    # The page's own styles, so the plain copy looks right before the page starts.
    helmet = re.search(r'<helmet>(.*?)</helmet>', s, re.S)[1].strip()
    swap(r'</head>', helmet + '\n<style>x-dc{display:none}</style>\n</head>')
    open(file, 'w', encoding='utf8').write(s)

today = datetime.date.today().isoformat()
open('sitemap.xml', 'w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    + ''.join(f'<url><loc>{SITE}{p[2]}</loc><lastmod>{today}</lastmod></url>\n' for p in PAGES) + '</urlset>\n')

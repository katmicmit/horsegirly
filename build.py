"""Builds index.html (the homepage), sires.html, stables.html, quarterish.html (served at /sires, /stables and /quarterish) and sitemap.xml from the design file: python3 build.py path/to/ArrivalsBoard.dc.html
With a second folder, python3 build.py design.dc.html ../quarterish, Quarterish becomes its own website there, at quarterish.com, and quarterish.html here only forwards to it.
Then run: node prerender.cjs in each folder, which adds a plain copy of each page for search engines."""
import datetime, json, re, sys

SITE, NEWS = 'https://horsegirly.com/', 'https://quarterish.com/'
SPLIT = sys.argv[2] if len(sys.argv) > 2 else ''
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
    ('quarterish', 'quarterish.html', 'quarterish', 'Quarterish: The Essential Quarter Horse News Aggregator',
     "The essential quarter horse news aggregator: show wins, big sales, top sires and ranch news, with a link to "
     "every source."),
]

def swap(pattern, new):
    global s
    s, n = re.subn(pattern, lambda m: new, s, count=1)
    assert n == 1, pattern

for name, file, path, short, about in PAGES:
    s = source
    own = SPLIT and name == 'quarterish'  # Quarterish on its own website
    home, brand = (NEWS, 'Quarterish') if own else (SITE, 'HorseGirly')
    if own:
        file, path = SPLIT + '/index.html', ''
        s = s.replace('src="./banner.jpg"', 'src="data:,"')  # HorseGirly's banner never shows there
    swap(r'<html lang="en">', f'<html lang="en" data-page="{name}"' + (f' data-other="{SITE if own else NEWS}"' if SPLIT else '') + '>')
    swap(r'<title>.*?</title>', f'<title>{titles[name]}</title>')
    swap(r'<meta name="description"[^>]*>', '\n'.join([
        f'<meta name="description" content="{about}">',
        f'<link rel="canonical" href="{home}{path}">',
        *([] if own else ['<link rel="icon" href="favicon.svg" type="image/svg+xml">']),
        '<link rel="icon" href="favicon.png" type="image/png" sizes="96x96">',
        '<link rel="apple-touch-icon" href="apple-touch-icon.png">',
        '<meta property="og:type" content="website">',
        '<meta property="og:site_name" content="' + ('Quarterish' if name == 'quarterish' else 'HorseGirly') + '">',
        f'<meta property="og:title" content="{short}">',
        f'<meta property="og:description" content="{about}">',
        f'<meta property="og:url" content="{home}{path}">',
        f'<meta property="og:image" content="{home}{"preview-quarterish.png" if name == "quarterish" else "preview.png"}">',
        '<meta property="og:image:width" content="1200">',
        '<meta property="og:image:height" content="630">',
        '<meta property="og:image:alt" content="' + ('Quarterish, the essential quarter horse news aggregator' if name == 'quarterish' else 'HorseGirly, the quarter horse fantasy league') + '">',
        '<meta name="twitter:card" content="summary_large_image">',
        '<meta name="robots" content="max-image-preview:large">',
        # Tells search engines the site's name, who publishes it, its logo and when the page last changed.
        '<script type="application/ld+json">' + json.dumps({'@context': 'https://schema.org', '@graph': [
            {'@type': 'WebSite', '@id': home + '#site', 'name': brand, 'alternateName': 'Quarterish News' if own else 'HorseGirly Foal Watch',
             'url': home, 'description': about if own else PAGES[0][4], 'publisher': {'@id': home + '#org'}},
            {'@type': 'Organization', '@id': home + '#org', 'name': brand, 'url': home, 'logo': home + 'apple-touch-icon.png'},
            {'@type': 'CollectionPage', '@id': home + path + '#page', 'name': titles[name], 'url': home + path, 'description': about,
             'isPartOf': {'@id': home + '#site'}, 'dateModified': datetime.date.today().isoformat()}]}) + '</script>',
    ]))
    tag = '<script src="./support.js"></script>'
    swap(re.escape(tag), tag + '\n<script src="./links.js" defer></script>')
    # The page's own styles, so the plain copy looks right before the page starts.
    helmet = re.search(r'<helmet>(.*?)</helmet>', s, re.S)[1].strip()
    swap(r'</head>', helmet + '\n<style>x-dc{display:none}</style>\n</head>')
    open(file, 'w', encoding='utf8').write(s)

if SPLIT:
    open('quarterish.html', 'w', encoding='utf8').write(f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>{titles['quarterish']}</title>
<link rel="canonical" href="{NEWS}">
<script>location.replace('{NEWS}' + location.hash)</script>
<noscript><meta http-equiv="refresh" content="0; url={NEWS}"></noscript>
</head>
<body><p>Quarterish moved to <a href="{NEWS}">quarterish.com</a>.</p></body>
</html>
""")

today = datetime.date.today().isoformat()
def sitemap(folder, urls):
    open(folder + 'sitemap.xml', 'w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        + ''.join(f'<url><loc>{u}</loc><lastmod>{today}</lastmod></url>\n' for u in urls) + '</urlset>\n')
sitemap('', [SITE + p[2] for p in PAGES if not (SPLIT and p[0] == 'quarterish')])
if SPLIT:
    sitemap(SPLIT + '/', [NEWS])

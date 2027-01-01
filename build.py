"""Builds index.html (the homepage), sires.html, stables.html, quarterish.html (served at /sires, /stables and /quarterish) and sitemap.xml from the design file: python3 build.py path/to/ArrivalsBoard.dc.html
With a second folder, python3 build.py design.dc.html ../quarterish, Quarterish becomes its own website there, at quarterish.com, and quarterish.html here only forwards to it.
Then run: node prerender.cjs in each folder, which adds a plain copy of each page for search engines."""
import html, os, datetime, json, re, sys

SITE, NEWS = 'https://horsegirly.com/', 'https://quarterish.com/'
SPLIT = sys.argv[2] if len(sys.argv) > 2 else ''
source = open(sys.argv[1], encoding='utf8').read()
# The page titles live in the design file, which also uses them when someone moves between pages.
titles = dict(re.findall(r"(home|sires|stables|quarterish): '([^']*)'", re.search(r'const TITLES = \{(.*?)\};', source)[1]))
# Newsletter sign-up on Quarterish and the HorseGirly homepage (one shared newsletter): beehiiv's own form, by its form number (not a secret). If it can't load, for example because of an ad blocker,
# the page shows our own box instead, which saves the address to the Google Sheet.
BEEHIIV = """
<script>
(function () {
  function old(host) { host.closest('.qmail').setAttribute('data-old', ''); }
  // Two places on Quarterish: the newsletter box, and the one below the letter in About.
  function look() { document.querySelectorAll('#dc-root #bee, #dc-root #bee2').forEach(fill); }
  function fill(host) {
    if (host.firstChild) return;
    var form = document.createElement('script');
    form.async = true;
    form.src = 'https://subscribe-forms.beehiiv.com/v3/loader.js';
    form.setAttribute('data-beehiiv-form', '40390949-104b-4607-a19f-cf397dcce49f');
    form.onerror = function () { old(host); };
    host.appendChild(form);
    setTimeout(function () { if (!host.querySelector('iframe')) old(host); }, 8000);
  }
  document.addEventListener('DOMContentLoaded', function () { new MutationObserver(look).observe(document.body, { childList: true, subtree: true }); look(); });
})();
</script>"""
# The Google app on iPhone and iPad draws its address bar over the top of the page and doesn't tell the page. Only there, leave room for it.
GOOGLE_APP = "<script>if(navigator.userAgent.indexOf('GSA/')>-1&&navigator.userAgent.indexOf('Android')<0)document.documentElement.setAttribute('data-gsa','')</script>\n<style>html[data-gsa] body{padding-top:64px}html[data-gsa]{scroll-padding-top:124px}</style>"
# The New Year stars and greeting on both homepages (December 2026). Delete names/newyear.js to drop them.
NEW_YEAR = '\n<script>' + open('names/newyear.js', encoding='utf8').read() + '</script>' if os.path.exists('names/newyear.js') else ''
# HorseGirly's stars use its own rose and peach in place of Quarterish's blues.
NEW_YEAR_HG = NEW_YEAR.replace("'#2F5661'", "'#A04E55'").replace("'#8FB3BA'", "'#E3A38C'")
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
     "The essential quarter horse news aggregator: show wins, big sales, top sires, foal updates, fantasy foaling "
     "league and ranch news, with a link to every source"),
]

# Quarterish's category pages. Their stories and menu come from CATS in the design file; a new page needs a line here too.
CATS = [
    ('shows', 'Quarter Horse Show News: Reining, Cutting and Barrels | Quarterish', "Quarter horse show results: reining, cutting, barrel racing, rodeo, halter and the AQHA World Show, in short summaries with a link to every source."),
    ('racing', 'Quarter Horse Racing News: Futurities and Champions | Quarterish', "Quarter horse racing news: futurity winners, AQHA champions, leading racing sires and the Triple Crown's move to Texas, with a link to every source."),
    ('breeding', 'Quarter Horse Breeding and Sales News: Sires and Prices | Quarterish', "Quarter horse breeding and sales news: top prices, leading sires and AQHA breeding rules, in short summaries with a link to every source."),
] if SPLIT else []
# The menu both sites share. Then, only on Quarterish, "(What's an aggregator?)", which shows through a visitor's first day and then stays away in that browser (Kate, January 1, 2027).
MENU_HG = '\n<script id="q-menu">' + open('quarterish-pages/menu.js', encoding='utf8').read() + '</script>'
MENU = MENU_HG[:-9] + """
try{var k='q-first-visit',d=new Date().toDateString(),f=localStorage.getItem(k);if(!f)localStorage.setItem(k,d);else if(f!==d)document.documentElement.setAttribute('data-back','')}catch(e){}</script>"""

# The menu's styles on HorseGirly: its own pages, and its rose in place of Quarterish's brown.
def menu_look(block, where):
    return re.sub('#8A4F24|#7A4524|#8A4322', '#A04E55', block.replace('.qpage ', where + ' '))

# Katie's horses for the search box on both sites: registered name, barn name, facts, address. Foals in the list by year join when the main list doesn't have them.
def katies(base):
    say, rows, seen = (lambda t: html.unescape(re.sub(r'<[^>]+>', '', t)).strip()), [], set()
    page = open('names/katies-horses.html', encoding='utf8').read()
    for at, name, barn, text in re.findall(r'<li id="([^"]+)"><details><summary><h3>(.*?)</h3>(?: <span>(.*?)</span>)?</summary><p>(.*?)</p>', page):
        rows.append([say(name), say(barn), say(text).replace('Barn name not confirmed. ', '').split('. ')[0].rstrip('.'), base + 'katie-van-slyke-horses#' + at])
    assert len(rows) == page.count('<summary><h3>')
    seen = {r[0] for r in rows}
    for at, row in re.findall(r'<li id="([^"]+)">(<div class="n".*?)</li>', page, re.S):
        c = {k: say(v).replace('not found', '') for k, v in re.findall(r'<div class="(\w)"[^>]*>(.*?)</div>', row, re.S)}
        if c['n'] not in seen:
            facts = c['k'] + (f", by {c['s']}" if c['s'] else '') + (f" out of {c['d']}" if c['d'] else '')
            rows.append([c['n'] or c['b'], c['b'] if c['n'] else '', facts, base + 'katie-van-slyke-horses#' + at])
    return 'const KATIES = ' + json.dumps(rows, ensure_ascii=False) + ';'

def swap(pattern, new):
    global s
    s, n = re.subn(pattern, lambda m: new, s, count=1)
    assert n == 1, pattern

for name, file, path, short, about in PAGES + [('quarterish', c + '.html', c, t, a) for c, t, a in CATS]:
    s = source
    cat = path if path in [c[0] for c in CATS] else ''
    title = short if cat else titles[name]
    own = SPLIT and name == 'quarterish'  # Quarterish on its own website
    if SPLIT and not own:  # Quarterish's signed About section stays out of HorseGirly's code
        s, n = re.subn(r'<section id="q-about".*?</section>', '', s, flags=re.S)
        assert n == 1
    swap(r'const KATIES = \[\];', katies(SITE if own else './'))
    v = '?v=5' if own else ''
    home, brand = (NEWS, 'Quarterish') if own else (SITE, 'HorseGirly')
    if own:
        file, path = SPLIT + '/' + (file if cat else 'index.html'), cat
        s = s.replace('src="./banner.jpg"', 'src="data:,"')  # HorseGirly's banner never shows there
    if own:  # Plain white pages, and the menu's letters in every weight between 400 and 600
        s = re.sub(r'#(FDFCFA|FAF8F5)\b', '#FFFFFF', s).replace('Libre+Franklin:wght@400;500;600', 'Libre+Franklin:wght@400..600')
    else:
        swap(r'(?s)<style data-look="quarterish">.*?</style>\n', '')
        s = re.sub(r'<style data-look="menu">.*?</style>', lambda m: menu_look(m[0], '.hpage'), s, count=1, flags=re.S)
    swap(r'<html lang="en">', f'<html lang="en" data-page="{name}"' + (f' data-cat="{cat}"' if cat else '') + (f' data-other="{SITE if own else NEWS}"' if SPLIT else '') + '>')
    swap(r'<title>.*?</title>', f'<title>{title}</title>')
    swap(r'<meta name="description"[^>]*>', '\n'.join([
        f'<meta name="description" content="{about}">',
        f'<link rel="canonical" href="{home}{path}">',
        # Raise the number when an icon changes: browsers hold on to old ones.
        f'<link rel="icon" href="favicon.svg{v}" type="image/svg+xml">',
        f'<link rel="icon" href="favicon.png{v}" type="image/png" sizes="96x96">',
        f'<link rel="apple-touch-icon" href="apple-touch-icon.png{v}">',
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
            {'@type': 'CollectionPage', '@id': home + path + '#page', 'name': title, 'url': home + path, 'description': about,
             'isPartOf': {'@id': home + '#site'}, 'dateModified': datetime.date.today().isoformat()}]}) + '</script>',
    ]))
    tag = '<script src="./support.js"></script>'
    # Without this line the page fetches itself a second time. Right after an update that second copy can be newer than the first, and their styles mix.
    swap(re.escape(tag), '<script>window.__resources={}</script>\n' + tag + '\n<script src="./links.js" defer></script>' + (MENU if cat else MENU + BEEHIIV + NEW_YEAR if own else '\n<script src="./names.js" defer></script>' + MENU_HG + (BEEHIIV + NEW_YEAR_HG if name == 'home' else '')))
    # The page's own styles, so the plain copy looks right before the page starts.
    helmet = re.search(r'<helmet>(.*?)</helmet>', s, re.S)[1].strip()
    swap(r'</head>', helmet + '\n<style>x-dc{display:none}</style>\n' + GOOGLE_APP + '\n</head>')
    # The template (with its {{ placeholders }}) travels inside a script tag, which search engines and AI readers skip. The next line hands it to support.js
    # without putting it in the page, so the browser never tries to load an address that is still a placeholder.
    i, j = s.index('<x-dc>'), s.rindex('</x-dc>')
    hidden = s[i + 6:j].replace('</script', '<\\/script')
    assert '<!--' not in hidden
    s = s[:i] + '<script type="text/plain" id="page-template">' + hidden + "</script>\n<script>(function(){var t=document.getElementById('page-template'),x=document.createElement('x-dc'),h=document.implementation.createHTMLDocument('').createElement('x-dc');h.innerHTML=t.textContent.split('<\\\\/script').join('</script');Object.defineProperty(x,'innerHTML',{value:h.innerHTML});t.parentNode.replaceChild(x,t)})()</script>" + s[j + 7:]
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

# The registered name generator: names.js puts the small one on the homepage, beside the foal tabs, and /registered-name-generator is the full page.
# Both are made from the two files in names/. Answers stay in the visitor's browser.
mix = open('names/mix.js', encoding='utf8').read() + ''.join(open(f'names/{f}.js', encoding='utf8').read() for f in ('cookies', 'olde', 'latin'))
strip = open('names/homepage-strip.html', encoding='utf8').read().replace('/* names/mix.js goes here */', mix)
css, body, code = re.fullmatch(r'<style>(.*?)</style>\s*(<section.*?</section>)\s*<script>(.*)</script>\s*', strip, re.S).groups()
open('names.js', 'w', encoding='utf8').write(f"""// Made by build.py from names/homepage-strip.html.
(function () {{
var css = document.createElement('style'); css.textContent = {json.dumps(css)}; document.head.appendChild(css);
var html = {json.dumps(body, ensure_ascii=False)};
function fill(host) {{
host.innerHTML = html;
{code}
}}
// The homepage draws itself, so fill the space whenever it appears empty.
function look() {{ var host = document.querySelector('#dc-root #names'); if (host && !host.firstChild) fill(host); }}
look(); new MutationObserver(look).observe(document.body, {{ childList: true, subtree: true }});
}})();
""")
rules = '\n'.join(l for l in re.search(r'<helmet>(.*?)</helmet>', source, re.S)[1].splitlines() if re.match(r'\.(mast|tagline|bar|barin|menurow|mseek|mname|mchev|mpanel|mitem)\{', l)) + '\n' + menu_look(re.search(r'<style data-look="menu">(.*?)</style>', source, re.S)[1], '.site')
# The footer's hill and page links, taken from the design, for the plain pages below.
foot_css = re.search(r'/\* footer \*/\n(.*?)/\* end footer \*/', source, re.S)[1]
foot_hill = re.search(r'<svg class="hill".*?</svg>', source, re.S)[0]
foot_nav = re.sub(r' onClick="[^"]*"', '', re.search(r'<nav class="smap" aria-label="All pages">.*?</nav>', source, re.S)[0]).replace('"#share"', '"./#share"')
# Plain pages that borrow the site's masthead: the name generator, and Katie's horses by registered name (text in names/katies-horses.html).
for made, path, card in [('registered-name-generator', 'registered-name-generator', 'Registered Name Generator | HorseGirly'), ('katies-horses', 'katie-van-slyke-horses', "Katie Van Slyke's Horses by Registered Name | HorseGirly")]:
    page = open(f'names/{made}.html', encoding='utf8').read().replace('/* names/mix.js goes here */', mix).replace('/* names/form.js goes here */', open('names/form.js', encoding='utf8').read())
    get = lambda p: re.search(p, page)[1]
    for mark, new in [('<!-- SITE-HEAD -->', '\n'.join([
        '<link rel="icon" href="favicon.svg" type="image/svg+xml">', '<link rel="icon" href="favicon.png" type="image/png" sizes="96x96">', '<link rel="apple-touch-icon" href="apple-touch-icon.png">',
        '<meta property="og:type" content="website">', '<meta property="og:site_name" content="HorseGirly">', f'<meta property="og:title" content="{card}">',
        f'<meta property="og:description" content="{get(r'<meta name="description" content="([^"]*)"')}">', f'<meta property="og:url" content="{SITE}{path}">',
        f'<meta property="og:image" content="{SITE}preview.png">', '<meta name="twitter:card" content="summary_large_image">',
        GOOGLE_APP, '<script src="./links.js" defer></script>', '<script>if (/(^|\\.)horsegirly\\.com$/.test(location.hostname)) document.write(\'<script async data-goatcounter="https://horsegirly.goatcounter.com/count" src="https://gc.zgo.at/count.js"><\\/script>\')</script>', f'<style>{rules}\n.site a{{color:#1E1C1A;flex-shrink:0}}.site .logo{{font:500 clamp(40px,3.4vw,46px)/1.1 Newsreader,Georgia,serif;letter-spacing:-.02em;text-decoration:none}}.site .logo span{{color:#A04E55}}</style>'])),
        ('<!-- SITE-HEADER -->', '<div class="site"><div style="max-width:1296px;margin:0 auto;padding:10px clamp(20px,3.4vw,48px) 4px"><div class="mast"><div style="display:flex;align-items:center;gap:14px"><a href="./" class="logo">horse<span>girly</span></a><span class="tagline">Quarter horse fantasy league</span></div>'
         f'<div class="mside"><a href="{NEWS}" class="tonews">More Horse News <span class="nl">on <span style="font-weight: 600">Quarterish.com</span> ›</span></a><a href="./stables" class="tonews favs" style="font-weight:600">My Fantasy Stable</a></div></div></div></div>'
         f'<!-- SITE-MENU {dict(registered="league", katies="ranches")[made.split("-")[0]]} -->' + MENU_HG),  # prerender.cjs puts the homepage's menu here
        ('<!-- SITE-FOOTER -->', f'<div class="hpage"><style>{foot_css}</style>{foot_hill}<footer><div style="max-width:1296px;margin:0 auto;padding:0 clamp(20px,3.4vw,48px);display:flex;flex-wrap:wrap">{foot_nav}<p class="fend">{get(r"<!-- FOOTER-SAYS (.*?) -->")}</p></div></footer></div>')]:
        assert page.count(mark) == 1, mark
        page = page.replace(mark, new)
    open(f'{path}.html', 'w', encoding='utf8').write(page)

today = datetime.date.today().isoformat()
def sitemap(folder, urls):
    open(folder + 'sitemap.xml', 'w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        + ''.join(f'<url><loc>{u}</loc><lastmod>{today}</lastmod></url>\n' for u in urls) + '</urlset>\n')
sitemap('', [SITE + p[2] for p in PAGES if not (SPLIT and p[0] == 'quarterish')] + [SITE + 'registered-name-generator', SITE + 'katie-van-slyke-horses'])
if SPLIT:
    sitemap(SPLIT + '/', [NEWS] + [NEWS + c[0] for c in CATS] + sorted(NEWS + f[:-10] for f in os.listdir('quarterish-pages') if f.endswith('.body.html')))  # extra pages: run quarterish-pages/build_page.py after prerender.cjs

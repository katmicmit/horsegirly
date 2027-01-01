"""Makes a Quarterish extra page from its text file, borrowing the header, menu, banner and footer from the live index.html (run after prerender.cjs).
python3 build.py body.html path/to/quarterish/index.html OUT.html [draft]    With "draft" it makes the private preview."""
import datetime, json, re, sys
body, index, out = open(sys.argv[1], encoding='utf8').read(), open(sys.argv[2], encoding='utf8').read(), sys.argv[3]
draft = len(sys.argv) > 4
SITE = 'https://quarterish.com/'
get = lambda k: re.search(r'<!-- ' + k + r' (.*?) -->\n', body)[1]
title, about, path = get('TITLE'), get('ABOUT'), get('PATH')
body = re.sub(r'<!-- (TITLE|ABOUT|PATH) .*? -->\n', '', body)
head = index[:index.index('</head>')]
plain = index[index.index('<div id="plain">'):index.index('<script>new MutationObserver')]
top = plain[plain.index('<header>'):plain.index('<main ')]
foot = plain[plain.index('<svg class="hill"'):plain.index('</footer>') + 9]
# Search opens on the front page. The wide-page switch and the note form only work there.
top, n = re.subn(r'<button type="button" id="menu-search"[^>]*>(.*?)</button>', r'<a href="#search" class="mseek" style="text-decoration:none">\1</a>', top, flags=re.S)
assert n == 1
if path == '2027-show-dates':
    top = re.sub(r'(data-m="cal">.*?aria-current=)"false"', r'\1"page"', top, count=1, flags=re.S)
foot = re.sub(r'<div class="fside">.*?</div>', '', foot, flags=re.S)
top = re.sub(r'<h1 class="tagline"(.*?)</h1>', r'<span class="tagline"\1</span>', top, flags=re.S)
base = SITE if draft else './'
fix = lambda h: h.replace('href="#', f'href="{base}#').replace('href="./"', f'href="{base}"')
styles = '\n'.join(re.findall(r'<style[^>]*>.*?</style>', head, re.S))
fonts = re.search(r'<link rel="stylesheet" href="https://fonts[^>]*>', head)[0]
menu = re.search(r'<script id="q-menu">.*?</script>', head, re.S)[0]
links = re.search(r'<script src="\./links\.js[^>]*></script>', head)[0]
gsa = re.search(r"<script>if\(navigator\.userAgent.*?</script>", head)[0]
data = json.dumps({'@context': 'https://schema.org', '@graph': [
    {'@type': 'WebPage', '@id': SITE + path, 'url': SITE + path, 'name': title.split(' | ')[0], 'description': about, 'isPartOf': {'@id': SITE + '#site'}, 'publisher': {'@id': SITE + '#org'}, 'dateModified': datetime.date.today().isoformat()},
    {'@type': 'BreadcrumbList', 'itemListElement': [{'@type': 'ListItem', 'position': 1, 'name': 'Quarterish', 'item': SITE}, {'@type': 'ListItem', 'position': 2, 'name': title.split(':')[0], 'item': SITE + path}]}]})
live = f'''<meta name="description" content="{about}">
<link rel="canonical" href="{SITE}{path}">
<link rel="icon" href="favicon.svg?v=5" type="image/svg+xml">
<link rel="icon" href="favicon.png?v=5" type="image/png" sizes="96x96">
<link rel="apple-touch-icon" href="apple-touch-icon.png?v=5">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Quarterish">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{about}">
<meta property="og:url" content="{SITE}{path}">
<meta property="og:image" content="{SITE}preview-quarterish.png">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">{data}</script>
{links}
{gsa}'''
prev = '<meta name="claude:search" content="Private draft of a Quarterish results page for the 2026 NCHA Futurity: champions table, short summaries and source links.">'
strip = '<p style="margin:0;padding:4px 16px;background:#2F5661;color:#fff;font:12px/1.4 system-ui,sans-serif;text-align:center">Private draft. Not on the website.</p>' if draft else ''
html = f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>{'Draft: ' + title.split(':')[0] if draft else title}</title>
{prev if draft else live}
<meta name="viewport" content="width=device-width,initial-scale=1">
{fonts}
{styles}
{menu}
</head><body>
{strip}<div class="qpage" style="font-family:'Libre Franklin',system-ui,sans-serif;color:#1E1C1A;font-size:16px;line-height:1.5">
{fix(top)}{body if not draft else fix(body)}{fix(foot)}
</div></body></html>
'''
assert '{{' not in html and '\u2014' not in body
open(out, 'w', encoding='utf8').write(html)

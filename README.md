# HorseGirly

The website at horsegirly.com, a fan's watchlist of quarter horse foals.

- `index.html` is the homepage `sires.html` is the sires page, at horsegirly.com/sires, `quarterish.html` is Quarterish, the news page, at horsegirly.com/quarterish (its banner is `quarterish-banner.jpg`, its share picture `preview-quarterish.png`), and `stables.html` is the fantasy stables page, at horsegirly.com/stables. All three are built from the design file with `python3 build.py path/to/ArrivalsBoard.dc.html`, so change the design, not these files. Then run `node prerender.cjs`, which adds a plain copy of each page for search engines.
- `robots.txt`, `sitemap.xml`, `preview.png` and the icons are for search engines, shared links and browser tabs.
- `support.js` runs the page.
- `check-links.mjs` tests every outside link each morning and lists broken ones in `broken-links.json`.
- `barns.html` sends old /barns links to /stables and is written by hand.
- `barn-list.gs` runs in Google Apps Script and keeps the public list of fantasy stables in a Google Sheet. The website doesn't load it.
- `links.js` shows "We're fixing this link. Stay tuned!" in place of a broken link.
- `.github/workflows/site.yml` runs the link check and publishes the site.

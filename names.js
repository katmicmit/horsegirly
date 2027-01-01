// Made by build.py from names/homepage-strip.html.
(function () {
var css = document.createElement('style'); css.textContent = "\n@import url('https://fonts.googleapis.com/css2?family=Courier+Prime&display=swap');\n#names{align-self:center;position:relative;margin-left:auto}\n.rng{font:13px/1.45 'Libre Franklin',system-ui,sans-serif;color:#1e1c1a}\n.rng *{box-sizing:border-box;min-width:0}.rng [hidden]{display:none!important}\n.rng a{color:inherit;text-underline-offset:3px}.rng button{font:inherit;color:inherit;cursor:pointer;margin:0}\n.rng .chip{display:flex;align-items:center;gap:8px;height:32px;padding:0 12px;font-size:14px;border:1px solid #d5d0c8;border-radius:2px;background:#fff;font-weight:500;white-space:nowrap}.rng .chip svg{transition:transform .2s}.rng .chip[aria-expanded=true] svg{transform:rotate(180deg)}.rng .chip:hover,.rng .chip[aria-expanded=true]{border-color:#1e1c1a}\n.rng .rng-dots{display:flex;overflow:hidden}.rng .rng-dots i{width:6px;height:14px;background:#8fcbe6}.rng .rng-dots i:nth-child(2){background:#ffb27d}.rng .rng-dots i:nth-child(3){background:#fbd85d}.rng .rng-dots i:nth-child(4){background:#f7a8c4}\n.rng .rng-box{position:absolute;z-index:14;right:0;top:calc(100% + 8px);width:min(680px,calc(100vw - 40px));display:grid;grid-template-columns:minmax(0,1fr) 232px;background:#fff;border:1px solid #1e1c1a}\n.rng .rng-box:not(.on){display:none}\n.rng .rng-make{padding:16px;display:grid;gap:10px;align-content:start}\n.rng .rng-side{padding:16px;border-left:1px solid #d5d0c8;display:grid;gap:10px;align-content:start}\n.rng .rng-two{display:grid;grid-template-columns:1fr 1fr;gap:8px}\n.rng .rng-btn{position:relative;display:flex;align-items:center;justify-content:center;gap:8px;width:100%;height:36px;padding:0 12px;border:1px solid #1e1c1a;border-radius:2px;background:#fff;color:#1e1c1a;font-weight:600;white-space:nowrap;text-decoration:none}.rng .rng-btn:hover{background:#f4f0e8}\n.rng .rng-buy,.rng .rng-go{background:#1e1c1a;border-color:#1e1c1a;color:#fff}.rng .rng-buy:hover,.rng .rng-go:hover{background:#3d3933}\n.rng .rng-btn select{position:absolute;inset:0;width:100%;height:100%;opacity:0;font-size:16px;cursor:pointer}.rng .rng-btn:focus-within{outline:2px solid #1e1c1a;outline-offset:2px}\n.rng .rng-or{border-top:1px solid #e6e1d6;padding-top:10px;color:#625d55}.rng .rng-or b{color:#1e1c1a;font-weight:600}.rng .rng-ownit{display:grid;gap:10px}.rng .rng-or button{border:0;background:none;padding:0;min-height:20px;font-weight:600;color:#1e1c1a;text-decoration:underline;text-decoration-color:#b3ad9f;text-underline-offset:3px}\n.rng #rng-first{display:grid;gap:8px}.rng #rng-first:empty{display:none}\n.rng .rng-ask{display:grid;grid-template-columns:104px minmax(0,1fr);align-items:center;gap:10px;font-weight:500}\n.rng .rng-ask input{font:inherit;font-weight:400;width:100%;height:34px;margin:0;padding:0 10px;border:1px solid #8f897e;border-radius:2px;background:#fdf9f0;color:#1e1c1a;cursor:text}.rng .rng-ask input::placeholder{color:#736d64;opacity:1}.rng .rng-ask input:focus{background:#fff}\n.rng .rng-out{display:block;border:1px solid #d5d0c8;padding:2px 12px}.rng .rng-out:empty{display:none}\n.rng .rng-row{display:grid;grid-template-columns:minmax(0,1fr) auto auto;align-items:center;gap:0 12px;padding:5px 0;border-bottom:1px solid #e6e1d6}\n.rng .rng-name{font:15px/20px 'Courier Prime','Courier New',Courier,monospace;overflow-wrap:anywhere}.rng .rng-row small{font-size:12px;color:#625d55;white-space:nowrap}.rng .rng-row small.rng-why{grid-column:1/-1;white-space:normal;padding-bottom:2px}\n.rng .rng-copy,.rng .rng-again{border:0;background:none;padding:5px 0;text-decoration:underline;text-decoration-color:#b3ad9f;text-underline-offset:3px;font-weight:500}.rng .rng-copy{min-width:46px;text-align:right}.rng .rng-copy:hover,.rng .rng-again:hover{text-decoration-color:currentColor}\n.rng .rng-again{display:inline-flex;align-items:center;gap:6px;min-height:32px;color:#1e1c1a}\n.rng .rng-tip{padding:7px 0}\n.rng .rng-slips{display:flex;flex-wrap:wrap;gap:8px;padding:8px 0;border-bottom:1px solid #e6e1d6}.rng .rng-slip{flex:1 1 140px;padding:7px 9px;background:#fdf9f0;border:1px solid #e0d9ca;text-align:center;text-wrap:balance}\n.rng .rng-means{display:flex;flex-wrap:wrap;gap:2px 16px}.rng .rng-means b{font-weight:600}\n.rng mark{color:inherit;padding:0 2px;font-weight:600}.rng .rng-name mark{font-weight:400;padding:0}.rng .w1{background:#e5dcf2}.rng .w2{background:#f0e6cf}\n.rng .rng-side .rng-btn{padding:0 4px}.rng .rng-side strong{font-size:15px;font-weight:600}.rng .rng-side p{margin:0;color:#4a453e;text-wrap:pretty}\n.rng :focus-visible{outline:2px solid #1e1c1a;outline-offset:2px}\n@media (min-width:1160px){#names{margin-left:0}.rng .rng-box{right:auto;left:0}}\n@media (max-width:700px){#names{flex:1 1 100%;order:-1;margin:0 0 2px}.rng .chip{height:40px}.rng .rng-box{position:static;width:auto;margin:8px 0 6px;grid-template-columns:minmax(0,1fr)}.rng .rng-side{border-left:0;border-top:1px solid #d5d0c8}\n.rng{font-size:14px}.rng .rng-btn{height:46px;font-size:15px}.rng .rng-ask input{height:44px;font-size:16px}.rng .rng-name{font-size:16px}.rng .rng-copy,.rng .rng-again{min-height:44px}.rng .rng-row{padding:0}}\n@media (max-width:430px){.rng .rng-box input{padding:0 7px}.rng .rng-two{grid-template-columns:minmax(0,1fr)}.rng .rng-row{gap:0 10px}.rng .rng-row small i{display:none}}\n"; document.head.appendChild(css);
var html = "<section class=\"rng\" id=\"rng\" aria-label=\"Registered Name Generator, a game\"><form autocomplete=\"off\">\n<button type=\"button\" class=\"chip\" id=\"rng-chip\" aria-expanded=\"false\" aria-controls=\"rng-play\"><span class=\"rng-dots\" aria-hidden=\"true\"><i></i><i></i><i></i><i></i></span>Registered Name Generator<svg aria-hidden=\"true\" width=\"11\" height=\"11\" viewBox=\"0 0 14 14\" fill=\"none\" stroke=\"#1e1c1a\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2 4.500l5 5 5-5\"/></svg></button>\n<div class=\"rng-box\" id=\"rng-play\"><div class=\"rng-make\">\n<div class=\"rng-two\" id=\"rng-top\"><button type=\"button\" class=\"rng-btn rng-buy\" id=\"rng-random\"><svg aria-hidden=\"true\" width=\"16\" height=\"16\" viewBox=\"0 0 16 16\"><rect x=\"1\" y=\"1\" width=\"14\" height=\"14\" rx=\"3\" fill=\"#fff\"/><g fill=\"#1e1c1a\"><circle cx=\"5\" cy=\"5\" r=\"1.4\"/><circle cx=\"11\" cy=\"5\" r=\"1.4\"/><circle cx=\"8\" cy=\"8\" r=\"1.4\"/><circle cx=\"5\" cy=\"11\" r=\"1.4\"/><circle cx=\"11\" cy=\"11\" r=\"1.4\"/></g></svg>Random</button><span class=\"rng-btn\"><span aria-hidden=\"true\">Other naming options</span><svg aria-hidden=\"true\" width=\"10\" height=\"10\" viewBox=\"0 0 14 14\" fill=\"none\" stroke=\"#1e1c1a\" stroke-width=\"1.8\"><path d=\"M2 4.500l5 5 5-5\"/></svg><select id=\"rng-mode\" aria-label=\"Other naming options\"><option value=\"fun\">Fun questions</option><option value=\"cookie\">Fortune cookie</option><option value=\"old\">Shakespearean English</option><option value=\"latin\">Latin</option><option value=\"an\">Adjective + noun</option><option value=\"vn\">Verb + noun</option><option value=\"nv\">Noun + verb</option><option value=\"van\">Verb + adj. + noun</option><option value=\"par\">The parents’ names</option></select></span></div>\n<div class=\"rng-or\">Or make it yours: <b id=\"rng-kind\"></b><button type=\"button\" id=\"rng-back\" hidden></button></div>\n<div class=\"rng-ownit\" id=\"rng-own\"><div id=\"rng-first\"></div><button class=\"rng-btn rng-go\" id=\"rng-go\" type=\"submit\">Name it</button></div><div class=\"rng-out\" id=\"rng-name\" role=\"status\"></div></div>\n<div class=\"rng-side\"><strong>Want custom ideas?</strong><a class=\"rng-btn\" href=\"/registered-name-generator\">Open the full name builder →</a>\n<p>Names fit AQHA’s 20-character limit but may be taken. Check free on <a href=\"https://quarterhorseresource.com/home\">Quarter Horse Resource</a>.</p>\n<p>We never send or save your answers. If you register one, tag us and we may feature your horse.</p></div></div>\n</form></section>";
function fill(host) {
host.innerHTML = html;

{
// Registered name engine. Runs only in the visitor's browser: nothing is sent or saved.
const MAX = 20;
const WEAK = new Set('a an the of to is are was be been and or but for in on at by with that this it its will would can your my our his her their from as not very if when than then so into who which what has have had do does am i im shall may must just those one ill ive id'.split(' '));
const OKSTART = new Set('do just what who not my your those one'.split(' '));
const BAD = { test: n => rude(n) }; // the word list is in names/mix.js
const NOPE = /^(n\/?a|none?|nope|nothing|idk|dunno|unknown|not sure|no idea|no clue|\?+|-+|(i )?(don'?t|do not|never|can'?t|didn'?t|hate)\b.*|i have no\b.*|no .*)$/i;

function clean(s) {
  return String(s || '').replace(/[łŁ]/g, 'l').replace(/[øØ]/g, 'o').replace(/ß/g, 'ss').replace(/[æÆ]/g, 'ae')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/['’‘`´.]/g, '').replace(/\s*&\s*/g, ' N ').replace(/[^A-Za-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
}
const cap = w => /^[A-Z0-9]{2,3}$/.test(w) ? w : w.charAt(0).toUpperCase() + w.slice(1).toLowerCase();
const title = s => { const c = clean(s); return (c === c.toUpperCase() ? c.toLowerCase() : c).split(' ').filter(Boolean).map(cap).join(' '); };
const poss = w => /s$/i.test(w) ? w : w + 's';
const NOSING = /(ss|us|is|as|os)$/i;
const one = w => NOSING.test(w) ? w : /ies$/i.test(w) && w.length > 5 ? (/(cook|brown|smooth)ies$/i.test(w) ? w.slice(0, -1) : w.slice(0, -3) + 'y') : /(ch|sh|x|to|go)es$/i.test(w) ? w.slice(0, -2) : /s$/i.test(w) ? w.slice(0, -1) : w;
const many = w => /s$/i.test(w) ? w : /fruit$/i.test(w) ? w : /(ch|sh|x|tomato|mango)$/i.test(w) ? w + 'es' : /[^aeiou]y$/i.test(w) ? w.slice(0, -1) + 'ies' : w + 's';
const skip = s => { const t = String(s || '').trim(); return !t || NOPE.test(t) || !/[a-z]/i.test(clean(t)); };

// AQHA's rules, as its help pages give them.
function check(name) {
  const p = [];
  if (!name.trim()) return ['Type a name to check it.'];
  if (name.trim().length > MAX) p.push(`Too long by ${name.trim().length - MAX}. Spaces count too.`);
  if (/[^A-Za-z0-9 ]/.test(name)) p.push('Only plain letters, numbers and spaces. No punctuation.');
  if (/\d/.test(name) && !/^[^\d]*[^\d ] \d+$/.test(name.trim())) p.push('Numbers go at the end, after a space.');
  if (BAD.test(name)) p.push('AQHA asks for clean names.');
  return p;
}

const FRUITS = 'dragon fruit|passion fruit|star fruit|grapefruit|pineapple|watermelon|honeydew|cantaloupe|strawberr(?:y|ies)|blueberr(?:y|ies)|blackberr(?:y|ies)|raspberr(?:y|ies)|huckleberr(?:y|ies)|cranberr(?:y|ies)|cherr(?:y|ies)|peach(?:es)?|nectarines?|apricots?|plums?|mango(?:e?s)?|papayas?|bananas?|apples?|pears?|grapes?|oranges?|clementines?|tangerines?|lemons?|limes?|kiwis?|figs?|dates?|persimmons?|pomegranates?|coconuts?|guavas?|lychees?|melons?|avocados?|tomato(?:es)?|quinces?';
function fruitOf(s) {
  const c = clean(s), m = c.match(new RegExp('\\b(' + FRUITS + ')\\b', 'i'));
  if (m) return title(m[1]).split(' ').map((w, i, a) => i === a.length - 1 ? one(w) : w).join(' ');
  const w = title(c).split(' ').filter(x => !WEAK.has(x.toLowerCase()));
  if (!w.length || w[w.length - 1].length < 3) return '';
  const two = w.slice(-2).join(' ');
  return two.length <= 10 && w.length <= 2 ? two : one(w[w.length - 1]);
}
function granOf(s) {
  const w = title(s).split(' ').filter(x => !/^(great|grand|grandma|grandmother|granny|gran|nana|mrs|ms|miss|aunt|her|name|was|is|it|its|my|the|and|i|think|maybe|or|called|we)$/i.test(x) && !/\d/.test(x));
  return w.length ? w[0] : (/(granny|nana|grandma)/i.exec(s) || [''])[0].replace(/^./, x => x.toUpperCase());
}
function placeOf(s) {
  let t = String(s).split(/[,;(]/)[0];
  const m = t.match(/\b(?:in|near|outside|outside of)\s+(.+)$/i); if (m) t = m[1];
  return title(t).replace(/^(The|A|An|My|Our) /, '');
}
// Pull short, whole-sounding phrases out of a sentence.
function phrases(s, soft) {
  const out = [];
  for (const part of String(s).split(/[.,;:!?()"“”\n]+|\s[-–—]\s/)) {
    const w = title(part).split(' ').filter(Boolean), low = w.map(x => x.toLowerCase());
    for (let i = 0; i < w.length; i++) for (let j = i + 2; j <= Math.min(w.length, i + 5); j++) {
      const n = w.slice(i, j).join(' ');
      if (n.length > MAX || n.length < 6) continue;
      const whole = i === 0 && j === w.length;
      if (!whole && ((WEAK.has(low[i]) && !(i === 0 && OKSTART.has(low[i]))) || WEAK.has(low[j - 1]))) continue;
      const L = i === 0 || WEAK.has(low[i - 1]), R = j === w.length || WEAK.has(low[j]);
      if (!whole && !(L && R) && !(soft && (L || R))) continue;
      if (!low.slice(i, j).some(x => !WEAK.has(x) && x.length > 3)) continue;
      out.push(n);
    }
    const all = w.join('');
    if (w.length > 1 && w.join(' ').length > MAX && all.length <= MAX) out.push(all.charAt(0) + all.slice(1).toLowerCase());
  }
  return [...new Set(out)];
}
// Useful words from a parent's name, without the ranch letters.
function parentWords(s) {
  const own = String(s).replace(/\b\w+['’]s\b/gi, ' '); if (/[a-z]{3}/i.test(own)) s = own;
  const w = title(s).split(' ');
  if (w.length > 1 && w[0].length <= 3 && !/^(im|its|the|my|hot|red|big|one|joe|doc|a)$/i.test(w[0])) w.shift();
  return w.filter(x => x.length > 2 && !/\d/.test(x) && !WEAK.has(x.toLowerCase()) && !/^(ima|its|im|the|made)$/i.test(x));
}

const COAT = { sorrel: ['Copper', 'Red Hot', 'Cinnamon'], bay: ['Mahogany', 'Whiskey', 'Dark'], black: ['Midnight', 'Black Tie', 'Ink'], palomino: ['Golden', 'Honey', 'Gilded'], buckskin: ['Desert', 'Sandy', 'Butter'], gray: ['Silver', 'Smoky', 'Stormy'], roan: ['Frosted', 'Sugar', 'Misty'], dun: ['Dusty', 'Prairie', 'Dun'], cremello: ['Ivory', 'Pearl', 'Vanilla'] };
const SEX = { filly: ['Miss', 'Lady', 'Queen', 'Darlin'], colt: ['Mister', 'Boss', 'King', 'Outlaw'], '': ['Legend', 'Star', 'Rebel', 'Deluxe'] };

function build(a) {
  const c = [], unused = [];
  const add = (g, why, ...names) => names.forEach(n => c.push({ g, why, n }));
  const get = (k, f) => { if (!String(a[k] || '').trim()) return ''; if (skip(a[k])) { unused.push(k); return ''; } const v = f(a[k]); if (!v) unused.push(k); return v; };
  const F = get('fruit', fruitOf), G = get('gran', granOf), P = get('place', placeOf);
  const sire = get('sire', parentWords) || [], dam = get('dam', parentWords) || [];
  const coat = COAT[a.coat] || [], sex = SEX[a.sex] || SEX[''], col = coat[0] ? coat : ['Lucky', 'Wild', 'Royal'];
  const Fs = F && many(F), Gs = G && poss(G);

  if (F) {
    add('fruit', 'your fruit, dressed up', `${F} Moonshine`, `Stolen ${Fs}`, `Forbidden ${F}`, `${F} Pie Rebel`, `Sweet As ${F} Pie`, `Pick Of The ${Fs}`, `${F} Perfection`, `Ima ${F} Deluxe`, `One Hot ${F}`, ...(F === 'Peach' ? ['Just Peachy'] : []), `${Fs} N Dreams`, `${Fs} After Dark`, `Certified ${F}`);
    add('fruit2', coat[0] ? 'the foal’s color and your fruit' : 'your fruit with some swagger', ...col.map(x => `${x} ${F}`), ...sex.map(x => /Miss|Mister|Lady|Queen|King/.test(x) ? `${x} ${F}` : `${F} ${x}`));
  }
  if (G) {
    add('gran', 'your great-grandmother gets the credit', `Ask ${G} First`, `${G} Knows Best`, `Dont Tell ${G}`, `${Gs} Last Word`, `${Gs} Good Silver`, `${G} Said So`, `Miss ${G} Regrets`, `${Gs} Secret Recipe`, `Dressed Like ${G}`, `${Gs} Sunday Best`, `Hello ${G}`, `${G} Wouldnt Mind`, `Heavens To ${G}`);
    add('gran2', coat[0] ? 'the foal’s color and a family name' : 'a family name with some shine', ...col.map(x => `${x} ${G}`));
  }
  if (F && G) add('mix', 'your fruit and your great-grandmother', `${Gs} ${F} Pie`, `${Fs} For ${G}`, `${G} Stole ${Fs}`, `${Gs} ${F} Jam`, `${G} N ${Fs}`);
  if (P && (/\d/.test(P) || /\b(the|my|our|a|an)\s/i.test(a.place))) {
    const o = /\d/.test(P) ? '' : 'The ';
    add('place', 'the place you’d go', `Talk Of ${o}${P}`, `Back To ${o}${P}`, `Dreamin Of ${o}${P}`, `Take Me To ${o}${P}`, ...(o ? [`${P} Bound`, `${P} After Dark`, `${P} Royalty`] : [`Lost On ${P}`, `Queen Of ${P}`, `Runnin Down ${P}`]));
    if (G) add('mix2', 'your place and a family name', o ? `${P} ${G}` : `${G} On ${P}`);
    if (F && o) add('mix2', 'your fruit and your place', `${P} ${F}`);
  } else if (P) {
    const w = P.split(' '), p = P.length <= 12 ? P : w.slice(0, 2).join(' ').length <= 12 ? w.slice(0, 2).join(' ') : w[0];
    add('place', 'the place you’d go', `${p} Bound`, `Made In ${p}`, `${p} After Dark`, `Last Call In ${p}`, `Talk Of ${p}`, `${p} Royalty`, `Straight Outta ${p}`, `Meet Me In ${p}`, `${p} State Of Mind`, `Famous In ${p}`);
    if (F) add('mix2', 'your fruit and your place', `${p} ${F}`, `${p} ${Fs}`);
    if (G) add('mix2', 'your place and a family name', `${G} Of ${p}`, `${Gs} In ${p}`, `${p} ${G}`);
  }
  for (const [k, g, why] of [['fortune', 'fortune', 'straight from the cookie'], ['saying', 'saying', 'something you always say']]) {
    if (!String(a[k] || '').trim()) continue;
    if (!/[a-z]/i.test(clean(a[k])) || /^(n\/?a|none|idk|dunno|nothing|nope|i don'?t (know|remember).*)$/i.test(a[k].trim())) { unused.push(k); continue; }
    let ph = phrases(a[k]); if (!ph.length) ph = phrases(a[k], true);
    const solo = title(a[k]).split(' ').filter(x => !WEAK.has(x.toLowerCase()) && x.length > 3 && !/\d/.test(x));
    if (!ph.length && solo.length) ph = [`Simply ${solo[0]}`, `Say ${solo[0]}`, `${solo[0]} Deluxe`];
    if (!ph.length) { unused.push(k); continue; }
    ph.forEach(n => { add(g, /\s/.test(n) ? why : why + ', with the spaces squeezed out', n);
      const v = n.replace(/\bYou\b/g, 'U').replace(/\bAre\b/g, 'R').replace(/\bAnd\b/g, 'N').replace(/ings\b/g, 'ingz').replace(/ing\b/g, 'in');
      if (v !== n) add(g + 'z', why + ', with show-name spelling', v); });
    if (k === 'fortune') { if (G) add('mix', 'a cookie and a family name', `Fortune Favors ${G}`, `${Gs} Lucky Cookie`); if (F) add('mix', 'a cookie and your fruit', `Lucky ${F}`, `${F} Fortune`); }
  }
  const sx = sire.slice(-3), dx = dam.slice(-3), W = 'both parents, one word from each';
  for (const s of sx) for (const d of dx) if (s.toLowerCase() !== d.toLowerCase()) add('parents', W, `${s} ${d}`, `${d} ${s}`, `${s} N ${d}`);
  if (sx.length > 1 && dx.length) for (const d of dx) add('parents', 'the sire’s name and a word from the dam', `${sx.slice(-2).join(' ')} ${d}`, `${d} ${sx.slice(-2).join(' ')}`);
  for (const [ws, who] of [[sx, 'the sire'], [dx, 'the dam']]) for (const x of ws) {
    if (F) add('parmix', `a word from ${who}, plus your fruit`, `${x} ${F}`, `${F} ${x}`);
    if (G) add('parmix', `a word from ${who}, plus a family name`, `${x} ${G}`, `${Gs} ${x}`);
    if (!F && !G) add('parmix', `a word from ${who}`, `Simply ${x}`, `Ima ${x} Too`, `${col[0]} ${x}`);
  }
  const ok = c.filter(x => x.n.length <= MAX && !check(x.n).length).length;
  if (ok < 8) add('plain', 'a classic to get you started', ...col.flatMap(x => sex.map(y => /Miss|Mister|Lady|Queen|King/.test(y) ? `${y} ${x}` : `${x} ${y}`)), 'Worth The Wait', 'Late For Supper', 'Barn Door Open', 'Muddy Boots Only', 'Hold My Halter', 'Sundays Best Dress');

  return finish(c, a.letters, unused);
}
function finish(c, letters, unused) {
  const pre = clean(letters).replace(/[^A-Za-z]/g, '').slice(0, 3).toUpperCase(), seen = new Set(), list = [];
  for (const x of c) {
    let n = x.n.replace(/\s+/g, ' ').trim();
    if (/\b(\w+) \1\b/i.test(n)) continue;
    if (pre && (pre + ' ' + n).length <= MAX) n = pre + ' ' + n;
    const key = n.toLowerCase().replace(/ /g, '');
    if (n.length > MAX || check(n).length || seen.has(key)) continue;
    seen.add(key); list.push({ n, g: x.g, why: x.why });
  }
  return { list, unused };
}
// Word patterns: adjective, verb and noun. A visitor's own word replaces ours.
const ADJ = 'Golden Wild Midnight Reckless Royal Dusty Velvet Lucky Crimson Lonesome Diamond Electric Fancy Silver Restless Sweet Fearless Southern Stolen Famous Smokin Untamed Sassy Holy'.split(' ');
const VERB = 'chase steal ride call catch dance dream hunt trade race roll borrow follow spin tame whisper shine burn'.split(' ');
const VERB_THE = 'chase steal ride call catch race follow spin tame outrun'.split(' ');
const NOUN = 'Moonlight Thunder Whiskey Diamonds Trouble Stardust Lightnin Roses Daylight Dynamite Rain Honey Gold Silver Fire Magic Heaven Secrets Sunshine Satin'.split(' ');
const WHO = 'Outlaw Rodeo Rebel Legend Cadillac Gambler Heartbreaker Dreamer Playboy Bandit Socks Boots Sensation Encore'.split(' ');
const THING = 'Moon Thunder Storm Wind Night Fire River Stars Rain Lightnin Gold Sunrise'.split(' ');
const MOVE = 'Rollin Shinin Dancin Callin Risin Burnin Flyin Runnin Fallin Whisperin'.split(' ');
function ing(v) {
  const w = v.toLowerCase();
  if (w === 'outrun') return 'Outrunnin';
  if (/ing$/.test(w) && w.length > 5) return cap(w.slice(0, -1));
  if (/in$/.test(w) && w.length > 5) return cap(w);
  if (/ie$/.test(w)) return cap(w.slice(0, -2) + 'yin');
  if (/[^eoy]e$/.test(w)) return cap(w.slice(0, -1) + 'in');
  if (/^[^aeiou]*[aeiou][bdgklmnprt]$/.test(w)) return cap(w + w.slice(-1) + 'in');
  return cap(w + 'in');
}
function buildWords(mode, a, rnd = Math.random) {
  const c = [], unused = [], any = l => l[Math.floor(rnd() * l.length)];
  const mine = k => { if (!String(a[k] || '').trim()) return ''; const v = skip(a[k]) ? '' : title(a[k]).replace(/^(To|A|An|The) /, ''); if (!v || BAD.test(v)) { unused.push(k); return ''; } return v; };
  const A = mode === 'vn' || mode === 'nv' ? '' : mine('adj'), V = mode === 'an' ? '' : mine('verb').split(' ')[0], N = mine('noun');
  const adjs = [...ADJ, ...(COAT[a.coat] || []), ...(COAT[a.coat] || [])], who = [...WHO, ...NOUN, ...(a.sex ? SEX[a.sex].filter(x => !/Miss|Mister/.test(x)) : [])];
  for (let i = 0; i < 160; i++) {
    const j = A || any(adjs), v = V || any(VERB);
    let n, w;
    if (mode === 'an') { n = N || any(who); w = `${j} ${n}`; }
    else if (mode === 'vn') { if (i % 2) { n = N || any(THING); const v2 = V || any(VERB_THE); w = `${cap(/ing?$/i.test(v) && v.length > 5 ? ing(v2) : v2)} The ${n}`; } else { n = N || any(NOUN); w = `${ing(v)} ${n}`; } }
    else if (mode === 'van') { n = N || any(NOUN); w = `${ing(v)} ${j} ${n}`; }
    else { n = N || any(NOUN); w = `${n} ${V ? ing(V) : any(MOVE)}`; }
    const why = { an: 'an adjective and a noun', vn: 'a verb and a noun', van: 'a verb, an adjective and a noun', nv: 'a noun and a verb' }[mode];
    c.push({ n: w, why, g: N ? (V || mode === 'an' ? j : v) : n });
  }
  let r = finish(c, a.letters, unused);
  if (r.list.length < 7 && (A || V || N)) { // few ways to use every word: try the words in other orders, or one at a time
    const x = 'your words another way', add = (...w) => w.forEach((n, i) => c.push({ n, why: x, g: 'x' + i % 7 }));
    if (V && N) add(`${N} ${ing(V)}`, `${ing(V)} ${N}`, `Runnin On ${N}`, `${ing(V)} For ${N}`);
    if (A && N) add(`${A} ${N}`, `${A} N ${ing(V || any(MOVE))}`);
    for (let i = 0; i < 8; i++) { if (V) add(`Born To ${title(V)}`, `${ing(V)} ${any(NOUN)}`, `${any(NOUN)} ${ing(V)}`); if (N) add(`${any(ADJ)} ${N}`, `${ing(any(VERB_THE))} ${N}`); if (A) add(`${A} ${any(who)}`); }
    r = finish(c, a.letters, unused);
  }
  return r;
}
// Random: a US state, a short car name and a sweet word, two or three at a time.
const STATES = 'Alabama|Alaska|Arizona|Arkansas|California|Colorado|Connecticut|Delaware|Florida|Georgia|Hawaii|Idaho|Illinois|Indiana|Iowa|Kansas|Kentucky|Louisiana|Maine|Maryland|Massachusetts|Michigan|Minnesota|Mississippi|Missouri|Montana|Nebraska|Nevada|New Hampshire|New Jersey|New Mexico|New York|North Carolina|North Dakota|Ohio|Oklahoma|Oregon|Pennsylvania|Rhode Island|South Carolina|South Dakota|Tennessee|Texas|Utah|Vermont|Virginia|Washington|West Virginia|Wisconsin|Wyoming'.split('|');
const CARS = 'Mustang|Bronco|Camaro|Nova|Chevelle|Corvette|Impala|Charger|Cobra|Firebird|Bel Air|Malibu|El Camino|Ranchero|Pinto|Cutlass|Mini|Jeep|Skylark|Comet|Falcon|Fury|Dart|Maverick|Stingray|Riviera|Eldorado|Roadster'.split('|');
const SWEET = 'Darlin|Honey|Sweetheart|Sugar|Baby|Sweetie|Kisses|Crush|Valentine|Love|Hugs|Romance|Sweet Pea'.split('|');
const FOND = 'Sweet|Smitten|Darlin|Adored|Precious|Lovin|Beloved|Cherished|Dear|Honey|Sugar'.split('|');
function randomName(used, rnd = Math.random) {
  const any = l => l[Math.floor(rnd() * l.length)];
  for (let i = 0; i < 400; i++) {
    const s = any(STATES), c = any(CARS), w = any(SWEET), f = any(FOND), kind = rnd();
    const all = kind < .4 ? [`${s} ${w}`, `${s} ${w}`, `${f} ${s}`, `Love From ${s}`, `Kisses From ${s}`, `Smitten In ${s}`, `${s} Loves Me`, `My ${s} ${w}`]
      : kind < .6 ? [`${s} ${c}`] : kind < .8 ? [`${f} ${c}`, `${c} ${w}`, `My ${f} ${c}`] : [`${f} ${s} ${c}`];
    const ok = all.filter(n => n.length <= MAX && !check(n).length && !/\b(\w+) (\w+ )?\1\b/i.test(n) && !used.has(n));
    if (ok.length) { const n = any(ok); used.add(n); return n; }
  }
  used.clear(); return randomName(used, rnd);
}
// Names that mix the visitor's answers. build.py puts this into both the homepage strip and the full page.
// With two or more answers, every name uses at least two of them. One answer alone always gets a horse-name word added, and is never just handed back.
// Words AQHA wouldn't accept in a clean name. Kept scrambled, so nobody has to read them here.
const unmix = s => s.replace(/[a-z]/g, c => String.fromCharCode((c.charCodeAt(0) - 84) % 26 + 97)).split(' ');
let RUDE;
const rudeSets = () => RUDE = RUDE || { any: unmix('shpx shx cuhpx shd avttre avttn avtyrg snttbg ovgpu ovngpu orbgpu juber chffl chffv intvan nffubyr nefrubyr ohyyfuvg ubefrfuvg fuvgurnq fuvggl qvpxurnq pbpxfhpx zbgures oybjwbo unaqwbo wnpxbss wrexbss qvyqb betnfz znfgheo rwnphyng ohggcyht ohggubyr ohggshpx onyyfnpx ahgfnpx phzfubg tnatonat uvgyre anmv cbeab encvfg crqbcuvy cnrqbcuvy zbyrfg gvggvrf tbqqnza jrgonpx gbjryurnq enturnq fnaqavt puvanzna wvtnobb qhzonff wnpxnff onqnff sngnff yneqnff fznegnff xhxyhkxyna urvyuvg'), word: new Set(unmix('fuvg fulg fuvgr fug phag xhag qvpx qvx qlxr pbpx xbx cravf fyhg snt gjng jnax cevpx cvff penc gheq cbbc sneg nff nefr nmm gvg gvggl gvggvr obbo obbol obbovr avccyr phz wvmm frzra fcrez ubeal zvys qvys obare rerpgvba nany nahf erpghz fpebghz grfgvpyr pyvg pyvgbevf ihyin ynovn pbbpuvr pbbpu ubbxre fgevccre cebfgvghgr ubr ub gubg fxnax onfgneq qnza qnzzvg qnzavg uryy frk frkl frkhny ahqr anxrq cbea fzhg kkk xvaxl srgvfu oqfz vaprfg crqb encr encrq encvat xvyy xvyyre zheqre zheqrere fhvpvqr ylapu trabpvqr greebevfg ubybpnhfg xxx puvax tbbx fcvp xvxr pbba wnc cnxv ornare genaal ergneq ergneqrq fdhnj qnexvr erqfxva pbpnvar urebva zrgu penpxurnq fgsh jgs yzsnb tgsb obyybpxf ohttre jnaxre gbffre crpxre fpuybat jvrare uragnv guerrfbzr betl uhzc fhpx oybbqongu ohgg')), join: unmix('zvxruhag uhtuwnff oraqbire zvxrbkybat zvxrbkznhy qvkvrabezbhf frlzbheohggf vsfrrxnzl vfrrxnzl cungnff orajn wnpxzrbss ubbunu zbryrfgre'), ok: new Set(unmix('gurencvfg anmvef urebvar urebvarf wncrq wncrf pencrq pencrf gvggre gvggref gvggrerq juvggyre juvggyref pyvggre fcvprq fcvpvat fanmml fanmmvre ohggrq ohggref pbpxrq penccvr rintvangvba pbpxre pbpxref pbpxvat fcvpl fcvpre fcvprf qvpxre qvpxref qvpxva pbpxva pbpxvaf ubre ubrq gvgre gvgref xvxre pbbare wncrf nffl sntva phzva phzvat ohggrf ohggl ohggre ohggrel ohggrerq ohggva ohggvaf cevpxrq nanyl qvxrf ohggrf ohggbaf uryyrq uryyre uryyva zrgul wncre pbpxvyl ubl gvgrq gvgl cevpxref nffre ubva ubvat ubl pbxrq pbpxrf zrgurf frkrf gvgrf nffrf wncna wncva cnxva penpxl uhzcrq uhzcl uryyb uhzcf fhpxre fhppbe uhzcre uryyref ohggerff anmve')) };
// One word on its own. Whole words only, so Cassie, Dickinson and grapefruit are fine.
function rudeWord(w) {
  const R = rudeSets(), l = w.toLowerCase(), swap = l.replace(/[013457@$!+|]/g, c => ({ 0: 'o', 1: 'i', 3: 'e', 4: 'a', 5: 's', 7: 't', '@': 'a', $: 's', '!': 'i', '+': 't', '|': 'i' })[c]);
  const forms = new Set([l, /[a-z]/.test(l) ? swap : l].flatMap(x => [x, x.replace(/[^a-z]/g, ''), x.replace(/[^a-z]/g, '').replace(/(.)\1\1+/g, '$1'), x.replace(/[^a-z]/g, '').replace(/(.)\1\1+/g, '$1$1')]));
  for (const f of forms) {
    if (!f || R.ok.has(f)) continue;
    const thin = f.replace(/(.)\1+/g, '$1');
    if (!/therapist/.test(f) && R.any.some(b => f.includes(b) || thin.includes(b) && !/^[hn].*[ir]$/.test(b))) return true;
    if (R.word.has(f)) return true;
    const m = f.match(/^(.{2,}?)(s|z|es|ed|er|ers|in|ing|ins|y)$/); if (!m) continue;
    for (const end of ['s', 'z', 'es', 'ed', 'er', 'ers', 'in', 'ing', 'y']) if (f.endsWith(end)) { const b = f.slice(0, -end.length); if (R.word.has(b) || b.length > 3 && /(.)\1$/.test(b) && R.word.has(b.slice(0, -1))) return true; }
  }
  // Letters starred out, such as d*mn: we can't tell what it was, so leave it out.
  return /[a-z][*#%]+[a-z]/i.test(w);
}
// A whole name: each word, single letters in a row, and anything two words spell where they meet.
function rude(n) {
  const cut = String(n).replace(/([a-z])(?=[A-Z][a-z])/g, '$1~ ').split(/\s+/).filter(Boolean), w = cut.map(x => x.replace('~', '')); if (w.length !== String(n).split(/\s+/).filter(Boolean).length && String(n).split(/\s+/).some(rudeWord)) return true;
  if (w.some(rudeWord)) return true;
  const R = rudeSets(), low = w.map(x => x.toLowerCase().replace(/[^a-z0-9]/g, '')), all = low.join('');
  if (R.join.some(b => all.includes(b))) return true;
  for (const m of low.join(' ').match(/\b[a-z](?: [a-z]\b)+/g) || []) if (rudeWord(m.replace(/ /g, ''))) return true;
  const cuts = [], tight = []; let at = 0; low.forEach((x, i) => { at += x.length; cuts.push(at); if (cut[i].includes('~')) tight.push(at); }); cuts.pop();
  for (const b of [...R.any, ...R.word]) if (b.length > 2) for (let i = all.indexOf(b); i > -1; i = all.indexOf(b, i + 1)) if ((b.length > 3 ? cuts : tight).some(c => c > i && c < i + b.length)) return true;
  return false;
}
// Take the bad words out of an answer and keep the rest.
function scrub(s) {
  let w = String(s || '').split(/\s+/).filter(x => x && !x.split(/[-\/.,_]+/).some(rudeWord) && !rudeWord(x));
  if (rudeSets().join.some(b => w.join('').toLowerCase().replace(/[^a-z]/g, '').includes(b))) return '';
  if (w.length && rude(clean(w.join(' ')))) { // spelled out across words: keep only the longer words that are fine together
    w = w.filter(x => clean(x).length > 2); if (rude(clean(w.join(' ')))) w = w.filter((x, i) => !i || !rude(clean(w[i - 1] + ' ' + x))); }
  return w.join(' ');
}
const LUCKY = /^(luck|fortune|love|life|dreams?|journey|surprises?|treasures?|money|riches|success|happiness|friends?|friendship|adventures?|hearts?|stars?|smiles?|wealth|hope|future|secrets?|road|joy|wish|wishes|destiny|peace|gold|courage|victory|opportunity|opportunities|promise|magic|moon|sun|sky|ocean|mountains?|river|rain|storm|fire|wisdom|kindness|beauty|laughter|patience|romance|home|family|harmony|glory|honor|pride|prosperity|goodness|heaven|heavens|trouble|party|coffee|whiskey|sugar|honey|darlin|blessings?|miracles?|angels?|sunshine)$/i;
const MASS = /^(luck|fortune|love|life|money|success|happiness|friendship|wealth|hope|joy|destiny|peace|gold|courage|victory|magic|rain|fire|wisdom|kindness|beauty|laughter|patience|romance|home|harmony|glory|honor|pride|prosperity|goodness|heaven|trouble|coffee|whiskey|sugar|honey|sunshine|travel|work|weather|music|time|news|land|water|health|energy|freedom|justice|truth|faith|grace|fame|power|strength|business|advice|knowledge|flattery|butter|bread|cheese|chocolate|.*(ness|ity|ment|ship|ism|hood|tude))$/i;
// Doing words can't stand in for a thing, so they get their own patterns ("Believin Nanny").
const DOING = new Set('believe trust worry follow chase dream listen learn laugh try forgive forget remember choose act speak live ride run jump fly sing cry eat drink sleep work play win lose fight wander explore travel hustle save spend read write cook bark bite holler hush pray relax breathe start stop begin finish grow build plant climb swim walk dance hurry'.split(' '));
const FEEL = /^(happy|hungry|moist|sleepy|special|lucky|crispy|bold|brave|good|great|better|best|bad|sweet|early|late|long|hard|easy|short|high|low|tall|small|little|big|new|old|young|rich|poor|strong|kind|calm|quiet|loud|wild|free|warm|cold|cool|bright|dark|golden|silver|true|real|clever|wise|smart|pretty|handsome|lovely|friendly|pleasant|gentle|perfect|unexpected|previous|vegetarian|faraway|crazy|silly|busy|tired|fancy|funny|sunny|shiny|royal|secret|simple|sassy|bossy|stubborn|dubious|important|interesting|exciting|surprising|loving|amazing|charming|.{3,}(ous|ful|ive|able|ible|less))$/i;
const EDGE = new Set('try hour hours minute minutes week weeks month months tonight tomorrow will soon always never every everything everyone something someone anything anyone nothing nobody somebody some any more most much many about been being get gets got go goes going come comes coming make makes making take takes give gives keep keeps let lets put puts said say says tell tells wait waits waiting find finds found look looks looking see sees want wants need needs know knows known think thinks like likes there here now today tomorrow near only also too yet out up down off over under again because through after before between against yourself myself himself herself itself themselves themself ourselves you we they he she me him them us how why where while though although until since during without within toward towards upon own same other others another each both few such even still ever really very quite just maybe perhaps please thank thanks sorry yes no not dont cant wont didnt doesnt isnt arent wasnt couldnt shouldnt wouldnt youre youll youve theyre thats whats theres could should might pay pays paid seem seems feel feels felt become becomes bring brings brought happen happens show shows turn turns lead leads leave leaves meet meets begins starts stops ends works call calls ask asks use uses help helps mean means meant hold holds stand stands able sure soon often enough yall aint gonna wanna gotta cannot'.split(' '));
const ACTING = /^(?!(?:morning|evening|spring|string|king|ring|wing|thing|blessing|lightning|wedding|darling|earring|sterling|duckling)$).{2,}ing$/i;
// The heart of a sentence: its best word, with a describing word before it when there is one ("Life" and "Long Life").
function heart(s) {
  const w = [], cut = new Set();
  for (const part of String(s).split(/[.,;:!?()"“”\n]+/)) { title(part).split(' ').forEach(x => x && !/\d/.test(x) && w.push(x)); cut.add(w.length); }
  const low = w.map(x => x.toLowerCase()), good = i => w[i] && w[i].length > 2 && !WEAK.has(low[i]) && !EDGE.has(low[i]);
  const score = w.map((x, i) => { if (!good(i) || /(ly|ed)$/i.test(x) && !LUCKY.test(x)) return -1;
    if (FEEL.test(x) && !(LUCKY.test(x) && x.length > 5) || ACTING.test(x)) return -1;
    const after = /^(will|soon|to|you|we|they|i|not|dont|never|always|cant|just|please)$/.test(low[i - 1] || ''), doing = DOING.has(low[i]) && (i === 0 || cut.has(i) || after) || after && !LUCKY.test(x) && w.length > 2;
    if (doing) return -1;
    return (LUCKY.test(x) ? 20 : 0) + (good(i - 1) && !cut.has(i) && !DOING.has(low[i - 1]) ? 8 : 0) + Math.min(x.length, 9) - (/ing$/i.test(x) ? 6 : 0); });
  const i = score.reduce((b, v, j) => v > (b < 0 ? 0 : score[b]) ? j : b, -1);
  if (i < 0) { const d = low.findIndex((x, j) => DOING.has(x) || x === 'try' || good(j) && ACTING.test(x)), f = low.findIndex((x, j) => good(j) && FEEL.test(x)), z = d < 0 ? f < 0 ? low.findIndex((x, j) => good(j)) : f : d;
    return z < 0 ? null : z === d ? { verb: w[d], x: [] } : { feel: w[z], x: [] }; }
  const adj = good(i - 1) && !cut.has(i) && !DOING.has(low[i - 1]) && !/(ing|ly)$/.test(low[i - 1]) ? w[i - 1] : '', two = adj && adj + ' ' + w[i], lots = x => MASS.test(x.split(' ').pop()) && !/(opportun|commun|abil|c)ity$/i.test(x) ? x : /[^n]ess$|[aiou]ss$/i.test(x) ? x + "es" : many(x);
  return { one: w[i], two, adj: /^(long|hard|big|wet|stiff|naughty|dirty|hot|two|three|four|five|ten|other|next|last|first|new|old|right|left)$/i.test(adj) || cut.has(i) ? '' : adj, x: [two, w[i]].filter(Boolean), b: [two && lots(two), lots(w[i])].filter(Boolean), mass: MASS.test(w[i]) };
}
// A first car: the model without the year, brand or trim. Numbers can only end a name, so an F150 is "Ford", or "F 150" at the end.
const MAKES = /^(ford|chevy|chevrolet|honda|toyota|nissan|datsun|dodge|jeep|gmc|buick|pontiac|vw|volkswagen|bmw|mazda|subaru|hyundai|kia|mercury|oldsmobile|olds|plymouth|chrysler|cadillac|lincoln|saturn|geo|isuzu|mitsubishi|suzuki|acura|lexus|infiniti|audi|volvo|saab|fiat|mercedes|benz|porsche|tesla|amc|studebaker)$/i;
const BODY = /^(sedan|coupe|hatchback|convertible|wagon|van|minivan|suv|car|sport|limited|turbo|diesel|gti|gt|le|se|si|lx|ex|dx|xl|xlt|ls|ss|rs|sr|slt|used|old|beat|beater|up|red|blue|white|black|green|silver|gold|tan|brown|yellow|gray|grey|little|big|crappy|rusty|dads?|moms?|grandmas?|was|think|had|got|drove)$/i;
const CODES = { s10: 'Chevy', c10: 'Chevy', k5: 'Blazer', k10: 'Chevy', rav4: 'Toyota', b2000: 'Mazda', '240z': 'Datsun', '280z': 'Datsun', gto: 'Goat', escort: 'Ford', probe: 'Ford', hummer: 'Humvee', crv: 'Honda', hrv: 'Honda', crx: 'Honda', '300zx': 'Nissan', '350z': 'Nissan', '370z': 'Nissan' };
function carOf(s) {
  const w = title(String(s).replace(/\b([ch]r)-v\b/gi, '$1v').replace(/\bmodel [s3xy]\b/gi, '').replace(/\bmodel ([ta])\b/gi, 'Tin Lizzie').replace(/\bgrand am\b/gi, 'Grand Amm').replace(/\b([a-z]{1,2})[- ](\d{1,4})\b/gi, '$1$2')).split(' ').filter(Boolean), low = w.map(x => x.toLowerCase()), f = low.find(x => /^f\d{3}$/.test(x));
  const tail = f ? 'F ' + f.slice(1) : '', code = f ? 'Ford' : low.map(x => CODES[x]).find(Boolean); if (code) return { k: code, tail };
  const left = w.filter(x => !/\d/.test(x) && x.length > 1 && !WEAK.has(x.toLowerCase()) && !/^(we|first)$/i.test(x)), models = left.filter(x => !MAKES.test(x) && !BODY.test(x));
  if (models.length) { const i = models.findIndex((x, j) => models[j + 1] && /^(grand|gran|bel|el|monte|crown|land|santa|trans|pt|park|town|tin|dirt)$/i.test(x)); return { k: (i > -1 ? models[i] + ' ' + models[i + 1] : models[0]).replace('Amm', 'Am'), tail }; }
  const last = left.find(x => MAKES.test(x)) || left.find(x => /^(van|minivan|wagon|convertible|beater|turbo)$/i.test(x)); return last ? { k: last, tail } : null;
}
function mixAnswers(a) {
  const c = [], unused = [], pre = a.letters;
  const add = (g, why, ...names) => names.forEach(n => n && c.push({ g, why, n }));
  const get = (k, f) => { if (!String(a[k] || '').trim()) return null; const v = (k === 'fortune' || k === 'saying' ? /^(n\/?a|none|idk|dunno|nothing|nope|i don'?t (know|remember).*)$/i.test(a[k].trim()) || !/[a-z]/i.test(clean(a[k])) : skip(a[k])) ? null : f(a[k]); if (!v || !v.length && Array.isArray(v)) { unused.push(k); return null; } return v; };
  const F = get('fruit', x => fruitOf(x).replace(/([a-z]{2,}(?:[^aious]|[cdhtgrl]o))s$/i, '$1')), G = get('gran', granOf), P = get('place', placeOf), K0 = get('car', carOf), K = K0 && K0.k, C = get('fortune', heart), S = get('saying', heart);
  const sire = get('sire', parentWords), dam = get('dam', parentWords), coat = COAT[a.coat] || [], sex = a.sex ? SEX[a.sex] : [];
  const Fs = F && many(F), Gs = G && poss(G), f1 = F && / /.test(F) ? F.split(' ')[0] : F;
  const the = P && /\b(the|my|our|a|an)\s/i.test(a.place) ? 'The ' : '', p = P && (P.length <= 12 ? P : P.split(' ')[0]), num = P && /\d/.test(P);

  if (F && G) { const w = 'your fruit and your great-grandmother';
    add('fg', w, `${Gs} ${F} Pie`, `${Fs} For ${G}`, `${G} Stole ${Fs}`, `${Gs} Lucky ${F}`, `${Gs} ${F} Jam`, `${G} Loves ${Fs}`, `${Gs} Wild ${F}`, `${F} Pie For ${G}`, `${Gs} Last ${F}`, `${Gs} Sweet ${F}`, `Ask ${G} For ${Fs}`, `Miss ${G} ${F}`, `${Gs} ${F} Whiskey`, ...(F.length + G.length > 13 ? [`${F} ${G}`, `${G} ${F}`] : []));
    if (f1 !== F) add('fg', w, `${Gs} ${f1}`, `${Gs} Wild ${f1}`, `${G} The ${f1}`); }
  if (K) { const w = x => `${x} and your first car`, t = K0.tail;
    if (F) add('fk', w('your fruit'), `${f1} ${K}`, `${K} N ${Fs}`, `Wild ${f1} ${K}`, `Sweet ${f1} ${K}`, `${F} Pie N ${/s$/.test(K) ? K : K + 's'}`, `${K} Full Of ${Fs}`, `Midnight ${f1} ${K}`, `Turbo ${f1} ${K}`, `Muddy ${f1} ${K}`, `One Fast ${f1} ${K}`, t && `${F} ${t}`, t && `${Fs} N ${t}`);
    if (G) add('gk', w('your great-grandmother'), `${Gs} ${K}`, `${Gs} Fast ${K}`, `${Gs} Red ${K}`, `${G} Drives A ${K}`, `${G} Stole The ${K}`, `Miss ${G} ${K}`, `${K} For ${G}`, `${Gs} Muddy ${K}`, `${Gs} Getaway ${K}`, `${G} N The ${K}`, `Wild ${G} ${K}`, t && `${Gs} ${t}`, t && `Miss ${G} ${t}`);
    if (F && G) add('fgk', 'three of your answers', `${Gs} ${f1} ${K}`, `${G} ${f1} ${K}`, `${Gs} ${K} N ${Fs}`, `Miss ${G} ${f1} ${K}`);
    if (P && !num) add('pk', w('your place'), `${p} ${K}`, `${p} Bound ${K}`, `Wild ${p} ${K}`, ...(the ? [] : [`${K} In ${p}`]));
    for (const [k, H] of [['c', C], ['s', S]]) if (H && H.one) add('k' + k, w(k === 'c' ? 'your cookie' : 'your favorite saying'), `${H.one} ${K}`, `${K} N ${H.b.at(-1)}`, H.adj && `${H.adj} ${K}`);
  }
  for (const [k, H, w] of [['c', C, 'cookie'], ['s', S, 'favorite saying']]) { if (!H) continue;
    const wf = `your fruit and your ${w}`, wg = `your great-grandmother and your ${w}`;
    if (H.verb) { const v = H.verb, d = ing(v);
      if (F) add('f' + k, wf, `${d} ${f1}`, `${f1} ${d}`, `${d} For ${Fs}`, `${Fs} N ${d}`);
      if (G) add('g' + k, wg, `${d} ${G}`, `${G} ${d}`, `${Gs} ${d} Again`, `${d} For ${G}`);
      continue; }
    if (H.feel) { const v = H.feel;
      if (F) add('f' + k, wf, `${v} ${F}`, `${v} ${Fs}`, `One ${v} ${F}`, `Simply ${v} ${F}`, `${v} ${F} Pie`);
      if (G) add('g' + k, wg, `${v} ${G}`, `Miss ${v} ${G}`, `${G} Got ${v}`, `One ${v} ${G}`);
      if (F && G) add('fg' + k, 'three of your answers', `${Gs} ${v} ${F}`, `${v} ${F} For ${G}`);
      if (P && !num) add('p' + k, `your place and your ${w}`, `${v} In ${the}${p}`);
      continue; }
    if (F) { if (F.length + H.one.length > 13 && !/s$/.test(H.one)) add('f' + k, wf, `${H.one} ${F}`);
      for (const x of H.b) add('f' + k, wf, `${Fs} N ${x}`, `${x} N ${Fs}`, `${F} Pie N ${x}`, `${Fs} Bring ${x}`); if (H.mass) for (const x of H.x) add('f' + k, wf, `${F} For ${x}`);
      add('f' + k, wf, `${f1} ${H.one}`, `Sweet ${f1} ${H.one}`, `Wild ${f1} ${H.one}`, H.adj && `${H.adj} ${F}`); }
    if (G) { for (const x of H.b) add('g' + k, wg, `${x} For ${G}`, `${G} Brings ${x}`, `${G} Found ${x}`, `${G} N ${x}`);
      for (const x of H.x) add('g' + k, wg, `${Gs} ${x}`); add('g' + k, wg, `${Gs} Sweet ${H.one}`, `${Gs} Secret ${H.one}`, H.adj && `${H.adj} ${G}`); }
    if (F && G) add('fg' + k, 'three of your answers', `${Gs} ${f1} ${H.one}`, ...H.b.flatMap(x => [`${x} N ${Gs} ${Fs}`, `${x} N ${Gs} ${F}`]), H.adj && `${Gs} ${H.adj} ${F}`);
    if (P && !num) add('p' + k, `your place and your ${w}`, `${p} ${H.one}`, ...H.b.map(x => `${x} Of ${the}${p}`), ...(the ? [] : H.b.map(x => `${x} In ${p}`)), !the && H.adj && `${H.adj} ${p}`);
  }
  if (C && S && C.one && S.one) add('cs', 'your cookie and your favorite saying', `${C.b.at(-1)} N ${S.b.at(-1)}`, `${S.b.at(-1)} N ${C.b.at(-1)}`);
  if (S && G) phrases(a.saying).filter(n => / /.test(n)).forEach(n => add('gs', 'something you say and your great-grandmother', `${G} Says ${n}`, `${n} ${G}`));
  if (P && F) add('pf', 'your fruit and your place', ...(num ? [`${Fs} On ${P}`] : [`${p} ${F}`, `${p} ${Fs}`, `${F} Of ${the}${p}`, `Wild ${p} ${F}`, ...(the ? [] : [`${Fs} In ${p}`])]));
  if (P && G) add('pg', 'your place and a family name', ...(num ? [`${G} On ${P}`] : [`${G} Of ${the}${p}`, `Miss ${G} Of ${the}${p}`, `${p} ${G}`, ...(the ? [] : [`${G} Goes To ${p}`, `${G} Does ${p}`])]));
  for (const x of coat) { if (F) add('coat', 'the foal’s color and your fruit', `${x} ${F}`); if (G) add('coat', 'the foal’s color and a family name', `${x} ${G}`); if (C && C.one) add('coat', 'the foal’s color and your cookie', `${x} ${C.one}`); if (p && !the && !num) add('coat', 'the foal’s color and your place', `${x} In ${p}`); }
  for (const x of sex) { const front = /Miss|Mister|Lady|Queen|King/.test(x); if (F) add('sex', 'your fruit, for a ' + a.sex, front ? `${x} ${F}` : `${F} ${x}`); if (G && front) add('sex', 'a family name, for a ' + a.sex, `${x} ${G}`); if (C && C.one) add('sex', 'your cookie, for a ' + a.sex, `${C.one} ${x}`); }
  if (sire && dam) { const sx = sire.slice(-3), dx = dam.slice(-3), W = 'both parents, one word from each';
    for (const s of sx) for (const d of dx) if (s.toLowerCase() !== d.toLowerCase()) add('par ' + s + d, W, `${s} ${d}`, `${d} ${s}`, `${s} N ${d}`, `Lucky ${s} ${d}`, `One ${d} ${s}`);
    for (const d of dx) if (sx.length > 1) add('par long', 'the sire’s name and a word from the dam', `${sx.slice(-2).join(' ')} ${d}`, `${d} ${sx.slice(-2).join(' ')}`);
  }
  const tidy = () => { const r = finish(runs(c).filter(x => { const w = x.n.toLowerCase().split(' ').filter(y => y !== 'n' && y !== 'the'); return new Set(w).size === w.length; }), pre, unused); return r; };
  let r = tidy(); if (r.list.length > 5) return r;
  const first = c.length; // long answers: keep what mixes, then fill in with one answer at a time

  // One answer, or two that are too long to share 20 characters.
  if (F) add('f', 'your fruit, dressed up', `${F} Moonshine`, `Stolen ${Fs}`, `Forbidden ${F}`, `${F} Pie Rebel`, `Sweet As ${F} Pie`, `Pick Of The ${Fs}`, `One Hot ${F}`, `${Fs} N Dreams`, `${Fs} After Dark`, `Certified ${F}`, `Lucky ${F}`, `Royal ${F}`, `Wild ${f1}`);
  if (G) add('g', 'your great-grandmother gets the credit', `Ask ${G} First`, `${G} Knows Best`, `Dont Tell ${G}`, `${Gs} Last Word`, `${Gs} Good Silver`, `Miss ${G} Regrets`, `${Gs} Secret Recipe`, `Dressed Like ${G}`, `${Gs} Sunday Best`, `Heavens To ${G}`, `Royal ${G}`, `Wild ${G}`);
  for (const [g, H] of [['c', C], ['s', S]]) if (H && H.verb) add(g, 'a word from your answer', `Born To ${title(H.verb)}`, `Still ${ing(H.verb)}`, `${ing(H.verb)} Again`, `${ing(H.verb)} Darlin`, `Midnight ${ing(H.verb)}`, `Keep On ${ing(H.verb)}`);
    else if (H && H.feel) add(g, 'a word from your answer', `Simply ${H.feel}`, `${H.feel} Darlin`, `One ${H.feel} Rebel`, `${H.feel} N Famous`, `${H.feel} After Dark`, `${H.feel} Legend`);
    else if (H) { const w = g === 'c' ? 'your cookie, with some swagger' : 'something you say, with some swagger';
    for (const x of H.b) add(g, w, `Chasin ${x}`, `Born For ${x}`, `${x} N Roses`, `Promise Me ${x}`, `${x} Deluxe`, H.mass && `Here Comes ${x}`, `Whiskey N ${x}`);
    add(g, w, `Lucky ${H.one}`, `Wild ${H.one}`, `Midnight ${H.one}`); }
  if (S) phrases(a.saying).filter(n => / /.test(n)).forEach(n => add('s', 'something you always say', `Mama Said ${n}`, `${n} Baby`, `${n} Darlin`, `Just Say ${n}`));
  if (P) add('p', 'the place you’d go', ...(num ? [`Lost On ${P}`, `Queen Of ${P}`, `Runnin Down ${P}`] : [`${p} Bound`, `${p} After Dark`, `${p} Royalty`, `Talk Of ${the}${p}`, `Back To ${the}${p}`, `Dreamin Of ${the}${p}`, ...(the ? [] : [`Made In ${p}`, `Last Call In ${p}`, `Meet Me In ${p}`, `Straight Outta ${p}`])]));
  for (const [ws, who] of [[sire, 'the sire'], [dam, 'the dam']]) if (ws) ws.slice(-3).forEach(x => add('w' + x, `a word from ${who}`, `Simply ${x}`, `Ima ${x} Too`, `Lucky ${x}`, `${x} Deluxe`, `One Hot ${x}`, `Certified ${x}`));
  if (K) add('k', 'your first car, dressed up', `Midnight ${K}`, `Muddy ${K}`, `Runaway ${K}`, `${K} After Dark`, `Full Throttle ${K}`, `Dirt Road ${K}`, `Stolen ${K}`, `One Fast ${K}`, `${K} Joyride`, `Hot Rod ${K}`, `Lucky ${K}`, `Wild ${K}`, `Backroad ${K}`, K0.tail && `Midnight ${K0.tail}`, K0.tail && `Lucky ${K0.tail}`);
  if (first) c.slice(first).forEach(x => { x.g = 'solo ' + x.g; });
  r = tidy(); return r.list.length ? r : build(a);
}
// Verb, noun and adjective boxes: with two or more words given, keep only the names that use at least two.
function mixWords(mode, a) {
  const r = buildWords(mode, a), own = ['verb', 'adj', 'noun'].filter(k => String(a[k] || '').trim() && !r.unused.includes(k));
  if (own.length < 2) return r;
  const v = title(a.verb || '').split(' ')[0], A = title(a.adj || ''), N = title(a.noun || '').replace(/^(To|A|An|The) /, ''), c = r.list.map(x => ({ ...x })), add = (g, ...l) => l.forEach(n => n && c.push({ g, n, why: 'your words together' }));
  if (A && N) add('an', `${A} ${N}`, !/s$/i.test(N) && `One ${A} ${N}`, !/s$/i.test(N) && `Ima ${A} ${N}`, `Simply ${A} ${N}`, `${A} ${N} Deluxe`, `${N} So ${A}`, `My ${A} ${N}`);
  if (v && N) add('vn', `${ing(v)} ${N}`, `${ing(v)} For ${N}`, `${N} ${ing(v)}`, `Still ${ing(v)} ${N}`, `${ing(v)} Wild ${N}`);
  if (v && A) add('va', `${A} N ${ing(v)}`, `${ing(v)} ${A}`, `Born ${A} N ${ing(v)}`);
  if (v && A && N) add('all', `${ing(v)} ${A} ${N}`, `${A} ${N} ${ing(v)}`, `${N} ${ing(v)} ${A}`, `${ing(v)} My ${A} ${N}`, `Still ${ing(v)} ${A} ${N}`);
  const stem = s => s.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 4).replace(/e$/, ''), st = own.map(k => stem(title(a[k]).replace(/^(To|A|An|The) /, '')));
const uses = x => st.filter(s => x.n.toLowerCase().replace(/ /g, '').includes(s)).length, most = finish(c.filter(x => uses(x) === st.length), '', r.unused);
  if (st.length < 3) return most;
  const some = finish(c.filter(x => uses(x) > 1), '', r.unused); some.list.forEach(x => { x.g = uses(x) === st.length ? 'all' : 'some'; }); return some;
}
// Words run together, like FancyLullaby: a horse-name habit that also saves a space.
const LINK = new Set('n for of the in a to on my miss one ima still simply ask dont loves stole found brings bring says does goes got knows just mama as is so born keep back talk pick out straight made meet me last best mister lady queen king south north west new rhode bel el from after'.split(' '));
const fuse = (a, b) => a.length > 2 && b.length > 2 && a.length + b.length < 17 && !/s$/i.test(a) && a.slice(-1).toLowerCase() !== b[0].toLowerCase() && !/..in$/i.test(b) && !LINK.has(a.toLowerCase()) && !LINK.has(b.toLowerCase());
function runs(list) {
  const out = [];
  for (const x of list) { out.push(x); const w = x.n.split(' ');
    for (let i = w.length - 2; i >= 0; i--) if ((i === w.length - 2 || /^(N|For|Of|In|The)$/.test(w[i + 2])) && !/^(South|North|West|New|Rhode)$/.test(w[i - 1]) && fuse(w[i], w[i + 1]) && /[a-z]$/.test(w[i]) && /^[A-Z][a-z]/.test(w[i + 1])) out.push({ ...x, n: [...w.slice(0, i), w[i] + w[i + 1], ...w.slice(i + 2)].join(' ') });
  }
  return out;
}
const shape = n => /[a-z][A-Z]/.test(n) ? 'run' : n.split(' ').filter(w => w !== 'N').length > 2 ? 'three' : 'two';
const core = n => n.replace(/([a-z])(?=[A-Z])/g, '$1 ').toLowerCase().split(' ').filter(w => !LINK.has(w)).map(w => w.replace(/(ies|es|s|y|e)$/, ''));
// Two or three choices per press. The rules: first a name of three words or more, then another long one built differently (often with words run together),
// then something short. Longer names win ties, because AQHA leaves room for 20 characters. turns keeps any one kind of mix from being the favorite.
const size = n => n.replace(/([a-z])(?=[A-Z])/g, '$1 ').split(' ').filter(w => w !== 'N').length;
const SLOT = { three: n => shape(n) === 'three', big: n => size(n) > 2, small: n => size(n) < 3, any: () => true };
function three(list, turns = {}, rnd = Math.random) {
  const out = [], solo = x => /^solo/.test(x.g);
  const mixed = list.filter(x => !solo(x)); if (mixed.length < list.length && mixed.length) out.push(mixed[Math.floor(rnd() * mixed.length)]);
  for (const s of ['three', 'big', 'small', 'any', 'any']) {
    if (out.length > 2) break;
    const words = out.map(o => new Set(core(o.n)));
    const best = list.filter(x => SLOT[s](x.n) && !out.includes(x)).map(x => {
      const c = core(x.n), over = words.map(w => c.filter(y => w.has(y)).length), run = shape(x.n) === 'run';
      if (over.some((o, i) => o === c.length && o === words[i].size)) return null; // the same words shuffled
      return { x, v: (x.g === 'all' ? -3 : solo(x) ? 9 : 0) + over.filter((o, i) => o === c.length || o === words[i].size).length * 2 + over.reduce((p, o) => p + o, 0) * 2 + (turns[x.g] || 0) * .7
        + (!run && out.some(o => o.g && o.g === x.g) ? 2 : 0) + (run ? out.some(o => shape(o.n) === 'run') ? 3 : s === 'big' ? -1 : .5 : 0) - Math.min(x.n.length, 17) * .12 + rnd() * 2 }; }).filter(Boolean).sort((p, q) => p.v - q.v)[0];
    if (best) { out.push(best.x); if (best.x.g) turns[best.x.g] = (turns[best.x.g] || 0) + 1; }
  }
  return out.sort((p, q) => solo(p) - solo(q));
}
// Random names, two or three at a time.
function randomThree(used, rnd = Math.random) {
  const list = Array.from({ length: 24 }, () => ({ n: randomName(used, rnd) }));
  return three(runs(list).filter(x => x.n.length <= MAX && !check(x.n).length), {}, rnd);
}
function mixNames(mode, answers) {
  const a = { ...answers }, lost = [];
  for (const k in a) if (k !== 'coat' && k !== 'sex' && String(a[k] || '').trim()) { a[k] = k === 'letters' ? (rude(clean(a[k]).replace(/ /g, '')) ? '' : a[k]) : scrub(a[k]); if (!a[k]) lost.push(k); }
  let r = mode === 'fun' || mode === 'par' ? mixAnswers(a) : mixWords(mode, a);
  if (mode !== 'fun' && mode !== 'par') { // a third word, where there's room for one
    const more = mode === 'van' ? [] : r.list.filter(x => x.n.split(' ').length === 2).flatMap(x => Array(r.list.length < 12 ? 5 : 1).fill(x)).map(x => { const j = ADJ[Math.floor(Math.random() * ADJ.length)], w = x.n.split(' '); return { ...x, g: 'more', n: mode === 'vn' ? `${w[0]} ${j} ${w[1]}` : `${j} ${x.n}` }; });
    r = finish([...r.list, ...more.filter(x => new Set(core(x.n)).size === core(x.n).length)], '', r.unused); }
  const have = new Set(r.list.map(x => x.n)); r.list.push(...runs(r.list).filter(x => !have.has(x.n) && x.n.length <= MAX && !check(x.n).length));
  const same = x => clean(x).toLowerCase().replace(/[^a-z]/g, ''), own = Object.values(a).map(same); r.list = r.list.filter(x => !own.includes(same(x.n))); // never just hand an answer back
  r.unused = [...new Set([...r.unused, ...lost])]; return r;
}
// Fortune cookies: 100 fortunes written for HorseGirly. In each, [ ] marks a word that can start a name and { } marks one that can end it.
// A name takes the start from one fortune and the end from another, so every word in it can be spotted in the slips.
const COOKIES = `A [golden] door opens for the {dreamer} who knocks twice.
The [quiet] ones always know where the {treasure} is buried.
A [reckless] heart finds the best {adventure}.
Your [lucky] day begins with muddy {boots}.
[Midnight] thoughts make terrible {promises}.
Follow the [crooked] road to find the {rainbow}.
A [borrowed] hat still brings {sunshine}.
Trust the [stubborn] friend who brings {snacks}.
[Sweet] words travel faster than {thunder}.
A [velvet] voice can calm any {storm}.
The [wild] idea is the one worth its weight in {gold}.
[Stolen] cookies come with extra {magic}.
A [fearless] question will change your {luck}.
You will soon meet a [charming] stranger with excellent {manners}.
Even a [rusty] gate can lead to {paradise}.
Money comes easily, but [fancy] shoes cannot outrun {trouble}.
A [tiny] kindness becomes a great big {legend}.
The [hungry] traveler never turns down {dumplings}.
[Silver] clouds are only the start of your {story}.
Your [secret] talent will soon earn {applause}.
You will soon take a [slow] morning and call it {luxury}.
Beware the [smooth] talker selling {moonlight}.
You will receive an [honest] compliment and a little {stardust}.
[Lonesome] roads lead to the loudest {parties}.
The [bold] one gets the last {dance}.
[Dusty] boots tell the truest {tales}.
Your [patient] heart will soon win the {jackpot}.
You will see a [crimson] sunset over a wide {prairie}.
[Lazy] afternoons grow the biggest {dreams}.
Your [humble] beginning is about to bring {riches}.
The [electric] feeling in the air is your {destiny}.
[Broken] plans leave room for {miracles}.
You will soon give a [sassy] reply and find {fame}.
You will find a [hidden] door and very good {whiskey}.
A [royal] welcome waits where you least expect {company}.
You will take the [scenic] route and collect {stories}.
[Frosty] mornings are cured by warm {biscuits}.
The [restless] one will find a home among the {stars}.
A [vintage] coat holds a forgotten {fortune}.
[Smoky] skies clear for a true {believer}.
Your [perfect] timing will bring you {roses}.
You will ride a [polished] saddle into a big {secret}.
[Generous] hands never run out of {honey}.
An [ordinary] Tuesday will bring you {fireworks}.
The [clever] fox leaves room for {dessert}.
[Untamed] curls are a sign of great {wisdom}.
A [crispy] cookie today, a new {romance} tomorrow.
Your [noble] heart will soon set off on a {journey}.
Your [famous] smile will melt the coldest {winter}.
A [sleepy] town hides a wide awake {outlaw}.
[Extra] sprinkles bring extra {happiness}.
The [brave] heart rides first into the {sunrise}.
A [faded] map still leads to {glory}.
[Sugar] melts, but good manners win {ribbons}.
You are [destined] to be somebody's favorite {surprise}.
A [mighty] oak was once a stubborn little {acorn}.
You will find [emerald] fields beyond the next {river}.
The [curious] cat always has the best {gossip}.
You will be [thrifty] today and roll in {pennies} tomorrow.
You will take a [moonlit] walk and make a new {friend}.
Your [magnetic] charm will attract snacks and {admirers}.
A [spicy] opinion is best served with {lemonade}.
[Gentle] hands guide the strongest {spirit}.
The [final] cookie belongs to the {hero}.
A [glittery] mess is still a {masterpiece}.
[Southern] winds carry a love {letter}.
Your [favorite] song is about to become your {anthem}.
You will take a [daring] leap and land in {clover}.
[Copper] pennies buy the finest {wishes}.
A [graceful] goodbye leaves room for {hope}.
An [early] start beats a late {miracle}.
[Vanilla] days end in chocolate {nights}.
You will have a [cosmic] stroke of {genius}.
[Salty] tears water the brightest {flowers}.
Your [dazzling] smile will light up the {rodeo}.
You will inherit a [distant] cousin and her {pearls}.
Your [majestic] future begins with a tiny {spark}.
The [cheerful] guest is always handed the {crown}.
A [thirsty] garden still remembers the {rain}.
[Rowdy] company makes the sweetest {memories}.
Pack a [sensible] sweater and a little {courage}.
You will wear a [scarlet] ribbon and win the {roundup}.
[Whispered] wishes reach the farthest {galaxy}.
You will send a [playful] wink and steal the {spotlight}.
An [invisible] thread ties you to your one true {love}.
[Buttered] toast lands face up for a true {champion}.
A [rare] bird will sing you a {lullaby}.
[Lavender] skies ask you to stay for {supper}.
Your [wandering] mind will come home with {souvenirs}.
You will make a [marvelous] mistake and find {success}.
[Feisty] grandmothers hold the real {power}.
The [amber] light says slow down and enjoy the {breeze}.
Your [bashful] friend will become a big {star}.
[Toasty] socks can start a {revolution}.
A [dapper] stranger will offer you {champagne}.
You are [blazing] a trail toward pure {joy}.
You will make an [unlikely] friend over a {milkshake}.
A [starry] sky is good for making a {wish}.
[Peppermint] mornings call for a little {mischief}.
Your [legendary] patience will finally earn a {parade}.`.split('\n').map(t => ({ t, front: t.match(/\[(.+?)\]/)[1], end: t.match(/\{(.+?)\}/)[1] }));
const FULL = /s$|^(treasure|adventure|sunshine|thunder|gold|magic|luck|paradise|trouble|luxury|moonlight|stardust|destiny|fame|whiskey|honey|wisdom|romance|happiness|glory|fortune|mischief|hope|courage|love|power|success|joy|champagne|supper|dessert|lemonade|applause)$/i; // reads well after To or Of
// Two fortunes, and two or three names. Besides the [start] and {end} words, a fortune can lend a short middle word, so there's more to build with:
// a way in (road, door) leads "to" something, a heart is "of" something, and other things pair up with N. seen keeps fortunes from coming back too soon.
const SOLO = /^(destined|extra|final|favorite|early|unlikely|ordinary|blazing|whispered|midnight|distant|sensible|sugar|stolen|borrowed|invisible)$/i;
const WAY = /^(door|road|gate|map|route|trail)$/i, MID = /\b(door|road|gate|map|route|trail|heart|day|hat|friend|idea|cookies|shoes|clouds|saddle|sunset|coat|skies|smile|town|oak|bird|ribbon|charm|fox|winds|socks|sky|pennies|song|breeze)\b/i;
function crack(seen, rnd = Math.random) {
  if (COOKIES.length - seen.size < 36) seen.clear();
  for (let i = 0, wait = 0; i < 900; i++) {
    const pool = COOKIES.filter(c => !seen.has(c)), two = [0, 1].map(() => pool[Math.floor(rnd() * pool.length)]);
    if (two[0] === two[1]) continue;
    const F = two.map((c, k) => ({ w: title(c.front), k })), E = two.map((c, k) => ({ w: title(c.end), k })), M = two.map((c, k) => { const m = c.t.replace(/\[.+?\]|\{.+?\}/g, '|').match(MID); return m ? { w: title(m[1]), k } : null; }), c = [];
    const add = (g, ...b) => { const n = b.map(x => x.w || x).join(''), w = b.filter(x => x.w).map(x => x.w); if (n.length <= MAX && new Set(core(n)).size === core(n).length && !check(n).length && b.every((x, j) => !x.w || !(b[j + 1] || {}).w || fuse(x.w, b[j + 1].w))) c.push({ g, n, bits: b }); };
    for (const [x, y] of [[0, 1], [1, 0]]) {
      const f = F[x], e = E[y], own = E[x], m = M[x];
      add('fe', f, ' ', e); if (x) add('ee', E[0], ' N ', E[1]);
      add('fe', f, e); add('fen', f, e, ' N ', own); add('fen', f, ' ', e, ' N ', own); add('fen', f, ' ', own, ' N ', e); add('nfe', own, ' N ', f, e);
      if (!F.some(z => SOLO.test(z.w))) for (const z of E) { add('ffe', f, ' ', F[y], ' ', z); add('ffe', f, ' ', F[y], z); }
      if (m) { const to = WAY.test(m.w) ? ' To ' : /heart/i.test(m.w) ? ' Of ' : ' N ', link = FULL.test(e.w) ? to : ' N ';
        add('mid', f, ' ', m, link, e); add('mid', f, m, link, e); add('mid', F[y], ' ', m, link, e); add('mid', F[y], ' ', m, FULL.test(own.w) ? to : ' N ', own); if (link !== ' N ') add('way', m, link, e); else add('mid', e, ' N ', f, m); }
    }
    const opts = three(c, {}, rnd), long = opts.filter(o => size(o.n) > 2).length;
    if (opts.length < 3 || long < 2 && wait++ < 500) continue; // hold out for a pair with room for three words
    two.forEach(x => seen.add(x));
    const used = new Set(opts.flatMap(o => o.bits.filter(b => b.w).map(b => b.k + b.w)));
    return { opts, slips: two.map((x, k) => ({ k, parts: x.t.replace(/[[\]{}]/g, '').split(/([A-Za-z]+(?:'[a-z]+)?)/).map(t => ({ t, on: used.delete(k + title(t)) })) })) };
  }
}
// Shakespearean names: old words people still understand, each with a plain meaning. Left out on purpose: old insults and anything rude in its day.
const MEANS = Object.fromEntries('gallant=brave and noble|merry=cheerful|fair=beautiful|winsome=charming|valiant=brave|comely=good looking|bonny=pretty|wondrous=amazing|olden=from long ago|fleet=fast|dauntless=fearless|steadfast=loyal|bewitched=under a spell|starcrossed=unlucky in love|gilded=covered in gold|lovelorn=missing a love|sprightly=full of energy|trusty=reliable|mirthful=full of laughter|enchanted=magical|knave=rascal|rogue=charming rascal|scoundrel=troublemaker|maiden=young lady|damsel=young lady|squire=knight’s helper|minstrel=traveling singer|jester=court comedian|bard=poet|steed=fine horse|sprite=fairy|tempest=wild storm|moonbeam=ray of moonlight|chalice=fancy cup|goblet=fancy cup|realm=kingdom|tavern=old inn|revelry=big party|mirth=laughter|valor=courage|folly=silliness|slumber=sleep|eventide=evening|sonnet=love poem|ballad=story song|betrothed=engaged|nightingale=songbird|fortnight=two weeks|yonder=over there|yon=that one there|morrow=tomorrow|hark=listen|forsooth=truly|verily=truly|alas=sadly|prithee=please|huzzah=hooray|anon=soon|behold=look|methinks=I think|mayhap=maybe|perchance=maybe|thou=you|thee=you|thy=your|thine=yours|art=are|hath=has|doth=does|wherefore=why|betwixt=between|hither=over here|whilst=while|olde=old|farewell=goodbye|aye=yes|nay=no|ere=before|dawneth=dawns|cometh=comes|danceth=dances|shineth=shines|rideth=rides|knight=armored hero|noble=grand'.split('|').map(x => x.split('=')));
const OLD_ADJ = 'Gallant Merry Fair Winsome Valiant Comely Bonny Wondrous Olden Fleet Dauntless Steadfast Bewitched Starcrossed Gilded Lovelorn Sprightly Trusty Mirthful Enchanted Noble'.split(' ');
const OLD_WHO = 'Knave Rogue Scoundrel Maiden Damsel Squire Minstrel Jester Bard Steed Sprite Nightingale Knight'.split(' ');
const OLD_THING = 'Tempest Moonbeam Chalice Goblet Realm Tavern Revelry Mirth Valor Folly Slumber Eventide Sonnet Ballad Morrow'.split(' ');
const OLD_NOW = 'Cowboy Rodeo Whiskey Roses Boots Outlaw Darlin Thunder Diamonds Trouble Honey Velvet Stardust Sugar'.split(' ');
const OLD_TURNS = {};
function oldeNames(seen, rnd = Math.random) {
  if (seen.size > 1500) seen.clear();
  const any = l => l[Math.floor(rnd() * l.length)], c = [], add = (g, ...l) => l.forEach(n => c.push({ g, n }));
  for (let i = 0; i < 5; i++) {
    const A = any(OLD_ADJ), W = any(OLD_WHO), T = any(OLD_THING), M = any(OLD_NOW), N = any([...OLD_WHO, ...OLD_THING]), hi = any(['Forsooth', 'Verily', 'Huzzah', 'Prithee', 'Alas', 'Methinks', 'Mayhap', 'Hark', 'Behold']);
    add('an', `${A} ${W}`, `${A} ${any(OLD_THING.filter(x => !/Morrow|Mirth|Slumber/.test(x)))}`, `${A} ${any(['Cowboy', 'Outlaw', 'Darlin', 'Trouble', 'Thunder', 'Rodeo'])}`);
    add('nn', `${T} N ${M}`, `${W} N ${any(['Roses', 'Boots', 'Diamonds', 'Whiskey', 'Velvet'])}`, `${any(['Mirth', 'Valor', 'Folly', 'Revelry'])} N ${any(['Whiskey', 'Roses', 'Mischief', 'Moonbeams', 'Honey'])}`);
    add('two', `Tavern ${any(['Darlin', 'Trouble', 'Rodeo', 'Honey'])}`, `Yonder ${any(['Star', 'Thunder', 'Moonbeam', 'Cowboy', 'Rodeo'])}`, `Midnight ${any(['Minstrel', 'Sonnet', 'Revelry', 'Tempest', 'Knave', 'Rogue', 'Bard'])}`, `Whiskey ${any(['Sonnet', 'Tavern', 'Chalice', 'Tempest', 'Minstrel'])}`, `${any(['Forsooth', 'Huzzah', 'Prithee', 'Verily'])} Darlin`, `Cowboy ${any(['Sonnet', 'Ballad', 'Bard', 'Knight'])}`, `Farewell ${any(['Cowboy', 'Whiskey', 'Darlin', 'Trouble'])}`);
    add('art', `Thou Art ${A}`, `Thou Art Trouble`, `Thou Art My ${any(['Star', 'Honey', 'Sonnet', 'Darlin', 'Moonbeam', 'Steed'])}`);
    add('hark', `Hark The ${any(['Minstrel', 'Thunder', 'Nightingale', 'Bard', 'Tempest', 'Cowboy'])}`, `Hark Yon ${any(['Steed', 'Thunder', 'Cowboy', 'Rodeo', 'Nightingale'])}`, `Behold My ${any(['Steed', 'Moonbeam', 'Boots', 'Squire', 'Diamonds'])}`, `Behold The ${any(['Rogue', 'Knight', 'Steed', 'Tempest', 'Jester'])}`);
    if (i < 1) add('thy', `Thy ${A} ${W}`, `My ${A} ${W}`, `Thy ${any(['Fair', 'Gilded', 'Noble', 'Trusty', 'Merry'])} ${any(['Steed', 'Chalice', 'Realm', 'Tavern', 'Moonbeam'])}`, `Ye Olde ${any(['Tavern', 'Rodeo', 'Whiskey', 'Cowboy', 'Tempest', 'Outlaw', 'Knave'])}`);
    add('verb', `Yonder ${any(['Rideth', 'Cometh', 'Shineth'])} ${any(['Trouble', 'Thunder', 'Roses', 'Mirth', 'Sugar'])}`, `Trouble Cometh Anon`, `She Danceth ${any(['Anon', 'Yonder', 'Merrily'])}`, `Hither Cometh ${any(['Mirth', 'Sugar', 'Honey', 'Boots'])}`, `She Doth ${any(['Sparkle', 'Dazzle', 'Dance', 'Gallop', 'Shine'])}`, `He Doth ${any(['Gallop', 'Swagger', 'Dazzle'])}`, `She Hath ${any(['Moxie', 'Diamonds', 'Valor', 'Boots'])}`, `He Hath ${any(['Swagger', 'Valor', 'Charm'])}`);
    add('hi', `${any(['Forsooth', 'Verily', 'Methinks', 'Alas'])} Shes ${any(['Fair', 'Merry', 'Gilded', 'Fleet', 'Bonny'])}`, `Verily A ${any(['Rogue', 'Knight', 'Jester', 'Bard'])}`, `Mayhap A ${any(['Jester', 'Moonbeam', 'Rogue', 'Rodeo'])}`, `Perchance ${any(['To Dream', 'To Dance', 'To Dazzle', 'A Rose'])}`, `Betwixt The ${any(['Roses', 'Stars', 'Moonbeams', 'Tempest'])}`, `Betwixt N Bewitched`, `Prithee ${any(['Dance', 'Kiss', 'Waltz'])} ${any(['With Me', 'Me Darlin'])}`, `Wherefore Art Whiskey`, `Alas My ${any(['Darlin', 'Cowboy', 'Whiskey'])}`, `Anon My ${any(['Darlin', 'Love', 'Cowboy'])}`, `Ere The ${any(['Rodeo', 'Tempest', 'Morrow'])}`, `Fare Thee Well`, `Huzzah For ${any(['Honey', 'Whiskey', 'Mirth', 'Rodeo', 'Sugar'])}`);
    const B = any([...OLD_WHO, ...OLD_THING.slice(0, 7), 'Cowboy', 'Outlaw', 'Thunder']); if (fuse(A, B)) add('run', A + B, `Thy ${A + B}`, `${A + B} N ${any(['Whiskey', 'Roses', 'Mirth'])}`, `My ${A + B}`);
    const Q = any(['Moonbeam', 'Tavern', 'Tempest', 'Whiskey', 'Velvet']), Z = any(['Minstrel', 'Sonnet', 'Rogue', 'Bard', 'Ballad', 'Knave']); if (fuse(Q, Z)) add('run', Q + Z, `${any(OLD_ADJ)} ${Q + Z}`);
  }
  const opts = three(c.filter(x => x.n.length <= MAX && !check(x.n).length && !seen.has(x.n)), OLD_TURNS, rnd);
  opts.forEach(o => seen.add(o.n));
  const means = n => [...new Set(n.replace(/([a-z])(?=[A-Z])/g, '$1 ').split(' '))].map(w => [w, MEANS[w.toLowerCase()] || (/s$/.test(w) && MEANS[w.toLowerCase().slice(0, -1)])]).filter(x => x[1]);
  return { opts: opts.map(o => ({ ...o, why: means(o.n).map(([w, m]) => `${w}: ${m}`).join('. ') })), words: means(opts.map(o => o.n).join(' ')) };
}
// Latin names, each with its meaning. Describing words agree with their noun: Stella Aurea, Leo Aureus, Cor Aureum.
// Nouns: name, gender, meaning, and the kinds of describing words that suit it (l looks, b brave, s sweet).
const NOUNS = 'Stella f star l|Luna f moon l|Regina f queen lb|Aurora f dawn l|Fortuna f fortune ls|Gemma f jewel l|Rosa f rose ls|Flamma f flame l|Gloria f glory l|Victoria f victory ls|Fabula f story s|Corona f crown l|Umbra f shadow w|Unda f wave w|Tempestas f storm w|Nox f night l|Lux f light l|Vox f voice s|Rex m king lb|Ventus m wind w|Sol m sun l|Equus m horse lbw|Lupus m wolf bw|Leo m lion lbw|Amor m love s|Flos m flower ls|Aurum n gold p|Cor n heart lbs|Caelum n sky l|Mel n honey p|Donum n gift ls|Somnium n dream ls'.split('|').map(x => { const [n, g, m, k] = x.split(' '); return { n, g, m, k }; });
const ADJS = 'Aureus Aurea Aureum golden l|Clarus Clara Clarum bright l|Formosus Formosa Formosum beautiful l|Splendidus Splendida Splendidum shining l|Caelestis Caelestis Caeleste heavenly ls|Immortalis Immortalis Immortale immortal lb|Regalis Regalis Regale royal l|Serenus Serena Serenum calm l|Audax Audax Audax bold b|Felix Felix Felix lucky b|Fortis Fortis Forte brave b|Laetus Laeta Laetum happy bs|Invictus Invicta Invictum unconquered b|Nobilis Nobilis Nobile noble b|Dulcis Dulcis Dulce sweet s|Verus Vera Verum true s|Novus Nova Novum new s|Ferus Fera Ferum wild w|Velox Velox Velox swift w|Rapidus Rapida Rapidum rushing w|Purus Pura Purum pure p'.split('|').map(x => { const [m, f, n, e, k] = x.split(' '); return { m, f, n, e, k }; });
// "Of the" endings, and the nouns that go in front of them.
const OF = 'Noctis the night|Solis the sun|Lunae the moon|Maris the sea|Silvae the forest|Aurorae the dawn|Ventorum the winds|Stellarum the stars|Caeli the sky|Equorum the horses|Rosarum the roses|Fortunae fortune'.split('|').map(x => [x.slice(0, x.indexOf(' ')), x.slice(x.indexOf(' ') + 1)]);
const HEADS = 'Regina queen f|Rex king m|Filia daughter f|Filius son m|Lux light f|Vox voice f|Stella star f|Donum gift n|Flos flower m|Gloria glory f|Gemma jewel f'.split('|').map(x => x.split(' '));
const ODD = /^(Lux (Noctis|Rosarum|Fortunae|Equorum|Ventorum|Silvae)|Vox (Solis|Lunae|Aurorae|Stellarum|Rosarum|Caeli)|Flos (Ventorum|Equorum|Stellarum|Rosarum|Fortunae|Solis|Caeli)|Stella (Equorum|Rosarum|Silvae|Solis|Stellarum|Lunae|Fortunae)|Gemma (Solis|Lunae|Equorum|Ventorum|Rosarum|Fortunae|Stellarum)|Donum (Rosarum|Equorum)|Gloria (Rosarum|Fortunae))$/;
const SAYINGS = 'Carpe Diem=seize the day|Semper Fortis=always brave|Semper Felix=always lucky|Ad Astra=to the stars|Per Aspera Ad Astra=through hardships to the stars|Amor Vincit Omnia=love conquers all|Veni Vidi Vici=I came, I saw, I conquered|Alis Volat Propriis=she flies with her own wings|Fortes Fortuna Iuvat=fortune favors the brave|Dum Spiro Spero=while I breathe, I hope|Festina Lente=make haste slowly|Lux In Tenebris=light in the darkness|Vivat Regina=long live the queen|Nunc Aut Numquam=now or never|Sine Metu=without fear|Ex Animo=from the heart|Cor Leonis=heart of a lion|Sol Et Luna=sun and moon|Rosa Et Ventus=rose and wind|Terra Et Caelum=earth and sky|Aurum Et Rosae=gold and roses'.split('|').map(x => x.split('='));
const LATIN_TURNS = {};
function latinNames(seen, rnd = Math.random) {
  const any = l => l[Math.floor(rnd() * l.length)], c = [], add = (g, n, why) => c.push({ g, n, why });
  if (seen.size > 250) seen.clear();
  for (let i = 0; i < 14; i++) {
    const N = any(NOUNS), A = any(ADJS.filter(a => [...a.k].some(k => N.k.includes(k)))), H = any(HEADS), O = any(OF), adj = any(ADJS.filter(a => /l/.test(a.k)));
    add('adj', `${N.n} ${A[N.g]}`, `${A.e} ${N.m}`); if (fuse(N.n, A[N.g])) add('adjrun', N.n + A[N.g], `${A.e} ${N.m}`);
    if (!ODD.test(H[0] + ' ' + O[0])) {
      add('of', `${H[0]} ${O[0]}`, `${H[1]} of ${O[1]}`); if (fuse(H[0], O[0])) add('ofrun', H[0] + O[0], `${H[1]} of ${O[1]}`);
      if (!/Vox|Donum/.test(H[0])) add('adjof', `${H[0]} ${adj[H[2]]} ${O[0]}`, `${adj.e} ${H[1]} of ${O[1]}`);
    }
    if (i < 3) add('say', ...any(SAYINGS));
  }
  const opts = three(c.filter(x => x.n.length <= MAX && !check(x.n).length && !seen.has(x.n)), LATIN_TURNS, rnd);
  opts.forEach(o => seen.add(o.n)); return { opts };
}

// Pick a varied handful: one from each kind of idea before repeating a kind.
function pick(list, count, used, rnd = Math.random) {
  let pool = list.filter(x => !used.has(x.n)); let fresh = false;
  if (pool.length < Math.min(count, list.length)) { used.clear(); pool = list.slice(); fresh = true; }
  const by = {}; pool.forEach(x => (by[x.g] = by[x.g] || []).push(x));
  const mix = r => { for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  Object.values(by).forEach(mix); const out = [];
  while (out.length < count && Object.keys(by).length) for (const g of mix(Object.keys(by))) { if (out.length < count) out.push(by[g].pop()); if (!by[g].length) delete by[g]; }
  out.forEach(x => used.add(x.n)); return { out, fresh };
}

const KNOWN = ["Allocate Your Assets", "Bodeous Legacy", "Brandys Silver Sheik", "Brendas Doll", "Cool Lookin Lady", "Enticed", "First Thingz First", "Full Metal Jacket", "Gone Commando", "Goody Goody Gumdrops", "Hot Pistol Annie", "Im A Platinum Dream", "Im Cool Lookin", "Ima Riding Solo", "Its A Southern Thing", "Jersey Hottie", "KM Brandy Girl", "La India Elegant", "Machine Made", "Moro Charlotte", "RL Best Of Sudden", "RS Black Ice", "RS Breaking Bad", "RS Full of Elegance", "RS Gumdrop Machine", "RS Have You Met Ted", "RS Kopy Kat", "RS MarryAMillionaire", "RS Red E or Not", "RS Ruby Red Slippers", "RS Son of a Gun", "RS Wanted N Dallas", "Red Carpet Debut", "Red Carpet Rita", "Unbridle Your Dreams", "VS Code Red", "VS The First Lady", "Vested Wishes", "Wild Gypsy Soule", "Willie U"];
const $ = i => host.querySelector('#rng-' + i), sq = s => s.toLowerCase().replace(/[^a-z0-9]/g, ''), TAKEN = new Set(KNOWN.map(sq));
const FIELD = { car: ['Your first car', 'Mustang'], fruit: ['Favorite fruit', 'Peaches'], fortune: ['Last fortune cookie', 'A pleasant surprise is waiting for you'], gran: ['Great-grandmother’s name', 'Opal'], place: ['Where you’d go tomorrow', 'Nashville'], saying: ['What you always say', 'Bless your heart'], verb: ['Verb', 'Dance'], adj: ['Adjective', 'Golden'], noun: ['Noun', 'Whiskey'], sire: ['Sire (the dad)', 'VS Code Red'], dam: ['Dam (the mom)', 'Goody Goody Gumdrops'], letters: ['Ranch letters', 'RS'] };
const USE = { cookie: [], old: [], latin: [], fun: ['fruit', 'car', 'gran'], an: ['adj', 'noun'], vn: ['verb', 'noun'], nv: ['noun', 'verb'], van: ['verb', 'adj', 'noun'], par: ['sire', 'dam', 'letters'] };
const SHORT = { fruit: 'Favorite fruit', car: 'First car', gran: 'Great-grandma', sire: 'Sire (dad)', dam: 'Dam (mom)' };
const V = {}, used = new Set(); let turns = {};
const input = k => `<label class="rng-ask">${SHORT[k] || FIELD[k][0]}<input id="rng-${k}" data-k="${k}" maxlength="${k === 'letters' ? 3 : 200}" placeholder="like ${FIELD[k][1]}"></label>`;
const shown = () => USE[$('mode').value].slice(0, 3);
function fields() {
  $('first').innerHTML = shown().map(input).join('');
  host.querySelectorAll('[data-k]').forEach(e => { e.value = V[e.dataset.k] || ''; });
  place('go'); $('name').innerHTML = ''; $('kind').textContent = $('mode').selectedOptions[0].textContent.toLowerCase().replace('shakespearean english', 'Shakespearean English').replace('latin', 'Latin');
  $('go').textContent = ({ cookie: 'Crack two cookies', old: 'Hark, a name', latin: 'Name it in Latin' })[$('mode').value] || 'Name it';
}
// Fortune cookies: two fortunes, with the words that made the name marked in both places.
const esc = s => s.replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`), cracked = new Set();
const mark = (t, k) => `<mark class="w${k + 1}">${esc(t)}</mark>`, slip = s => `<span class="rng-slip">${s.parts.map(p => p.on ? mark(p.t, s.k) : esc(p.t)).join('')}</span>`;
const say = t => { place('go'); $('name').innerHTML = `<div class="rng-tip">${esc(t)}</div>`; };
// The names open right under the button that made them.
// Random's names take the place of the questions, so the box stays one size. The link brings the questions back.
const place = by => { const r = by === 'random'; if (r) $('top').after($('name')); else $('own').after($('name')); $('own').hidden = $('kind').hidden = r; $('back').hidden = !r; $('back').textContent = $('kind').textContent; };
const names = (l, by, extra = '') => { place(by); const again = by === 'random' ? 'Spin again' : ({ cookie: 'Crack two more', old: 'Hark, another', latin: 'More Latin' })[$('mode').value] || 'Spin again';
  $('name').innerHTML = extra + l.map(o => `<div class="rng-row"><span class="rng-name">${o.bits ? o.bits.map(b => b.w ? mark(b.w, b.k) : esc(b)).join('') : esc(o.n)}</span><small>${o.n.length} of 20<i style="font-style:normal"> characters</i></small><button type="button" class="rng-copy" data-copy="${esc(o.n)}" aria-label="Copy ${esc(o.n)}">Copy</button>${o.why && by !== 'random' && $('mode').value === 'latin' ? `<small class="rng-why">${esc(o.why)}</small>` : ''}</div>`).join('')
    + `<button type="button" class="rng-again" data-again="${by}"><svg aria-hidden="true" width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M13.500 8a5.500 5.500 0 1 1-1.700-4M13.500 1.500v3h-3"/></svg>${again}</button>`; };
function cookie() {
  let c; do { c = crack(cracked); c.opts = c.opts.filter(o => !TAKEN.has(sq(o.n))); } while (c.opts.length < 2);
  names(c.opts, 'go', `<div class="rng-slips">${c.slips.map(slip).join('')}</div>`);
}
// Two or three names, made from the visitor's own answers, only when they ask for it.
function go() {
  if ($('mode').value === 'cookie') return cookie();
  if ($('mode').value === 'latin') return names(latinNames(cracked).opts, 'go');
  if ($('mode').value === 'old') { const r = oldeNames(cracked); names(r.opts, 'go', `<div class="rng-slips rng-means">${r.words.map(([w, m]) => `<span><b>${esc(w)}</b> ${esc(m)}</span>`).join('')}</div>`); return; }
  const m = $('mode').value, keys = shown(), a = Object.fromEntries(keys.map(k => [k, V[k] || '']));
  if (keys.length && !keys.some(k => a[k].trim())) { say('Fill in a box above, or press Random.'); $('first').querySelector('input').focus(); return; }
  const list = mixNames(m, a).list.filter(x => x.g !== 'plain' && !TAKEN.has(sq(x.n)));
  if (!list.length) return say('Try another word.');
  const few = list.filter(x => !/^solo/.test(x.g)).length < 6;
  let left = list.filter(x => !used.has(x.n) || few && !/^solo/.test(x.g)); if (left.length < 8) { used.clear(); left = list; }
  const got = three(left, turns); got.forEach(x => used.add(x.n)); names(got, 'go');
}
const root = host.querySelector('#rng');
root.addEventListener('input', e => { if (e.target.dataset.k) { V[e.target.dataset.k] = e.target.value; used.clear(); turns = {}; } });
root.querySelector('form').addEventListener('submit', e => { e.preventDefault(); go(); });
$('mode').addEventListener('change', () => { used.clear(); turns = {}; fields(); });
const rolled = new Set();
const spin = () => names(randomThree(rolled).filter(o => !TAKEN.has(sq(o.n))), 'random');
$('random').onclick = spin;
$('back').onclick = e => { e.stopPropagation(); place('go'); $('name').innerHTML = ''; ($('first').querySelector('input') || $('go')).focus(); };
$('name').addEventListener('click', async e => {
  e.stopPropagation(); // the button pressed is about to be replaced, so the page would think this was a click outside
  const a = e.target.closest('[data-again]'), c = e.target.closest('[data-copy]');
  if (a) { if (a.dataset.again === 'random') spin(); else go(); const n = $('name').querySelector('[data-again]'); if (n) n.focus({ preventScroll: true }); }
  if (c) { let ok = true; try { await navigator.clipboard.writeText(c.dataset.copy); } catch { ok = false; const g = getSelection(), t = document.createRange(); t.selectNodeContents(c.parentNode.querySelector('.rng-name')); g.removeAllRanges(); g.addRange(t); } c.textContent = ok ? 'Copied' : 'Selected'; setTimeout(() => { c.textContent = 'Copy'; }, 1800); }
});
// A small button opens the game.
const open = on => { $('play').classList.toggle('on', on); $('chip').setAttribute('aria-expanded', on); };
$('chip').onclick = () => open(!$('play').classList.contains('on'));
const close = () => open(false);
root.addEventListener('keydown', e => { if (e.key === 'Escape') { close(); $('chip').focus(); } });
document.addEventListener('click', e => { if (host.isConnected && innerWidth > 700 && !root.contains(e.target)) close(); });
fields();
}


}
// The homepage draws itself, so fill the space whenever it appears empty.
function look() { var host = document.querySelector('#dc-root #names'); if (host && !host.firstChild) fill(host); }
look(); new MutationObserver(look).observe(document.body, { childList: true, subtree: true });
})();

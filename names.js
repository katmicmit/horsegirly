// Made by build.py from names/homepage-strip.html.
(function () {
var css = document.createElement('style'); css.textContent = "\n@import url('https://fonts.googleapis.com/css2?family=Courier+Prime&display=swap');\n#names{align-self:center;position:relative}\n.rng{font:12px/1.4 'Libre Franklin',system-ui,sans-serif;color:#1e1c1a}\n.rng *{box-sizing:border-box;min-width:0}.rng [hidden]{display:none!important}\n.rng a{color:inherit;text-underline-offset:3px}\n.rng button{font:inherit;color:inherit;cursor:pointer;margin:0}\n.rng .chip{display:flex;align-items:center;gap:8px;height:32px;padding:0 12px;font-size:14px;border:1px solid #d8d3c8;border-radius:16px;background:#fff;font-weight:500;white-space:nowrap}.rng .chip svg{transition:transform .2s}.rng .chip[aria-expanded=true] svg{transform:rotate(180deg)}.rng .chip:hover{border-color:#1e1c1a}\n.rng .dots{display:flex;border-radius:3px;overflow:hidden}.rng .dots i{width:6px;height:14px;background:#8fcbe6}.rng .dots i:nth-child(2){background:#ffb27d}.rng .dots i:nth-child(3){background:#fbd85d}.rng .dots i:nth-child(4){background:#f7a8c4}\n.rng .top{display:flex;align-items:center;gap:14px}.rng .rnd{display:flex;align-items:center;justify-content:center;gap:8px;height:36px;padding:0 16px;border:0;border-radius:4px;background:#5b3a8c;color:#fff;font-size:14px;font-weight:600}.rng .rnd:hover{background:#472c70}.rng .or{margin:12px 0 5px;color:#625d55}\n.rng .blk{display:flex;gap:4px}.rng #rng-first{display:contents}\n.rng .blk>*,.rng .blk input{font:inherit;font-weight:500;height:30px;border:0;border-radius:3px;margin:0;color:#1e1c1a}\n.rng .pick{flex:0 0 auto;position:relative;display:flex;align-items:center;padding:0 24px 0 9px;white-space:nowrap;background:#8fcbe6 url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='9' height='9' viewBox='0 0 14 14' fill='none' stroke='%231e1c1a' stroke-width='1.8'%3E%3Cpath d='M2 4.500l5 5 5-5'/%3E%3C/svg%3E\") no-repeat right 8px center}\n.rng .pick select{position:absolute;inset:0;width:100%;height:100%;opacity:0;font-size:16px;cursor:pointer}.rng .pick:hover{background-color:#7cbfde}.rng .pick:focus-within{outline:2px solid #1e1c1a;outline-offset:2px}\n.rng .blk input{flex:1 1 98px;width:0;padding:0 7px;border:1px solid;cursor:text}\n.rng .blk input:nth-child(1){background:#fff3ea;border-color:#d98a50}.rng .blk input:nth-child(2){background:#fffae6;border-color:#c9a52f}.rng .blk input:nth-child(3){background:#fef1f6;border-color:#d97fa1}\n.rng .blk input::placeholder{color:#6b625a;font-weight:400;opacity:1}\n.rng .blk .go{padding:0 9px;background:#0f6b57;color:#fff;font-weight:600;white-space:nowrap}.rng .blk .go:hover{background:#0a5344}\n.rng output{font:15px/18px 'Courier Prime','Courier New',Courier,monospace;overflow-wrap:anywhere}\n.rng p{margin:0;color:#625d55}.rng p+p{margin-top:6px}\n.rng :focus-visible{outline:2px solid #1e1c1a;outline-offset:2px}\n#names{margin-left:auto}.rng .play:not(.on){display:none}.rng .more{margin-top:12px}\n.rng .play{position:absolute;z-index:14;right:0;top:calc(100% + 8px);width:min(590px,calc(100vw - 40px));padding:12px;background:#fff;border:1px solid #d8d3c8;border-radius:4px;box-shadow:0 6px 24px rgba(30,28,26,.16)}\n@media (min-width:1000px){#names{margin-left:0}.rng .play{right:auto;left:0}}\n@media (max-width:700px){#names{flex:1 1 100%;order:-1;margin:0 0 2px}.rng .chip{height:38px}.rng .play{position:static;width:auto;margin:8px 0 6px;box-shadow:none}\n.rng .blk{flex-wrap:wrap}.rng .blk>*,.rng .blk input{height:44px;font-size:16px}.rng .pick{flex:1 1 100%;padding-left:12px;background-position:right 12px center}.rng .blk input{flex:1 1 40%;padding:0 11px}.rng .blk .go{flex:1 1 100%}.rng .top{flex-direction:column;align-items:stretch;gap:8px}.rng .rnd{height:46px;font-size:16px}.rng output{min-height:20px;font-size:16px}}\n"; document.head.appendChild(css);
var html = "<section class=\"rng\" id=\"rng\" aria-label=\"Registered Name Generator, a game\"><form autocomplete=\"off\">\n<button type=\"button\" class=\"chip\" id=\"rng-chip\" aria-expanded=\"false\" aria-controls=\"rng-play\"><span class=\"dots\" aria-hidden=\"true\"><i></i><i></i><i></i><i></i></span>Registered Name Generator<svg aria-hidden=\"true\" width=\"11\" height=\"11\" viewBox=\"0 0 14 14\" fill=\"none\" stroke=\"#1e1c1a\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2 4.500l5 5 5-5\"/></svg></button>\n<div class=\"play\" id=\"rng-play\"><div class=\"top\"><button type=\"button\" class=\"rnd\" id=\"rng-random\"><svg aria-hidden=\"true\" width=\"16\" height=\"16\" viewBox=\"0 0 16 16\"><rect x=\"1\" y=\"1\" width=\"14\" height=\"14\" rx=\"3\" fill=\"#fff\"/><g fill=\"#5b3a8c\"><circle cx=\"5\" cy=\"5\" r=\"1.4\"/><circle cx=\"11\" cy=\"5\" r=\"1.4\"/><circle cx=\"8\" cy=\"8\" r=\"1.4\"/><circle cx=\"5\" cy=\"11\" r=\"1.4\"/><circle cx=\"11\" cy=\"11\" r=\"1.4\"/></g></svg>Random</button><output id=\"rng-name\" aria-live=\"polite\"></output></div>\n<div class=\"or\">Or make it yours</div><div class=\"blk\"><span class=\"pick\"><span aria-hidden=\"true\">Other naming options</span><select id=\"rng-mode\" aria-label=\"Other naming options\"><option value=\"fun\">Fun questions</option><option value=\"an\">Adjective + noun</option><option value=\"vn\">Verb + noun</option><option value=\"nv\">Noun + verb</option><option value=\"van\">Verb + adj. + noun</option><option value=\"par\">The parents’ names</option></select></span><span id=\"rng-first\"></span><button class=\"go\" type=\"submit\">Name it</button></div>\n<div class=\"more\"><p><a href=\"/registered-name-generator\">Open the full page</a> for more questions and ideas.</p>\n<p>Names fit AQHA’s 20 characters, but may be taken. Look one up free on <a href=\"https://quarterhorseresource.com/home\">Quarter Horse Resource</a>.</p>\n<p>Your answers stay on this page. We don’t send, share or save them. But feel free to @ mention us on social media if you come up with a name, and we’ll feature your horse in our New Registered Names section.</p></div></div>\n</form></section>";
function fill(host) {
host.innerHTML = html;

{
// Registered name engine. Runs only in the visitor's browser: nothing is sent or saved.
const MAX = 20;
const WEAK = new Set('a an the of to is are was be been and or but for in on at by with that this it its will would can your my our his her their from as not very if when than then so into who which what has have had do does am i im shall may must just those one ill ive id'.split(' '));
const OKSTART = new Set('do just what who not my your those one'.split(' '));
const BAD = /fuck|shit|bitch|cunt|dick|cock(?!t|er|a)|penis|vagina|slut|whore|nigg|fagg|rape(?!s)|nazi|hitler|pussy|bastard|asshole|porn|\b(ass|tits?|cum|sex|sexy|damn|hell|kill|suicide)\b/i;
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

const KNOWN = ["Allocate Your Assets", "Bodeous Legacy", "Brandys Silver Sheik", "Brendas Doll", "Cool Lookin Lady", "Enticed", "First Thingz First", "Full Metal Jacket", "Gone Commando", "Goody Goody Gumdrops", "Hot Pistol Annie", "Im A Platinum Dream", "Im Cool Lookin", "Ima Riding Solo", "Its A Southern Thing", "Jersey Hottie", "KM Brandy Girl", "La India Elegant", "Machine Made", "Moro Charlotte", "RL Best Of Sudden", "RS Black Ice", "RS Full of Elegance", "RS Gumdrop Machine", "RS Have You Met Ted", "RS Kopy Kat", "RS MarryAMillionaire", "RS Red E or Not", "RS Ruby Red Slippers", "RS Son of a Gun", "RS Wanted N Dallas", "Red Carpet Debut", "Red Carpet Rita", "Unbridle Your Dreams", "VS Code Red", "VS The First Lady", "Vested Wishes", "Wild Gypsy Soule", "Willie U"];
const $ = i => host.querySelector('#rng-' + i), sq = s => s.toLowerCase().replace(/[^a-z0-9]/g, ''), TAKEN = new Set(KNOWN.map(sq));
const FIELD = { fruit: ['Favorite fruit', 'Peaches'], fortune: ['Last fortune cookie', 'A pleasant surprise is waiting for you'], gran: ['Great-grandmother’s name', 'Opal'], place: ['Where you’d go tomorrow', 'Nashville'], saying: ['What you always say', 'Bless your heart'], verb: ['Verb', 'Dance'], adj: ['Adjective', 'Golden'], noun: ['Noun', 'Whiskey'], sire: ['Sire (the dad)', 'VS Code Red'], dam: ['Dam (the mom)', 'Goody Goody Gumdrops'], letters: ['Ranch letters', 'RS'] };
const USE = { fun: ['fruit', 'fortune', 'gran', 'place', 'saying'], an: ['adj', 'noun'], vn: ['verb', 'noun'], nv: ['noun', 'verb'], van: ['verb', 'adj', 'noun'], par: ['sire', 'dam', 'letters'] };
const SHORT = { fortune: 'Fortune cookie', gran: 'Great-grandma' };
const V = {}, used = new Set();
const input = k => `<input id="rng-${k}" data-k="${k}" maxlength="${k === 'letters' ? 3 : 200}" aria-label="${FIELD[k][0]}" placeholder="${SHORT[k] || FIELD[k][0]}">`;
const shown = () => USE[$('mode').value].slice(0, 3);
function fields() {
  $('first').innerHTML = shown().map(input).join('');
  host.querySelectorAll('[data-k]').forEach(e => { e.value = V[e.dataset.k] || ''; });
  $('name').textContent = '';
}
// One name, made from the visitor's own answers, only when they ask for it.
function go() {
  const m = $('mode').value, keys = shown(), a = Object.fromEntries(keys.map(k => [k, V[k] || '']));
  if (keys.length && !keys.some(k => a[k].trim())) { $('name').textContent = 'Fill in a box, or press Random'; $('first').querySelector('input').focus(); return; }
  const r = m === 'fun' || m === 'par' ? build(a) : buildWords(m, a);
  const list = r.list.filter(x => x.g !== 'plain' && !TAKEN.has(sq(x.n)));
  // With their own words, start with the names that use the most of them.
  const own = m === 'fun' || m === 'par' ? [] : keys.map(k => sq(clean(a[k])).slice(0, 4).replace(/e$/, '')).filter(Boolean), uses = x => own.filter(w => sq(x.n).includes(w)).length;
  const left = list.filter(x => !used.has(x.n)), most = Math.max(...left.map(uses)), best = left.filter(x => uses(x) === most);
  $('name').textContent = list.length ? pick(best.length && (most || !own.length) ? best : list.filter(x => !own.length || uses(x)), 1, used).out[0].n : 'Try another word';
}
const root = host.querySelector('#rng');
root.addEventListener('input', e => { if (e.target.dataset.k) { V[e.target.dataset.k] = e.target.value; used.clear(); } });
root.querySelector('form').addEventListener('submit', e => { e.preventDefault(); go(); });
$('mode').addEventListener('change', () => { used.clear(); fields(); });
const rolled = new Set();
$('random').onclick = () => { let n; do n = randomName(rolled); while (TAKEN.has(sq(n))); $('name').textContent = n; };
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

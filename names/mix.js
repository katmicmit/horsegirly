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

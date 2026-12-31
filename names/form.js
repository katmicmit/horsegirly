// The foal form: sex, color, theme, sire, dam and personality. Every word in a name remembers which field it came from.
// Each line is: words the visitor might type = describing words | things. A ~ means any ending (galax~ is galaxy or galaxies).
const bank = s => s.trim().split('\n').map(l => { const [k, r] = l.split('='), [a, n] = r.split('|').map(x => x.trim().split(/,\s*/)); const alts = k.trim().replace(/([a-z])~/g, '$1\\w*'); return { k: new RegExp('\\b(?:' + alts + ')(?:s|es|er|ers|ed|y|ish|[a-z]?ing|[a-z]ed)?\\b', 'i'), a, n }; });
const COLORS = bank(`
palomino|gold = Golden, Gilded, Honey, Sunlit | Gold, Nugget, Sunshine, Honeycomb
buckskin|tan|sand = Sandy, Desert, Sunbaked, Buttery | Sandstone, Butterscotch, Dune, Saddle
cremello|perlino|cream|white = Ivory, Pearly, Snowy, Frosted | Pearl, Vanilla, Snow, Porcelain
red roan|strawberry roan = Frosted, Rosy, Sugared | Strawberry, Rose, Frost
blue roan = Frosted, Misty, Blue | Bluebird, Frost, Mist
roan = Frosted, Misty, Sugared | Frost, Mist, Snowfall
red dun|dun|grull[ao]|grullo = Dusty, Smoky, Prairie | Dust, Slate, Canyon, Smoke
gr[ae]y|silver = Silver, Smoky, Stormy, Dappled | Silver, Smoke, Sterling, Storm
black = Midnight, Inky, Moonless, Dark | Onyx, Midnight, Raven, Shadow
liver chestnut|chocolate|brown = Chocolate, Dark, Toasted | Cocoa, Mahogany, Espresso, Truffle
sorrel|chestnut|red|copper = Copper, Crimson, Scarlet, Ruby | Penny, Ember, Cinnamon, Rust
bay = Mahogany, Dark, Bourbon, Burnished | Mahogany, Bourbon, Maple, Chestnut
paint|pinto|spotted|spots|appaloosa|overo|tobiano = Painted, Splashy, Speckled | Paint, Patchwork, Domino, Splash
`);
const THEMES = bank(`
super ?hero|hero|comic|marvel|avenger = Mighty, Masked, Fearless, Super | Hero, Cape, Sidekick, Legend, Shield, Avenger
candy|sweets|sugar|dessert|baking|bakery|cake|cookie|chocolate = Sugar, Candy, Frosted, Sticky, Minty | Taffy, Caramel, Gumdrop, Fudge, Sprinkles, Toffee, Praline
space|star|planet|galax~|astronom~|moon|nasa|cosmic = Cosmic, Lunar, Starlit, Stellar | Comet, Orbit, Eclipse, Nova, Meteor, Rocket, Galaxy
country|music|song|sing|nashville|honky|band|rock|jazz = Honky Tonk, Twangy, Acoustic, Electric | Fiddle, Ballad, Encore, Jukebox, Chorus, Banjo, Melody
rodeo|cowboy|cowgirl|western|west|ranch|outlaw = Dusty, Rowdy, Wild, Buckin | Rodeo, Outlaw, Lasso, Spur, Saloon, Wrangler, Bandit
royal~|queen|king|princess|castle|crown = Royal, Regal, Noble, Crowned | Crown, Tiara, Castle, Duchess, Scepter, Throne
flower|garden|floral|plant|botan~|rose = Bloomin, Wild, Velvet, Petal | Magnolia, Rose, Dahlia, Poppy, Clover, Bluebonnet, Marigold
sea|ocean|beach|mermaid|sail|pirate|water|fish|nautical = Salty, Coastal, Tidal, Coral | Tide, Anchor, Mermaid, Pirate, Harbor, Lagoon, Voyage
weather|storm|rain|thunder|lightning|tornado = Stormy, Thunderin, Breezy, Electric | Thunder, Cyclone, Rainbow, Tempest, Lightnin, Breeze
hollywood|movie|film|actor|actress|cinema|show ?biz|broadway|theat~ = Silver Screen, Red Carpet, Famous, Dazzlin | Premiere, Starlet, Matinee, Spotlight, Sequel, Diva, Encore
food|snack|cook|kitchen|bbq|barbecue|dinner|southern = Smoky, Buttered, Spicy, Southern | Biscuit, Gravy, Cornbread, Pepper, Molasses, Brisket, Hushpuppy
greek|myth~|god|goddess|legend|ancient|roman = Mythic, Golden, Immortal, Divine | Apollo, Athena, Titan, Oracle, Pegasus, Odyssey, Olympus
christmas|holiday|winter|snow|ice = Jolly, Frosty, Snowy, Merry | Mistletoe, Tinsel, Sleigh, Holly, Icicle, Blizzard, Garland
whiske?y|bourbon|drink|cocktail|wine|bar|tequila|beer|champagne = Neat, Smooth, Spiked, Bubbly | Whiskey, Bourbon, Champagne, Julep, Moonshine, Toddy, Tequila
coffee|tea|cafe|espresso = Creamy, Bold, Roasted, Steamin | Mocha, Espresso, Latte, Java, Cappuccino, Cinnamon
car|truck|race|racing|speed|fast|nascar = Turbo, Speedy, Full Throttle, Racin | Roadster, Throttle, Mustang, Checkers, Camaro, Hot Rod
jewel|gem|diamond|sparkle|glitter|fashion|gold = Sparklin, Polished, Glitzy, Precious | Diamond, Sapphire, Ruby, Emerald, Topaz, Jewel, Sequin
magic~|witch|wizard|fairy|halloween|spooky|ghost|vampire = Magic, Enchanted, Spellbound, Haunted | Spell, Potion, Wand, Phantom, Raven, Charm, Pixie
travel|city|cities|road|map|adventure|explor~ = Runaway, Wanderin, Faraway, Roamin | Passport, Highway, Compass, Voyage, Skyline, Postcard
dog|cat|animal|bird|wild ?life|zoo|safari|jungle = Wild, Prowlin, Feathered, Untamed | Falcon, Tiger, Fox, Panther, Sparrow, Coyote, Mockingbird
gambl~|poker|vegas|casino|card|luck = Lucky, High Rollin, All In, Wild Card | Jackpot, Ace, Joker, Gambler, Roulette, Royal Flush
love|romance|valentine|wedding|heart = Smitten, Lovestruck, Tender, Sweet | Valentine, Sweetheart, Crush, Serenade, Kiss, Darlin
book|story|stories|read|liter~|poet|shakespeare = Untold, Storybook, Poetic, Epic | Chapter, Novel, Sonnet, Riddle, Fable, Poet
sport|football|baseball|basketball|soccer|game = Undefeated, All Star, Winnin, Championship | Champion, Touchdown, Slugger, Trophy, Overtime, Homerun
patriot~|america~|usa|military|army|flag|fourth of july = Brave, Proud, Liberty, Gallant | Liberty, Glory, Patriot, Sparkler, Freedom, Bugle
fruit|berr~|strawberr~|cherr~|peach|apple = Juicy, Ripe, Sun Kissed, Tart | Peach, Cherry, Plum, Blackberry, Mango, Tangerine
desert|cactus|canyon|southwest|mountain|nature|forest = Rugged, Desert, Wild, Sun Baked | Canyon, Cactus, Mesa, Ridge, Cedar, Sagebrush, Summit
disco|dance|party|retro|vintage|80s|70s = Disco, Groovy, Neon, Dancin | Disco, Confetti, Boogie, Mirrorball, Tango, Polka
`);
const TRAITS = bank(`
boss|bossy|attitude|sass|diva|opinion|stubborn|spoiled|mean = Bossy, Sassy, Headstrong | Attitude, Boss, Diva, Sass
sweet|kind|gentle|cuddl~|love|lovin|affection~|friendly|snuggl~ = Sweet, Gentle, Tender | Sweetheart, Cuddles, Darlin, Sugar
shy|quiet|calm|timid|chill|laid ?back|easygoing = Quiet, Shy, Hushed | Whisper, Hush, Lullaby
fast|quick|run|race|racing|zoom|speed = Speedy, Swift, Runaway | Rocket, Bullet, Zoomies, Dash
wild|crazy|naughty|troubl~|mischie~|escape|bit(e|es|ing)\\b|kick|buck = Rowdy, Reckless, Untamed | Trouble, Mischief, Ruckus, Mayhem
sleep|nap|lazy|snore|tired = Sleepy, Dreamy, Lazy | Dreamer, Snooze, Daydream
hungry|eat|food|treat|snack|carrot|apple|milk = Hungry, Greedy, Well Fed | Snacks, Seconds, Biscuit
brave|bold|fearless|confident|tough|strong|fight|surviv~|miracle = Brave, Fearless, Mighty | Courage, Warrior, Miracle, Grit
funny|goof~|silly|clown|play|joke|laugh = Goofy, Playful, Giggly | Joker, Clown, Giggles, Prankster
curious|nosy|smart|clever|explor = Curious, Clever, Nosy | Detective, Riddle, Scout
big|tall|huge|giant|long leg|leggy = Mighty, Grand, Leggy | Giant, Stilts, Mountain
small|tiny|little|short|petite|mini = Tiny, Pocket, Little | Button, Peanut, Pebble
jump|bounc~|hop|leap = Bouncy, Leapin, Springy | Hopscotch, Leap, Bounce
star\\b|white star = Starry, Starlit | Star, Starlight
blaze = Blazin, Bright | Blaze, Wildfire
sock|stocking|white (leg|feet|foot) = Fancy, Sock Hop | Socks, Boots, Stockings
snip|strip|stripe = Striped, Snappy | Snip, Stripe
heart = Tender, True | Heart, Valentine
blue eye|eyes?\\b|lash = Blue Eyed, Bright Eyed | Wink, Lashes, Gaze
night|midnight|late|thunder~|storm|rain|snow = Midnight, Stormy | Storm, Thunder, Moonlight
loud|scream|whinn~|talk|nicker|noisy = Loud, Chatty | Holler, Echo, Ruckus
pretty|beaut~|gorgeous|elegant|fancy|model|stunning = Fancy, Elegant, Dazzlin | Beauty, Showstopper, Knockout
muddy|mud|dirt|messy|roll = Muddy, Messy | Mudpie, Puddles
early|surprise|twin|unexpected = Early, Unexpected | Surprise, Plot Twist
`);
const SEXWORD = { filly: { front: ['Miss', 'Lady', 'Her'], end: ['Lady', 'Queen', 'Girl', 'Belle', 'Duchess', 'Darlin'] }, colt: { front: ['Mister', 'King', 'His'], end: ['King', 'Boy', 'Outlaw', 'Playboy', 'Duke', 'Hombre'] }, gelding: { front: ['Mister', 'Sir', 'His'], end: ['Gent', 'Cowboy', 'Fella', 'Buddy', 'Sheriff', 'Sidekick'] } };
const ABC = Object.fromEntries(`Amber Amazin Artful|Ace Arrow Anthem Angel;Bold Blazin Bluegrass|Bandit Ballad Bonfire Blossom;Cosmic Crimson Classy|Comet Cadillac Canyon Charm;Dazzlin Dusty Dapper|Diamond Dream Drifter Dynamo;Electric Easy Elegant|Echo Ember Encore Eagle;Fancy Fearless Famous|Firefly Fortune Falcon Fiddle;Golden Glamorous Gallant|Gambler Glory Gemstone Galaxy;Honey Humble Heavenly|Harmony Hero Heartbreaker Halo;Icy Iron Infinite|Icon Idol Ivy Indigo;Jazzy Jolly Jaded|Jewel Jackpot Jubilee Jukebox;Keen Kissed Kindred|Keepsake Kingdom Knockout Kite;Lucky Lonesome Lively|Legend Lullaby Lasso Lightnin;Midnight Mighty Magic|Maverick Melody Moonbeam Mirage;Noble Neon Nifty|Nova Nightingale Nugget Nomad;Outlaw Only Opulent|Orbit Oasis Opal Oracle;Painted Precious Perfect|Pistol Promise Phoenix Pearl;Quiet Quick Quirky|Quest Queen Quartz Quicksilver;Royal Reckless Ruby|Rebel Rodeo Rhapsody Rocket;Silver Southern Sassy|Stardust Serenade Saint Spark;Timeless Twilight Tender|Thunder Treasure Tango Tempest;Untamed Unbridled Ultimate|Uproar Upstart Unicorn Universe;Velvet Vivid Vintage|Valentine Voyage Vision Victory;Wild Whiskey Wicked|Whisper Wildfire Wonder Wildflower;Xtra Xtreme|Xpress Xcalibur;Young Yonder|Yankee Yodel Yarrow;Zesty Zippy Zany|Zephyr Zinger Zenith Zodiac`.split(';').map(l => { const [a, n] = l.split('|').map(x => x.split(' ')); return [a[0][0], { a, n }]; }));
const FILL = { a: ['Wild', 'Lucky', 'Royal', 'Velvet', 'Lonesome', 'Reckless', 'Fancy', 'Southern', 'Midnight', 'Famous'], n: ['Legend', 'Rebel', 'Dream', 'Thunder', 'Whiskey', 'Secret', 'Gambler', 'Melody', 'Sensation', 'Promise'] };
const HUES = /^(red|blue|black|white|gold|silver|golden|green|pink|purple|gr[ae]y|brown|one|first|last|best|hot|cool|big|little|fancy|platinum|wild|lookin|.{3,}in|.{3,}ed)$/i;
const letterOf = s => { const m = String(s).match(/\b(?:letter|(?:start|begin)\w*(?:\s+with)?)\s+(?:(?:the|a|an)\s+)?(?:letter\s+)?["“'‘]?([a-z])["”'’]?(?![a-z])/i); return m ? m[1].toUpperCase() : ''; };

const SHE = /^(lady|queen|girl|belle|duchess|miss|princess|diva|starlet|mermaid|tiara|athena|her|cowgirl|mama|goddess)$/, HE = /^(king|boy|cowboy|duke|mister|sir|his|playboy|hombre|gent|fella|prince|apollo|daddy|man)$/;
// What the visitor typed, turned into words with a note of the field they came from.
function formWords(v) {
  const words = [], unused = [], a = {}, put = (s, t, l) => l.forEach(w => w && w.length > 1 && words.push({ w, s, t }));
  for (const k of ['color', 'theme', 'sire', 'dam', 'trait']) { const raw = String(v[k] || '').trim(); a[k] = raw && !skip(raw) ? scrub(raw) : ''; if (raw && !a[k]) unused.push(k); }
  const letter = letterOf(a.theme), own = (k, s) => { // no list for it: use the visitor's own words
    const n = title(s).split(' ').filter(x => x.length > 2 && !WEAK.has(x.toLowerCase()) && !EDGE.has(x.toLowerCase()) && !/\d/.test(x) && !/^(theme|themed|names?|things?|foal|horse|filly|colt|color|coat|she|her|his|loves?|likes?|has|with|mostly|kinda)$/i.test(x));
    if (!n.length) return false;
    const h = heart(n.join(' '));
    if (k === 'color') put(k, 'a', [n[0]]); else if (h && h.one) { put(k, 'n', [h.one]); if (h.adj) put(k, 'a', [/[^su]s$/.test(h.adj) ? ing(h.adj.replace(/(ch|sh|ss|x|z)es$|s$/, '$1')) : h.adj]); } else put(k, 'a', [h && h.verb ? ing(h.verb) : n[0]]);
    return true; };
  const look = (k, lists, s, most) => { let hit = lists.filter(b => b.k.test(s)); if (k === 'color') hit = hit.sort((p, q) => s.search(p.k) - s.search(q.k)).slice(0, 1); hit.slice(0, most).forEach(b => { put(k, 'a', b.a); put(k, 'n', b.n); }); return hit.length > 0; };
  if (a.color && !look('color', COLORS, a.color, 1) && !own('color', a.color)) unused.push('color');
  if (a.theme) { const rest = letter ? a.theme.replace(/\b(only|names?|that|which|letter|(start|begin)\w*|with|the|all)\b/gi, ' ').replace(/(^|\s)["“'‘]?[a-z]["”'’]?(?=\s|$)/gi, ' ').trim() : a.theme;
    const got = rest && look('theme', THEMES, rest, 2) || rest && own('theme', rest); if (letter) { put('theme', 'a', ABC[letter].a); put('theme', 'n', ABC[letter].n); } else if (!got) unused.push('theme'); }
  if (a.trait && !look('trait', TRAITS, a.trait, 3) && !own('trait', a.trait)) unused.push('trait');
  for (const k of ['sire', 'dam']) if (a[k]) { const l = [...new Set(parentWords(a[k]))]; if (!l.length) unused.push(k); l.forEach(w => put(k, HUES.test(w) || FEEL.test(w) ? 'a' : 'n', [w])); }
  return { words, unused, letter, sex: SEXWORD[v.sex] ? v.sex : '' };
}
function formNames(v, rnd = Math.random) {
  const { words, unused, letter, sex } = formWords(v), any = l => l[Math.floor(rnd() * l.length)], list = [], seen = new Set();
  const wrong = sex === 'filly' ? HE : sex ? SHE : /^$/, fits = w => !w.w.toLowerCase().split(' ').some(x => wrong.test(x)); // no Lady for a colt
  { const keep = words.filter(fits); [...new Set(words.map(w => w.s))].filter(s => !keep.some(w => w.s === s)).forEach(s => unused.push(s)); words.splice(0, words.length, ...keep); }
  const src = [...new Set(words.map(w => w.s))], pre = scrub(clean(v.letters).replace(/[^A-Za-z]/g, '').slice(0, 3)).toUpperCase(), same = x => clean(x).toLowerCase().replace(/[^a-z]/g, '');
  const typed = ['color', 'theme', 'sire', 'dam', 'trait'].map(k => same(v[k])), S = sex && SEXWORD[sex], X = (w, t) => ({ w, s: '', t });
  const from = (t, not) => { // pick the field first, so a field with few words gets the same chance as one with many
    const ok = words.filter(w => (w.t === t || t === 'f' && (w.t === 'a' || !/s$/.test(w.w))) && !not.includes(w.s)), k = any([...new Set(ok.map(w => w.s))]); return k ? any(ok.filter(w => w.s === k)) : null; };
  const add = p => {
    if (p.some(x => !x)) return;
    for (const run of [false, true]) {
      const out = []; let glued = false;
      p.forEach((x, i) => { const y = p[i - 1]; if (i) { if (run && !glued && x.w && y.w && fuse(y.w, x.w) && !/ /.test(y.w + x.w) && i === p.length - 1) glued = true; else out.push(' '); } out.push(x); });
      if (run && !glued) continue;
      let n = out.map(x => x.w || x).join(''); const base = n, ks = [...new Set(p.map(x => x.s).filter(Boolean))];
      if (letter && n[0].toUpperCase() !== letter) continue;
      if (pre && (pre + ' ' + n).length <= MAX) { n = pre + ' ' + n; out.unshift(pre + ' '); }
      const key = same(n), c = core(base); if (n.length > MAX || seen.has(key) || typed.includes(same(base)) || new Set(c).size !== c.length || c.some((x, i) => c.some((y, j) => i !== j && y.length > 3 && x.includes(y)))) continue;
      const low = base.replace(/([a-z])(?=[A-Z])/g, '$1 ').toLowerCase().split(' '); if (low.some(x => SHE.test(x)) && low.some(x => HE.test(x))) continue;
      seen.add(key); if (check(n).length) continue;
      list.push({ n, ks, g: ks.join(), bits: out.map(x => x.w && x.s ? { w: x.w, s: x.s } : x.w || x), run });
    }
  };
  if (!src.length && !sex) return { list, unused, letter };
  for (let i = 0; i < 900; i++) {
    const kind = i % 9, A = from('f', []), N = A && from('n', [A.s]) || from('n', []), a1 = A && N && A !== N ? A : X(any(FILL.a), 'a'), n1 = N || X(any(FILL.n), 'n');
    const lone = src.length < 2, end = S && { w: any(S.end), s: 'sex', t: 'n' }, front = S && { w: any(S.front), s: 'sex', t: 'a' };
    if (lone && i % 2 && words.length) { const w = any(words); add(w.t === 'a' ? [w, X(any(FILL.n), 'n')] : [X(any(FILL.a), 'a'), w]); if (end) add(w.t === 'a' || !/s$/.test(w.w) ? [w, end] : [front, w]); continue; }
    if (kind < 3) add([a1, n1]);
    else if (kind === 3) { const M = from('n', [n1.s]); add([n1, 'N', M].map(x => x === 'N' ? { w: 'N', s: '' } : x)); }
    else if (kind === 4) { const M = from('n', [a1.s, n1.s]) || from('n', [n1.s]); add([a1, n1, { w: 'N', s: '' }, M]); }
    else if (kind === 5) { const M = from('n', [a1.s, n1.s]); add([a1, /s$/.test(n1.w) ? null : n1, M]); }
    else if (kind === 6 && S) add([a1, /s$/.test(n1.w) ? null : n1, end]);
    else if (kind === 7 && S) add([front, a1, n1]);
    else if (S) { add([a1, end]); add([X(any(FILL.a), 'a'), end].concat([])); add([front, n1]); }
    else add([X(any(FILL.a), 'a'), a1.t === 'n' ? a1 : null, n1]);
  }
  const need = Math.min(2, src.length + (sex ? 1 : 0)), good = list.filter(x => x.ks.length >= need); // two fields in every name whenever that fits
  let best = good.length > 5 ? good : list; const front = best.filter(x => pre && x.n.startsWith(pre + ' ')); if (front.length > 11) best = front;
  return { list: best, unused, letter };
}
// Six at a time. Fields that haven't had a turn go first, then new words, then a mix of shapes and lengths.
function formPick(list, used, count = 6, rnd = Math.random) {
  let left = list.filter(x => !used.has(x.n)), fresh = false; if (left.length < count) { fresh = used.size > 0; used.clear(); left = list; }
  const out = [], turns = {}, had = {};
  while (out.length < count && left.length) {
    const want = out.length % 3 === 0 ? 'three' : out.length % 3 === 1 ? 'two' : 'run'; let best = null, top = -1e9;
    for (const x of left) { const c = core(x.n); if (out.includes(x)) continue;
      const v = x.ks.reduce((p, k) => p + 3 / (1 + (turns[k] || 0) * 2), 0) - c.reduce((p, w) => p + (had[w] || 0) * 3, 0) + (shape(x.n) === want ? 2 : 0) + Math.min(x.n.length, 17) * .08 + rnd() * 1.5; if (v > top) { top = v; best = x; } }
    if (!best) break; out.push(best); used.add(best.n); best.ks.forEach(k => { turns[k] = (turns[k] || 0) + 1; }); core(best.n).forEach(w => { had[w] = (had[w] || 0) + 1; });
  }
  return { out, fresh };
}

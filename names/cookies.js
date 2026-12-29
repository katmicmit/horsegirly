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

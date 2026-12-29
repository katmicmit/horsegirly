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

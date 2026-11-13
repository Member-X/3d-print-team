// story/make_shots.mjs — shot list for "The Washing Machine That Uses No Water". Shots start 0.12 s before a sentence (number) or a cue word ([word, approx]).
// Run: node projects/waterless-washer/story/make_shots.mjs
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const dir = path.dirname(fileURLToPath(import.meta.url)), proj = path.dirname(dir);
const words = JSON.parse(fs.readFileSync(path.join(proj, 'timeline/words.json'), 'utf8')).words;
const sj = JSON.parse(fs.readFileSync(path.join(proj, 'timeline/sentences.json'), 'utf8')); const SENT = sj.sentences || sj;
const DUR = 505.3;
const norm = s => s.toLowerCase().replace(/[^\w']/g, '');
const at = (w, approx) => { const m = norm(w); const c = words.filter(k => Math.abs(k.start - approx) < 4 && norm(k.word).startsWith(m)).sort((a, b) => Math.abs(a.start - approx) - Math.abs(b.start - approx)); if (!c.length) throw new Error('cue not found: ' + w + '@' + approx); return c[0].start; };
const C = { type: 'cut' }, W = { type: 'whip', dur: 0.3, dir: 1 }, FL = { type: 'flash', dur: 0.3 }, D = (d = 0.4) => ({ type: 'dip', dur: d });
const x = (name, at = 0, gain = -14, o = {}) => ({ at, name, gain, ...o });
const CH = [x('swish', 0, -10), x('pop', 0.35, -12)];
const POPS = (n, t0 = 0.3, dt = 0.5) => Array.from({ length: n }, (_, i) => x('pop', t0 + i * dt, -15));
const RT = ['roomtone', -28], HUM = ['hum', -30];
const S = [
  // hook
  ['a01', 0, 'laundry', 'Washer tumbling clothes with no water; NO WATER badge', C, [x('hum', 0, -24, { dur: 3 }), x('pop', 1.6, -14)], RT],
  ['a02', 1, 'plant', 'Industrial steel CO2 cleaner running: REAL', C, [x('hum', 0, -22, { dur: 2.2 })], HUM],
  ['a03', 2, 'paper', 'Navy anchor badge: U.S. NAVY TESTED', C, [x('ding', 0.4, -14)]],
  ['a04', 3, 'paper', 'CO2 molecule; you breathe out a cloud; soda can fizzes', C, [x('pop', 0.5, -14), x('swish', 2.0, -16), x('shimmer', 3.6, -16)]],
  ['a05', 4, 'paper', 'Three panels: SQUEEZE (piston) → LIQUID → DRY shirt', C, [x('whoosh', 0.4, -16), x('pop', 2.4, -14), x('ding', 4.6, -14)]],
  // setup
  ['b01', 5, 'laundry', 'You carries a laundry basket to the washer', D(0.3), [x('footstep', 0.2, -18), x('footstep', 0.6, -18)], RT],
  ['b02', 6, 'stage', 'One jug: 14 GAL, star water label', C, [x('pop', 0.5, -14)]],
  ['b03', 7, 'stage', 'Jugs 20 and 40 join the 14', C, POPS(2, 0.6, 2.0)],
  ['b04', 8, 'paper', 'Jugs pile up: THOUSANDS OF GALLONS A YEAR; pump, heat, drain icons', C, [...POPS(6, 0.3, 0.25), x('swish', 3.6, -16)]],
  ['b05', 9, 'paper', 'Gallon counter rolls toward GOAL: 0', C, [x('counter', 0.3, -18, { dur: 2 })]],
  ['b06', 10, 'stage', 'Three doors open: GAS, AIR, BEADS', W, POPS(3, 1.6, 1.0)],
  ['b07', 11, 'paper', 'Three tags: WHO USES IT / GOOD AT / FALLS SHORT', C, POPS(3, 0.3, 1.1)],
  ['b08', 12, 'paper', 'You thinks, big question mark', C, [x('blip', 0.4, -14)]],
  ['b09', 13, 'laundry', 'Empty dashed spot in the laundry room: ?', C, [x('riser', 0, -18, { dur: 2.5 })], RT],
  // ch1 dry cleaning
  ['c01', 14, 'paper', 'Chapter 1: DRY CLEANING ISN\'T DRY', FL, CH],
  ['c02', 15, 'paper', 'Suit on a hanger: DRY = NO LIQUID? then NOPE stamp', C, [x('hit', 2.6, -12)]],
  ['c03', 17, 'paper', 'Suit dunked into a tank of liquid', C, [x('swish', 0.4, -14), x('blip', 1.0, -16)]],
  ['c04', 18, 'paper', 'Tank label NOT WATER with crossed-out drop', C, [x('pop', 0.6, -14)]],
  ['c05', 19, 'paper', '1800s: gas can catches fire', C, [x('whoosh', 2.2, -14)]],
  ['c06', 20, 'paper', 'PERC barrel, timeline 1930s-40s', C, [x('pop', 1.0, -14), x('pop', 4.0, -14)]],
  ['c07', 21, 'paper', 'Perc wipes grease; flame crossed out', C, [x('swish', 0.6, -14), x('ding', 2.4, -14)]],
  ['c08', 22, 'paper', 'Warning sign, worried you, smog cloud', C, [x('buzz', 0.4, -20, { dur: 0.6 })]],
  ['c09', 23, 'paper', 'Timeline: CALIFORNIA 1991 TOXIC → 2023 PHASED OUT', C, [x('hit', 1.6, -14), x('hit', 4.6, -14)]],
  ['c10', 24, 'paper', 'Dictionary card: DRY = NO WATER', C, [x('pop', 0.6, -14)]],
  ['c11', 25, 'paper', 'Beakers with ?: which liquid is safest?', C, POPS(3, 1.4, 0.4)],
  ['c12', 27, 'paper', 'Checklist CHEAP / FLOATS AWAY; you breathes out CO2', C, [x('tick', 1.0, -16), x('tick', 2.4, -16), x('shimmer', 3.6, -16)]],
  // ch2 gas into liquid
  ['d01', 28, 'paper', 'Chapter 2: TURNING GAS INTO A LIQUID', FL, CH],
  ['d02', 29, 'paper', 'You tips a bottle; gas floats up, nothing pours', C, [x('swish', 0.4, -16)]],
  ['d03', 30, 'paper', 'Dry ice block, fog: FROZEN CO2', C, [x('wind', 0, -24, { dur: 3 })]],
  ['d04', 31, 'paper', 'Dry ice shrinks to gas; NO PUDDLE', C, [x('wind', 0, -24, { dur: 4 }), x('pop', 3.4, -14)]],
  ['d05', 32, 'paper', 'SOLID jumps over LIQUID (X) to GAS at normal air pressure', C, [x('whoosh', 1.2, -16), x('hit', 2.4, -16)]],
  ['d06', 33, 'paper', 'Piston squeezes CO2 gas into liquid: ROOM TEMP', C, [x('riser', 0.2, -16, { dur: 2.5 }), x('ding', 2.8, -14)]],
  ['d07', 34, 'plant', 'Big steel cleaner: TERSUS SOLUTIONS', W, [x('hum', 0, -22, { dur: 3 })], HUM],
  ['d08', 35, 'plant', 'You loads clothes; door seals', C, [x('swish', 0.6, -14), x('kick', 2.4, -10)], HUM],
  ['d09', 36, 'paper', 'Gauge climbs to 950 PSI', C, [x('riser', 0.4, -16, { dur: 3.5 }), x('hit', 4.2, -12)]],
  ['d10', 37, 'paper', 'Tire gauge 35 vs big gauge 950', C, [x('pop', 0.4, -14), x('pop', 1.4, -14)]],
  ['d11', 38, 'plant', 'Porthole close-up: liquid fills, clothes tumble gently', C, [x('slowmo', 0.4, -18)], HUM],
  ['d12', 39, 'paper', 'Magnified fabric pores; liquid flushes grime out', C, [x('shimmer', 1.0, -16)]],
  ['d13', 40, 'paper', 'Heater crossed out: NO WATER TO HEAT', C, [x('pop', 1.6, -14)]],
  ['d14', 41, 'paper', 'Gauge needle drops to zero', C, [x('swish', 0.8, -14)]],
  ['d15', 42, 'plant', 'Liquid flashes to gas; shirt lifted out DRY', C, [x('whoosh', 0.6, -16), x('ding', 3.4, -14)], HUM],
  ['d16', 43, 'paper', 'Stopwatch: 20-30 MIN', C, [x('clock', 0.2, -20, { dur: 2 })]],
  ['d17', 44, 'plant', 'Roof vent crossed out', C, [x('hit', 0.8, -14)], HUM],
  ['d18', 45, 'paper', 'Loop: CAUGHT → CLEANED → USED AGAIN around a tank', C, POPS(3, 0.2, 0.5)],
  ['d19', 46, 'paper', '98% bar fills; COMPANY\'S NUMBER note', C, [x('counter', 0.4, -18, { dur: 2 }), x('ding', 2.6, -14)]],
  ['d20', 47, 'paper', 'SCIENCE ✓, then WHO PAYS? with coins', C, [x('ding', 0.4, -14), x('pop', 2.4, -14)]],
  // ch3 who's using it
  ['e01', 49, 'paper', 'Chapter 3: WHO\'S USING IT; HARD TO CLEAN, $$$', FL, CH],
  ['e02', 50, 'paper', 'Navy anchor + map pin PORT HUENEME, CA + CEC pill', C, [x('pop', 1.4, -14), x('pop', 4.0, -14)]],
  ['e03', 52, 'stage', '150 LB laundry on a scale; 117 GALLONS SAVED jugs', C, [...POPS(5, 1.4, 0.3), x('ding', 4.6, -14)]],
  ['e04', 53, 'paper', 'Firefighter coat + helmet', C, [x('pop', 0.4, -14)]],
  ['e05', 54, 'paper', 'Smoke and soot soak the coat; you recoils', C, [x('wind', 0.3, -22, { dur: 3 }), x('hit', 5.0, -16)]],
  ['e06', 55, 'plant', 'Coat goes into the CO2 cleaner: CALIFORNIA GEAR COMPANY', C, [x('swish', 0.6, -14)], HUM],
  ['e07', 56, 'sky', 'Hiking jacket on a mountain: OUTDOOR CLOTHING', C, [x('wind', 0, -22, { dur: 1.5 })]],
  ['e08', 57, 'paper', 'Used jackets roll through CO2 cleaner onto a RESALE rack; 2014', C, [x('pop', 1.4, -14), x('swish', 4.0, -14), x('ding', 8.0, -14)]],
  ['e09', 58, 'paper', 'Jacket avoids hot water + dryer, smiles at CO2', C, [x('buzz', 1.0, -20, { dur: 0.5 }), x('ding', 4.0, -14)]],
  ['e10', 59, 'paper', 'REAL ✓ WORKING ✓', C, [x('ding', 0.6, -14), x('ding', 1.6, -14)]],
  ['e11', 60, 'laundry', 'Your laundry room: NOT HERE', C, [x('hit', 0.8, -16)], RT],
  ['e12', 61, 'paper', 'Re-hook: box labeled 2006 with ?, BUILT FOR HOMES', C, [x('riser', 0, -16, { dur: 3 }), x('ding', 5.0, -14)]],
  // ch4 air
  ['f01', 62, 'paper', 'Chapter 4: WASHING WITH AIR; MARCH 2006 · JAPAN · SANYO AQUA', FL, CH],
  ['f02', 63, 'laundry', 'Front-loader washing with water', C, [x('hum', 0, -22, { dur: 3 })], RT],
  ['f03', 64, 'laundry', 'Panel zoom: AIR WASH button; FIRST', C, [x('blip', 1.2, -12), x('ding', 3.6, -14)], RT],
  ['f04', 65, 'paper', 'O2 + one more O = O3 OZONE', C, [x('pop', 1.0, -14), x('pop', 3.0, -14)]],
  ['f05', 66, 'paper', 'Lightning storm; you sniffs the clean smell', C, [x('thunder', 0.8, -16, { dur: 3 }), x('swish', 2.8, -16)]],
  ['f06', 67, 'sky', 'Ozone layer high up blocks UV rays from the sun', C, [x('shimmer', 1.6, -16)]],
  ['f07', 68, 'paper', 'Ground level: you coughs; IRRITATES LUNGS', C, [x('buzz', 1.2, -20, { dur: 0.6 })]],
  ['f08', 69, 'paper', 'Ozone hits germs and smell molecules, they pop', C, [x('pop', 1.4, -14), x('pop', 2.2, -14), x('pop', 3.0, -14)]],
  ['f09', 70, 'laundry', 'Ozone air swirls into the drum; 30 MIN; FRESH', C, [x('wind', 0.3, -20, { dur: 4 }), x('shimmer', 4.4, -14)], RT],
  ['f10', 71, 'paper', 'Big crossed-out drop: NO WATER AT ALL', C, [x('hit', 0.2, -12)]],
  ['f11', 72, 'paper', 'Rinse water saved in a tank, ozone bubbles, arrow back: REUSED', C, [x('blip', 2.4, -16), x('ding', 6.0, -14)]],
  ['f12', 74, 'paper', 'Muddy shirt: AIR ✗ stain stays, WATER ✓ clean', C, [x('buzz', 1.2, -20, { dur: 0.5 }), x('ding', 2.8, -14)]],
  ['f13', 75, 'paper', 'ODORS ✓ GERMS ✓; jacket and pillow', C, POPS(4, 0.6, 0.6)],
  ['f14', 76, 'paper', 'SANYO → PANASONIC', C, [x('swish', 0.6, -14)]],
  ['f15', 77, 'paper', 'Tease: beads pour out of a cup', C, [x('shimmer', 3.6, -16)]],
  // ch5 beads
  ['g01', 78, 'paper', 'Chapter 5: A LITTLE WATER AND A LOT OF BEADS; XEROS · UNIVERSITY OF LEEDS', FL, CH],
  ['g02', 79, 'paper', 'Scale: water jugs swapped for a bag of beads', C, [x('swish', 1.4, -14), x('pop', 2.6, -14)]],
  ['g03', 80, 'paper', 'Drum: beads, a little water, detergent drops in', C, POPS(3, 0.6, 0.9)],
  ['g04', 81, 'paper', 'Close: beads tumble through a shirt, dirt flies off', C, [x('swish', 0.4, -16), x('swish', 1.6, -16)]],
  ['g05', 82, 'paper', 'Cutaway: water = SLIDE, beads = SCRUB', C, [x('pop', 1.4, -14), x('pop', 3.6, -14)]],
  ['g06', 83, 'paper', 'Beads drop through drum holes into a holding tank', C, [x('swish', 0.8, -14), x('ding', 4.0, -14)]],
  ['g07', 84, 'stage', 'Bars: normal water 100 vs Xeros ~30: ABOUT 70% LESS', C, [x('counter', 0.4, -18, { dur: 2 }), x('ding', 2.6, -14)]],
  ['g08', 85, 'paper', 'Hotel with machines', C, [x('pop', 0.4, -14)]],
  ['g09', 86, 'paper', 'Trophy: BEST OF CES 2018 · LAS VEGAS', C, [x('ding', 0.6, -12), x('shimmer', 1.2, -16)]],
  ['g10', 87, 'paper', 'Store shelf with an empty spot ?', C, [x('blip', 1.4, -14)]],
  ['g11', 88, 'paper', 'Road sign turns: NEW DIRECTION', C, [x('swish', 0.4, -14)]],
  ['g12', 89, 'paper', 'License doc → manufacturers; XFILTRA filter', C, [x('pop', 1.6, -14), x('ding', 4.6, -14)]],
  ['g13', 90, 'paper', 'Filter catches plastic fibers: 90%+', C, [x('counter', 2.0, -18, { dur: 2 }), x('ding', 4.4, -14)]],
  ['g14', 91, 'paper', 'Fibers float into a river with fish', C, [x('blip', 1.0, -16)]],
  ['g15', 92, 'stage', 'GAS / AIR / BEADS cards with checks; then what holds them back?', C, [...POPS(3, 0.4, 0.5), x('riser', 2.6, -16, { dur: 2 })]],
  // ch6 the catch
  ['h01', 94, 'paper', 'Chapter 6: THE CATCH; gauge in the red', FL, CH],
  ['h02', 95, 'plant', 'Steel cleaner: THICK STEEL, SEALS, SAFETY VALVE tags', C, POPS(3, 2.4, 1.6), HUM],
  ['h03', 96, 'paper', 'Machine on a scale, price tag $$$', C, [x('hit', 0.4, -14), x('pop', 1.0, -14)]],
  ['h04', 97, 'paper', 'Clipboard: NIOSH · U.S. WORKPLACE SAFETY AGENCY', C, [x('swish', 0.4, -14)]],
  ['h05', 99, 'paper', 'Checklist ticks: SAFETY HAZARDS, COSTS A LOT, DIRT SETTLES BACK, PROTEIN STAINS', C, [x('tick', 0.4, -14), x('tick', 1.6, -14), x('tick', 2.8, -14), x('tick', 4.6, -14)]],
  ['h06', 100, 'paper', 'CO2 is a greenhouse gas; machine catches it back into a tank', C, [x('swish', 2.6, -14), x('ding', 4.6, -14)]],
  ['h07', 101, 'paper', 'Air over a shirt: FRESH ✓ SCRUB ✗', C, [x('wind', 0, -22, { dur: 2 }), x('ding', 2.4, -14), x('buzz', 3.2, -20, { dur: 0.5 })]],
  ['h08', 103, 'paper', 'Beads + water + collector; critic asks WORTH IT? about plastic', C, POPS(3, 0.4, 1.2)],
  ['h09', 104, 'laundry', 'Regular washer gets an upgrade sparkle', C, [x('shimmer', 0.6, -14)], RT],
  ['h10', 105, 'stage', 'Jugs: STANDARD 20 vs ENERGY STAR 14', C, [x('pop', 1.0, -14), x('pop', 4.0, -14)]],
  ['h11', 106, 'paper', '14 ≠ 0', C, [x('hit', 0.2, -14)]],
  ['h12', 107, 'laundry', 'Washer thumbs up: CHEAP, YOUR PLUMBING, grass + muddy dog towel come out clean', C, [x('pop', 0.6, -14), x('pop', 2.0, -14), x('ding', 5.0, -14)], RT],
  // ch7 try this at home
  ['i01', 108, 'paper', 'Chapter 7: TRY THIS AT HOME; house with CO2 cleaner crossed', FL, CH],
  ['i02', 109, 'paper', 'You grabs a lightbulb idea', C, [x('ding', 0.6, -14)]],
  ['i03', 110, 'laundry', 'Dial turned to COLD; heating flame crossed', C, [x('tick', 0.6, -14), x('pop', 2.6, -14)], RT],
  ['i04', 111, 'garden', 'Jacket on a clothesline in the breeze', C, [x('wind', 0, -22, { dur: 4 })]],
  ['i05', 112, 'garden', 'HOMEMADE AIR WASH, minus ozone', C, [x('pop', 0.6, -14)]],
  ['i06', 113, 'paper', 'Washer water label: 7 GAL, magnifier', C, [x('swish', 0.4, -14), x('ding', 5.0, -14)]],
  ['i07', 114, 'paper', 'Secondhand jacket with tiny tag: CO2 CLEANED', C, [x('pop', 5.0, -14)]],
  // payoff
  ['j01', 115, 'paper', 'Back to the question: ? with a rewind arrow', D(0.4), [x('swish', 0.4, -14)]],
  ['j02', 116, 'laundry', 'Empty dashed spot again', C, [x('riser', 0, -18, { dur: 2 })], RT],
  ['j03', 117, 'paper', 'Steel cleaner with 950 PSI gauge', C, [x('hit', 2.4, -14)]],
  ['j04', 118, 'paper', 'NAVY ✓ RESALE WAREHOUSE ✓', C, [x('ding', 0.6, -14), x('ding', 1.6, -14)]],
  ['j05', 119, 'laundry', 'Cleaner too big for the laundry room door; price tag', C, [x('hit', 0.8, -12), x('pop', 2.0, -14)], RT],
  ['j06', 120, 'stage', 'AIR: freshen ✓ wash ✗; BEADS: still a little water', C, POPS(3, 0.4, 1.4)],
  ['j07', 121, 'laundry', 'Water drop gets a crown on the washer: BEST ALL-AROUND', C, [x('ding', 1.4, -12)], RT],
  ['j08', 122, 'stage', 'Gear cards: EXPENSIVE, DELICATE, DANGEROUS', C, POPS(3, 2.6, 1.0)],
  ['j09', 123, 'paper', 'Price line falls over time: FIRST WHERE IT\'S WORTH IT → CHEAPER LATER?', C, [x('swish', 1.0, -14), x('ding', 5.4, -14)]],
  // outro
  ['k01', 125, 'laundry', 'You leans on a CO2 cleaner in a laundry room, shrugs: WOULD YOU?', D(0.4), [x('pop', 0.6, -14)], RT],
  ['k02', 126, 'paper', 'Comment bubble', C, [x('pop', 0.3, -14)]],
  ['k03', 127, 'paper', 'Subscribe button + bell + little washer', C, [x('pop', 0.6, -14), x('ding', 3.0, -12)]],
];
const shots = S.map(([id, cue, set, scene, inn, sfx, amb]) => {
  const st = typeof cue === 'number' ? (cue === 0 ? 0 : SENT[cue].start - 0.12) : at(cue[0], cue[1]) - 0.12;
  return { id, start: +Math.max(0, st).toFixed(3), set, scene, in: inn, sfx: sfx || [], ...(amb ? { amb: { name: amb[0], gain: amb[1] } } : {}) };
});
for (let i = 0; i < shots.length; i++) {
  shots[i].end = i < shots.length - 1 ? shots[i + 1].start : DUR;
  if (shots[i].end <= shots[i].start) throw new Error('bad order at ' + shots[i].id);
  shots[i].line = words.filter(w => w.start >= shots[i].start - 0.01 && w.start < shots[i].end - 0.01).map(w => w.word).join(' ');
}
const T = id => shots.find(s => s.id === id).start;
const out = { title: 'The Washing Machine That Uses No Water', duration: DUR,
  shots: shots.map(s => ({ id: s.id, start: s.start, end: s.end, line: s.line, scene: s.scene, set: s.set, bars: null, in: s.in, sfx: s.sfx, ...(s.amb ? { amb: s.amb } : {}), notes: '' })),
  music: [
    { start: 0, end: T('b01'), mood: 'mystery', intensity: 0.38 },
    { start: T('b01'), end: T('c01'), mood: 'wonder', intensity: 0.4 },
    { start: T('c01'), end: T('d01'), mood: 'playful', intensity: 0.4 },
    { start: T('d01'), end: T('e01'), mood: 'wonder', intensity: 0.45 },
    { start: T('e01'), end: T('f01'), mood: 'hopeful', intensity: 0.42 },
    { start: T('f01'), end: T('g01'), mood: 'calm', intensity: 0.4 },
    { start: T('g01'), end: T('h01'), mood: 'playful', intensity: 0.42 },
    { start: T('h01'), end: T('i01'), mood: 'tension', intensity: 0.4 },
    { start: T('i01'), end: T('j01'), mood: 'playful', intensity: 0.45 },
    { start: T('j01'), end: T('k01'), mood: 'hopeful', intensity: 0.45 },
    { start: T('k01'), end: DUR, mood: 'hopeful', intensity: 0.55 },
  ], sfx: [] };
fs.writeFileSync(path.join(dir, 'shots.json'), JSON.stringify(out, null, 1));
const d = out.shots.map(s => s.end - s.start).sort((a, b) => a - b);
console.log(`${out.shots.length} shots, median ${d[d.length >> 1].toFixed(2)} s, min ${d[0].toFixed(2)}, max ${d[d.length - 1].toFixed(2)}`);
for (const s of out.shots) console.log(s.id, s.start.toFixed(2), (s.end - s.start).toFixed(2), '|', s.line.slice(0, 90));

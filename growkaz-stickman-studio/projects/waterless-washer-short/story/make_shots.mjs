// story/make_shots.mjs — vertical Short "The Washer That Uses No Water". One shot per sentence, starting 0.12 s early.
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const dir = path.dirname(fileURLToPath(import.meta.url)), proj = path.dirname(dir);
const words = JSON.parse(fs.readFileSync(path.join(proj, 'timeline/words.json'), 'utf8')).words;
const SENT = JSON.parse(fs.readFileSync(path.join(proj, 'timeline/sentences.json'), 'utf8'));
const DUR = 47.079;
const C = { type: 'cut' }, FL = { type: 'flash', dur: 0.25 };
const x = (name, at = 0, gain = -14, o = {}) => ({ at, name, gain, ...o });
const S = [
  ['s01', 0, 'Hook: steel CO2 washer tumbling clothes, NO WATER?!', C, [x('impact', 0, -8)]],
  ['s02', 1, 'CO2 molecule + fizzing soda can', C, [x('pop', 0.4, -14), x('shimmer', 2.4, -16)]],
  ['s03', 2, 'Gauge climbs to 950 PSI; gas turns liquid', C, [x('riser', 0.2, -16, { dur: 3.5 }), x('hit', 4.0, -12)]],
  ['s04', 3, 'Tire 35 vs 950: ~27x', C, [x('pop', 0.3, -14), x('ding', 1.6, -14)]],
  ['s05', 4, 'Porthole: liquid washes clothes', C, [x('swish', 0.3, -16)]],
  ['s06', 5, 'Pressure drops, gas, dry shirt', C, [x('whoosh', 0.6, -16), x('ding', 3.0, -14)]],
  ['s07', 6, 'U.S. Navy tested', FL, [x('ding', 0.6, -14)]],
  ['s08', 8, 'Firefighter coat + resale jackets', C, [x('pop', 0.4, -14), x('pop', 3.0, -14)]],
  ['s09', 9, 'Sanyo Air Wash: ozone + air', FL, [x('wind', 0.2, -20, { dur: 3 })]],
  ['s10', 10, 'Xeros: beads instead of most water', C, [x('swish', 0.4, -16), x('pop', 2.6, -14)]],
  ['s11', 11, 'Big ? : why don\'t you have one', FL, [x('riser', 0, -16, { dur: 1.3 })]],
  ['s12', 12, 'Heavy + $$$ steel drum', C, [x('hit', 0.6, -12), x('pop', 1.6, -14)]],
  ['s13', 13, 'Regular washer, 14 GAL, practical pick', C, [x('pop', 1.2, -14), x('ding', 3.6, -14)]],
  ['s14', 14, 'FULL VIDEO ON MY CHANNEL', C, [x('ding', 0.4, -12)]],
];
const shots = S.map(([id, si, scene, inn, sfx]) => ({ id, start: si === 0 ? 0 : +(SENT[si].start - 0.12).toFixed(3), scene, in: inn, sfx }));
for (let i = 0; i < shots.length; i++) { shots[i].end = i < shots.length - 1 ? shots[i + 1].start : DUR; shots[i].line = words.filter(w => w.start >= shots[i].start - 0.01 && w.start < shots[i].end - 0.01).map(w => w.word).join(' '); }
const T = id => shots.find(s => s.id === id).start;
const out = { title: 'The Washer That Uses No Water', duration: DUR,
  shots: shots.map(s => ({ id: s.id, start: s.start, end: s.end, line: s.line, scene: s.scene, set: 'paper', bars: null, in: s.in, sfx: s.sfx, notes: '' })),
  music: [{ start: 0, end: T('s07'), mood: 'wonder', intensity: 0.5 }, { start: T('s07'), end: T('s11'), mood: 'playful', intensity: 0.5 }, { start: T('s11'), end: DUR, mood: 'hopeful', intensity: 0.55 }], sfx: [] };
fs.writeFileSync(path.join(dir, 'shots.json'), JSON.stringify(out, null, 1));
for (const s of out.shots) console.log(s.id, s.start.toFixed(2), (s.end - s.start).toFixed(2), '|', s.line.slice(0, 70));

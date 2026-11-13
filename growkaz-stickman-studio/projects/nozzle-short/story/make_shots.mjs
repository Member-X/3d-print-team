// story/make_shots.mjs - vertical Short "Is Your 3D Print Food Safe?". One shot per sentence, starting 0.12 s early.
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const dir = path.dirname(fileURLToPath(import.meta.url)), proj = path.dirname(dir);
const words = JSON.parse(fs.readFileSync(path.join(proj, 'timeline/words.json'), 'utf8')).words;
const sj = JSON.parse(fs.readFileSync(path.join(proj, 'timeline/sentences.json'), 'utf8')); const SENT = sj.sentences || sj;
const cfg = JSON.parse(fs.readFileSync(path.join(proj, 'config.json'), 'utf8')); const DUR = cfg.duration;
const C = { type: 'cut' }, FL = { type: 'flash', dur: 0.25 };
const x = (name, at = 0, gain = -14, o = {}) => ({ at, name, gain, ...o });
const S = [
  ['s01', 0, 'Big nozzle: WRONG NOZZLE?', C, [x('kick', 0.3, -14), x('pop', 0.4)]],
  ['s02', 1, 'Most ship with a 0.4', C, [x('swish', 0.1, -16), x('pop', 0.3)]],
  ['s03', 2, '0.4 vs 0.6 line: 2x filament', FL, [x('pop', 0.4), x('pop', 1.0), x('ding', 2.6, -16)]],
  ['s04', 3, 'Hook holds: often stronger', C, [x('hit', 0.6, -14)]],
  ['s05', 4, 'THE TRADEOFF coin', FL, [x('stinger', 0.2, -18)]],
  ['s06', 5, 'Slicer cards 120.54 g / 7h31m vs 177.41 g / 6h02m', C, [x('pop', 0.3), x('pop', 1.4), x('ding', 2.4, -16)]],
  ['s07', 6, '0.2 sharp mini, several times longer', FL, [x('shimmer', 2.2, -16), x('clock', 4.4, -20, { dur: 1.2 })]],
  ['s08', 7, 'Carbon fiber? Glow?', C, [x('blip', 0.2, -14)]],
  ['s09', 8, 'Hardened steel yes, 0.2 never', C, [x('ding', 0.4, -14), x('buzz', 1.0, -22, { dur: 0.4 })]],
  ['s10', 9, 'FULL VIDEO ON MY CHANNEL', C, [x('ding', 0.2, -12), x('shimmer', 0.6, -16)]],
];
const shots = S.map(([id, si, scene, inn, sfx]) => ({ id, start: si === 0 ? 0 : +(SENT[si].start - 0.12).toFixed(3), scene, in: inn, sfx }));
for (let i = 0; i < shots.length; i++) { shots[i].end = i < shots.length - 1 ? shots[i + 1].start : DUR; shots[i].line = words.filter(w => w.start >= shots[i].start - 0.01 && w.start < shots[i].end - 0.01).map(w => w.word).join(' '); }
const T = id => shots.find(s => s.id === id).start;
const out = { title: cfg.title, duration: DUR,
  shots: shots.map(s => ({ id: s.id, start: s.start, end: s.end, line: s.line, scene: s.scene, set: 'paper', bars: null, in: s.in, sfx: s.sfx, notes: '' })),
  music: [{ start: 0, end: T('s05'), mood: 'mystery', intensity: 0.5 }, { start: T('s05'), end: T('s07'), mood: 'playful', intensity: 0.5 }, { start: T('s07'), end: DUR, mood: 'hopeful', intensity: 0.55 }], sfx: [] };
fs.writeFileSync(path.join(dir, 'shots.json'), JSON.stringify(out, null, 1));
console.log(out.shots.length + ' shots'); for (const s of out.shots) console.log(s.id, s.start.toFixed(2), (s.end - s.start).toFixed(2), '|', s.line.slice(0, 70));

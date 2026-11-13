// story/make_shots.mjs - vertical Short "Is Your 3D Print Food Safe?". One shot per sentence, starting 0.12 s early.
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const dir = path.dirname(fileURLToPath(import.meta.url)), proj = path.dirname(dir);
const words = JSON.parse(fs.readFileSync(path.join(proj, 'timeline/words.json'), 'utf8')).words;
const sj = JSON.parse(fs.readFileSync(path.join(proj, 'timeline/sentences.json'), 'utf8')); const SENT = sj.sentences || sj;
const cfg = JSON.parse(fs.readFileSync(path.join(proj, 'config.json'), 'utf8')); const DUR = cfg.duration;
const C = { type: 'cut' }, FL = { type: 'flash', dur: 0.25 };
const x = (name, at = 0, gain = -14, o = {}) => ({ at, name, gain, ...o });
const S = [
  ['s01', 0, 'Cutter presses dough: SAFE TO EAT?', C, [x('kick', 0.5, -14), x('pop', 0.3)]],
  ['s02', 1, 'Filament is only part of it', C, [x('swish', 0.1, -16), x('pop', 0.6)]],
  ['s03', 2, 'FDA APPROVED crossed out: NOPE', C, [x('hit', 1.0, -12)]],
  ['s04', 3, 'Raw plastic check vs printed part ?', C, [x('pop', 0.3), x('blip', 2.6, -14)]],
  ['s05', 4, 'PLA thermometer 140F/60C; no dishwasher', FL, [x('riser', 0.2, -18, { dur: 2.4 }), x('hit', 4.2, -14)]],
  ['s06', 5, 'PETG: more heat', C, [x('pop', 0.3)]],
  ['s07', 6, 'PP tub in dishwasher; hard to print', C, [x('ding', 0.6, -14), x('buzz', 2.2, -22, { dur: 0.4 })]],
  ['s08', 7, 'Brass nozzle: a little lead', FL, [x('stinger', 1.6, -18)]],
  ['s09', 8, 'Brass out, stainless in', C, [x('swish', 0.3, -14), x('shimmer', 1.4, -16)]],
  ['s10', 9, 'PLA Pure spool, five checks, EU food rules', FL, [x('tick', 0.8, -14), x('tick', 1.0, -14), x('tick', 1.2, -14), x('tick', 1.4, -14), x('tick', 1.6, -14)]],
  ['s11', 10, 'Filament only, not your print', C, [x('pop', 2.6)]],
  ['s12', 11, 'Warm soapy water, ~90% fewer germs', FL, [x('blip', 0.4, -16), x('ding', 4.2, -14)]],
  ['s13', 12, 'Cutter stamps stars: short, dry contact', C, [x('kick', 0.5, -16), x('kick', 1.3, -16), x('kick', 2.1, -16)]],
  ['s14', 13, 'FULL VIDEO ON MY CHANNEL', C, [x('ding', 0.2, -12), x('shimmer', 0.6, -16)]],
];
const shots = S.map(([id, si, scene, inn, sfx]) => ({ id, start: si === 0 ? 0 : +(SENT[si].start - 0.12).toFixed(3), scene, in: inn, sfx }));
for (let i = 0; i < shots.length; i++) { shots[i].end = i < shots.length - 1 ? shots[i + 1].start : DUR; shots[i].line = words.filter(w => w.start >= shots[i].start - 0.01 && w.start < shots[i].end - 0.01).map(w => w.word).join(' '); }
const T = id => shots.find(s => s.id === id).start;
const out = { title: cfg.title, duration: DUR,
  shots: shots.map(s => ({ id: s.id, start: s.start, end: s.end, line: s.line, scene: s.scene, set: 'paper', bars: null, in: s.in, sfx: s.sfx, notes: '' })),
  music: [{ start: 0, end: T('s05'), mood: 'mystery', intensity: 0.5 }, { start: T('s05'), end: T('s12'), mood: 'playful', intensity: 0.5 }, { start: T('s12'), end: DUR, mood: 'hopeful', intensity: 0.55 }], sfx: [] };
fs.writeFileSync(path.join(dir, 'shots.json'), JSON.stringify(out, null, 1));
console.log(out.shots.length + ' shots'); for (const s of out.shots) console.log(s.id, s.start.toFixed(2), (s.end - s.start).toFixed(2), '|', s.line.slice(0, 70));

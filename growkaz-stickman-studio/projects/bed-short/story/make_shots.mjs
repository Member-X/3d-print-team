// story/make_shots.mjs - vertical Short "Is Your 3D Print Food Safe?". One shot per sentence, starting 0.12 s early.
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const dir = path.dirname(fileURLToPath(import.meta.url)), proj = path.dirname(dir);
const words = JSON.parse(fs.readFileSync(path.join(proj, 'timeline/words.json'), 'utf8')).words;
const sj = JSON.parse(fs.readFileSync(path.join(proj, 'timeline/sentences.json'), 'utf8')); const SENT = sj.sentences || sj;
const cfg = JSON.parse(fs.readFileSync(path.join(proj, 'config.json'), 'utf8')); const DUR = cfg.duration;
const C = { type: 'cut' }, FL = { type: 'flash', dur: 0.25 };
const x = (name, at = 0, gain = -14, o = {}) => ({ at, name, gain, ...o });
const S = [
  ['s01', 0, "WON'T STICK? warping part", C, [x('kick', 0.3, -14), x('pop', 0.4)]],
  ['s02', 1, 'It starts with the build plate', C, [x('swish', 0.1, -16), x('pop', 0.3)]],
  ['s03', 2, 'Smooth PEI: shiny, grips PLA', FL, [x('pop', 0.3), x('ding', 2.0, -16)]],
  ['s04', 3, 'PETG/TPU tear it; glue release layer', C, [x('hit', 2.0, -14), x('swish', 3.6, -16)]],
  ['s05', 4, 'Textured PEI: A1/P2S stock, easy release', FL, [x('pop', 0.3), x('pop', 4.6)]],
  ['s06', 5, 'Tiny part: add a brim', C, [x('pop', 0.6)]],
  ['s07', 6, 'The free fix', FL, [x('stinger', 0.2, -18)]],
  ['s08', 7, 'Sink + soap; hold the edges', C, [x('swish', 0.3, -16), x('ding', 3.2, -16)]],
  ['s09', 8, 'FULL VIDEO ON MY CHANNEL', C, [x('ding', 0.2, -12), x('shimmer', 0.6, -16)]],
];
const shots = S.map(([id, si, scene, inn, sfx]) => ({ id, start: si === 0 ? 0 : +(SENT[si].start - 0.12).toFixed(3), scene, in: inn, sfx }));
for (let i = 0; i < shots.length; i++) { shots[i].end = i < shots.length - 1 ? shots[i + 1].start : DUR; shots[i].line = words.filter(w => w.start >= shots[i].start - 0.01 && w.start < shots[i].end - 0.01).map(w => w.word).join(' '); }
const T = id => shots.find(s => s.id === id).start;
const out = { title: cfg.title, duration: DUR,
  shots: shots.map(s => ({ id: s.id, start: s.start, end: s.end, line: s.line, scene: s.scene, set: 'paper', bars: null, in: s.in, sfx: s.sfx, notes: '' })),
  music: [{ start: 0, end: T('s05'), mood: 'mystery', intensity: 0.5 }, { start: T('s05'), end: T('s07'), mood: 'playful', intensity: 0.5 }, { start: T('s07'), end: DUR, mood: 'hopeful', intensity: 0.55 }], sfx: [] };
fs.writeFileSync(path.join(dir, 'shots.json'), JSON.stringify(out, null, 1));
console.log(out.shots.length + ' shots'); for (const s of out.shots) console.log(s.id, s.start.toFixed(2), (s.end - s.start).toFixed(2), '|', s.line.slice(0, 70));

// story/make_shots.mjs - vertical Short "Supports Short". One shot per sentence, starting 0.12 s early.
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const dir = path.dirname(fileURLToPath(import.meta.url)), proj = path.dirname(dir);
const words = JSON.parse(fs.readFileSync(path.join(proj, 'timeline/words.json'), 'utf8')).words;
const sj = JSON.parse(fs.readFileSync(path.join(proj, 'timeline/sentences.json'), 'utf8')); const SENT = sj.sentences || sj;
const cfg = JSON.parse(fs.readFileSync(path.join(proj, 'config.json'), 'utf8')); const DUR = cfg.duration;
const C = { type: 'cut' }, FL = { type: 'flash', dur: 0.25 };
const x = (name, at = 0, gain = -14, o = {}) => ({ at, name, gain, ...o });
const S = [
  ['s01', 0, 'Scarred underside, check the gap', C, [x('hit', 0.6, -14), x('pop', 2.4, -14)]],
  ['s02', 2, 'Top gap explained', FL, [x('swish', 0.4, -16)]],
  ['s03', 3, 'Too small: welded', C, [x('buzz', 0.6, -22, { dur: 0.4 })]],
  ['s04', 4, 'Too big: sags', C, [x('buzz', 0.6, -22, { dur: 0.4 })]],
  ['s05', 5, 'Half to one layer', FL, [x('ding', 0.6, -16)]],
  ['s06', 6, 'Tree for shapes, normal for flats', C, [x('pop', 0.4), x('pop', 2.4)]],
  ['s07', 7, 'Two-filament interface', FL, [x('swish', 2.0, -16)]],
  ['s08', 8, 'FULL VIDEO ON MY CHANNEL', C, [x('ding', 0.2, -12), x('shimmer', 0.6, -16)]],
];
const shots = S.map(([id, si, scene, inn, sfx]) => ({ id, start: si === 0 ? 0 : +(SENT[si].start - 0.12).toFixed(3), scene, in: inn, sfx }));
for (let i = 0; i < shots.length; i++) { shots[i].end = i < shots.length - 1 ? shots[i + 1].start : DUR; shots[i].line = words.filter(w => w.start >= shots[i].start - 0.01 && w.start < shots[i].end - 0.01).map(w => w.word).join(' '); }
const T = id => shots.find(s => s.id === id).start;
const out = { title: cfg.title, duration: DUR,
  shots: shots.map(s => ({ id: s.id, start: s.start, end: s.end, line: s.line, scene: s.scene, set: 'paper', bars: null, in: s.in, sfx: s.sfx, notes: '' })),
  music: [{ start: 0, end: T('s06'), mood: 'mystery', intensity: 0.5 }, { start: T('s06'), end: T('s07'), mood: 'playful', intensity: 0.5 }, { start: T('s07'), end: DUR, mood: 'hopeful', intensity: 0.55 }], sfx: [] };
fs.writeFileSync(path.join(dir, 'shots.json'), JSON.stringify(out, null, 1));
console.log(out.shots.length + ' shots'); for (const s of out.shots) console.log(s.id, s.start.toFixed(2), (s.end - s.start).toFixed(2), '|', s.line.slice(0, 70));

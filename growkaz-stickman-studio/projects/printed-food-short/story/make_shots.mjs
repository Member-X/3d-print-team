// story/make_shots.mjs - vertical Short "Can You 3D Print Food?". One shot per sentence (last shot covers the final two), starting 0.12 s early.
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const dir = path.dirname(fileURLToPath(import.meta.url)), proj = path.dirname(dir);
const words = JSON.parse(fs.readFileSync(path.join(proj, 'timeline/words.json'), 'utf8')).words;
const sj = JSON.parse(fs.readFileSync(path.join(proj, 'timeline/sentences.json'), 'utf8')); const SENT = sj.sentences || sj;
const cfg = JSON.parse(fs.readFileSync(path.join(proj, 'config.json'), 'utf8')); const DUR = cfg.duration;
const C = { type: 'cut' }, FL = { type: 'flash', dur: 0.25 };
const x = (name, at = 0, gain = -14, o = {}) => ({ at, name, gain, ...o });
const S = [
  ['s01', 0, 'printed salmon fillet reveal', C, [x('kick', 0.2, -14), x('shimmer', 0.8, -18)]],
  ['s02', 1, 'Vienna supermarket 2023', C, [x('pop', 0.4)]],
  ['s03', 2, 'fat woven into protein strands', FL, [x('swish', 0.3, -16)]],
  ['s04', 3, 'like the printer on your desk', C, [x('pop', 0.4)]],
  ['s05', 4, 'syringe squeezes paste, layer by layer', C, [x('pop', 1.0)]],
  ['s06', 5, 'chocolate + mashed potato', C, [x('ding', 0.6, -16)]],
  ['s07', 6, 'printed steak', FL, [x('hit', 0.2, -14)]],
  ['s08', 7, 'muscle + fat pastes = marbling', C, [x('pop', 1.2), x('pop', 3.0)]],
  ['s09', 8, 'served in restaurants', C, [x('ding', 0.8, -16)]],
  ['s10', 9, 'one warning', FL, [x('buzz', 0.2, -22, { dur: 0.4 })]],
  ['s11', 10, 'not through your filament hot end', C, [x('pop', 0.6)]],
  ['s12', 11, 'hot end not washable, brass has lead', C, [x('pop', 0.6), x('pop', 3.2)]],
  ['s13', 12, 'why not in your kitchen?', FL, [x('swish', 0.2, -14)]],
  ['s14', 13, 'full video: the answer + NASA pizza', C, [x('pop', 0.4), x('pop', 2.4)]],
  ['s15', 14, 'on my channel, like share subscribe', C, [x('ding', 0.2, -12), x('shimmer', 0.6, -16)]],
];
const shots = S.map(([id, si, scene, inn, sfx]) => ({ id, start: si === 0 ? 0 : +(SENT[si].start - 0.12).toFixed(3), scene, in: inn, sfx }));
for (let i = 0; i < shots.length; i++) { shots[i].end = i < shots.length - 1 ? shots[i + 1].start : DUR; shots[i].line = words.filter(w => w.start >= shots[i].start - 0.01 && w.start < shots[i].end - 0.01).map(w => w.word).join(' '); }
const T = id => shots.find(s => s.id === id).start;
const out = { title: cfg.title, duration: DUR,
  shots: shots.map(s => ({ id: s.id, start: s.start, end: s.end, line: s.line, scene: s.scene, set: 'paper', bars: null, in: s.in, sfx: s.sfx, notes: '' })),
  music: [{ start: 0, end: T('s07'), mood: 'wonder', intensity: 0.5 }, { start: T('s07'), end: T('s10'), mood: 'playful', intensity: 0.5 }, { start: T('s10'), end: T('s13'), mood: 'tension', intensity: 0.45 }, { start: T('s13'), end: DUR, mood: 'hopeful', intensity: 0.55 }], sfx: [] };
fs.writeFileSync(path.join(dir, 'shots.json'), JSON.stringify(out, null, 1));
console.log(out.shots.length + ' shots'); for (const s of out.shots) console.log(s.id, s.start.toFixed(2), (s.end - s.start).toFixed(2), '|', s.line.slice(0, 70));

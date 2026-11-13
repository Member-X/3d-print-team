// story/make_shots.mjs - sound plan for the Remotion-built adaptive layer height Short (beats from FilamentShort.tsx).
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const dir = path.dirname(fileURLToPath(import.meta.url)), proj = path.dirname(dir);
const words = JSON.parse(fs.readFileSync(path.join(proj, 'timeline/words.json'), 'utf8')).words;
const sj = JSON.parse(fs.readFileSync(path.join(proj, 'timeline/sentences.json'), 'utf8')); const SENT = sj.sentences || sj;
const cfg = JSON.parse(fs.readFileSync(path.join(proj, 'config.json'), 'utf8')); const DUR = cfg.duration;
const beats = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17];
const x = (name, at = 0, gain = -14, o = {}) => ({ at, name, gain, ...o });
const SPECIAL = { 0: [x('kick', 0.2, -14)], 17: [x('ding', 0.2, -12), x('shimmer', 0.6, -16)] };
const T = (si) => (si === 0 ? 0 : +(SENT[si].start - 0.1).toFixed(3));
const shots = beats.map((si, k) => ({ id: 's' + String(k + 1).padStart(2, '0'), start: T(si), sfx: SPECIAL[si] || [x('pop', 0.3, -16)] }));
for (let i = 0; i < shots.length; i++) { shots[i].end = i < shots.length - 1 ? shots[i + 1].start : DUR; shots[i].line = words.filter((w) => w.start >= shots[i].start - 0.01 && w.start < shots[i].end - 0.01).map((w) => w.word).join(' '); }
const out = { title: cfg.title, duration: DUR, shots: shots.map((s) => ({ id: s.id, start: s.start, end: s.end, line: s.line, scene: '', set: 'paper', bars: null, in: { type: 'cut' }, sfx: s.sfx, notes: '' })),
  music: [{ start: 0, end: T(9), mood: 'playful', intensity: 0.45 }, { start: T(9), end: DUR, mood: 'hopeful', intensity: 0.5 }], sfx: [] };
fs.writeFileSync(path.join(dir, 'shots.json'), JSON.stringify(out, null, 1));
console.log(`${out.shots.length} beats`);

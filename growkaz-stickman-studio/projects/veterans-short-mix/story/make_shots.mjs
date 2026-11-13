// story/make_shots.mjs - sound plan for the Remotion-built adaptive layer height Short (beats from VeteransShort.tsx).
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const dir = path.dirname(fileURLToPath(import.meta.url)), proj = path.dirname(dir);
const words = JSON.parse(fs.readFileSync(path.join(proj, 'timeline/words.json'), 'utf8')).words;
const sj = JSON.parse(fs.readFileSync(path.join(proj, 'timeline/sentences.json'), 'utf8')); const SENT = sj.sentences || sj;
const cfg = JSON.parse(fs.readFileSync(path.join(proj, 'config.json'), 'utf8')); const DUR = cfg.duration;
const src = fs.readFileSync('H:/ClaudeStuff/3d-print-team/animation-studio/src/veterans/VeteransShort.tsx', 'utf8');
const beats = [...src.matchAll(/^\s*\[(\d+), \(/gm)].map((m) => +m[1]);
const x = (name, at = 0, gain = -14, o = {}) => ({ at, name, gain, ...o });
const SPECIAL = { 0: [x('kick', 0.2, -14)], 2: [x('swish', 0, -12)], 4: [x('swish', 0, -12)], 6: [x('swish', 0, -12)], 14: [x('swish', 0, -12)], 15: [x('ding', 0.2, -12), x('shimmer', 0.6, -16)] };
const T = (si) => (si === 0 ? 0 : +(SENT[si].start - 0.1).toFixed(3));
const shots = beats.map((si, k) => ({ id: 's' + String(k + 1).padStart(2, '0'), start: T(si), sfx: SPECIAL[si] || [x('pop', 0.3, -16)] }));
for (let i = 0; i < shots.length; i++) { shots[i].end = i < shots.length - 1 ? shots[i + 1].start : DUR; shots[i].line = words.filter((w) => w.start >= shots[i].start - 0.01 && w.start < shots[i].end - 0.01).map((w) => w.word).join(' '); }
const out = { title: cfg.title, duration: DUR, shots: shots.map((s) => ({ id: s.id, start: s.start, end: s.end, line: s.line, scene: '', set: 'paper', bars: null, in: { type: 'cut' }, sfx: s.sfx, notes: '' })),
  music: [{ start: 0, end: T(8), mood: 'calm', intensity: 0.45 }, { start: T(8), end: T(14), mood: 'hopeful', intensity: 0.45 }, { start: T(14), end: DUR, mood: 'hopeful', intensity: 0.55 }], sfx: [] };
fs.writeFileSync(path.join(dir, 'shots.json'), JSON.stringify(out, null, 1));
console.log(`${out.shots.length} beats`);

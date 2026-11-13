// story/make_shots.mjs - sound plan for the Remotion-built "Veterans Day vs Memorial Day".
// Beat starts are read from animation-studio/src/veterans/Veterans.tsx (first number of each beat), so cuts and SFX stay in sync.
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const dir = path.dirname(fileURLToPath(import.meta.url)), proj = path.dirname(dir);
const words = JSON.parse(fs.readFileSync(path.join(proj, 'timeline/words.json'), 'utf8')).words;
const sj = JSON.parse(fs.readFileSync(path.join(proj, 'timeline/sentences.json'), 'utf8')); const SENT = sj.sentences || sj;
const cfg = JSON.parse(fs.readFileSync(path.join(proj, 'config.json'), 'utf8')); const DUR = cfg.duration;
const src = fs.readFileSync('H:/ClaudeStuff/3d-print-team/animation-studio/src/veterans/Veterans.tsx', 'utf8');
const beats = [...src.matchAll(/^\s*\[(\d+), \(/gm)].map((m) => +m[1]);
const CHAP = new Set([11, 25, 39, 55, 67, 75, 89, 97, 104, 116]);
const x = (name, at = 0, gain = -14, o = {}) => ({ at, name, gain, ...o });
const shots = beats.map((si, k) => ({ id: 'b' + String(k + 1).padStart(2, '0'), start: si === 0 ? 0 : +(SENT[si].start - 0.1).toFixed(3), sfx: CHAP.has(si) ? [x('swish', 0, -10), x('pop', 0.35, -12)] : [x('pop', 0.3, -16)] }));
for (let i = 0; i < shots.length; i++) { shots[i].end = i < shots.length - 1 ? shots[i + 1].start : DUR; shots[i].line = words.filter((w) => w.start >= shots[i].start - 0.01 && w.start < shots[i].end - 0.01).map((w) => w.word).join(' '); }
const T = (si) => (si === 0 ? 0 : +(SENT[si].start - 0.1).toFixed(3));
const M = [[0, 'calm', 0.34], [11, 'hopeful', 0.36], [25, 'tension', 0.32], [39, 'calm', 0.34], [55, 'calm', 0.32], [67, 'hopeful', 0.36], [75, 'wonder', 0.36], [89, 'calm', 0.34], [97, 'hopeful', 0.36], [104, 'calm', 0.34], [116, 'hopeful', 0.42]];
const out = { title: cfg.title, duration: DUR, shots: shots.map((s) => ({ id: s.id, start: s.start, end: s.end, line: s.line, scene: '', set: 'paper', bars: null, in: { type: 'cut' }, sfx: s.sfx, notes: '' })),
  music: M.map(([si, mood, intensity], i) => ({ start: T(si), end: i < M.length - 1 ? T(M[i + 1][0]) : DUR, mood, intensity })), sfx: [] };
fs.writeFileSync(path.join(dir, 'shots.json'), JSON.stringify(out, null, 1));
console.log(`${out.shots.length} beats, ${out.music.length} music sections`);

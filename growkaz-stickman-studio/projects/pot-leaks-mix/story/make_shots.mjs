// story/make_shots.mjs - sound plan for the plant pot Shorts (beats from PotShorts.tsx).
// The same file works for both projects: BLOCK picks which beat list to read from the project folder name.
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const dir = path.dirname(fileURLToPath(import.meta.url)), proj = path.dirname(dir);
const BLOCK = proj.includes('pot-saucer') ? 'SA' : proj.includes('pot-check') ? 'CK' : 'LK';
const words = JSON.parse(fs.readFileSync(path.join(proj, 'timeline/words.json'), 'utf8')).words;
const sj = JSON.parse(fs.readFileSync(path.join(proj, 'timeline/sentences.json'), 'utf8')); const SENT = sj.sentences || sj;
const cfg = JSON.parse(fs.readFileSync(path.join(proj, 'config.json'), 'utf8')); const DUR = cfg.duration;
const src = fs.readFileSync('H:/ClaudeStuff/3d-print-team/animation-studio/src/pot/PotShorts.tsx', 'utf8').split(`const ${BLOCK}: BeatDef[] = [`)[1].split('\n];')[0];
const beats = [...src.matchAll(/^\s*\[(\d+), \(/gm)].map((m) => +m[1]);
const x = (name, at = 0, gain = -14) => ({ at, name, gain });
const T = (si) => (si === 0 ? 0 : +(SENT[si].start - 0.1).toFixed(3));
const last = beats.at(-1);
const shots = beats.map((si, k) => ({ id: 's' + String(k + 1).padStart(2, '0'), start: T(si), sfx: si === 0 ? [x('kick', 0.2)] : si === last ? [x('ding', 0.2, -12)] : [x('pop', 0.3, -16)] }));
for (let i = 0; i < shots.length; i++) { shots[i].end = i < shots.length - 1 ? shots[i + 1].start : DUR; shots[i].line = words.filter((w) => w.start >= shots[i].start - 0.01 && w.start < shots[i].end - 0.01).map((w) => w.word).join(' '); }
const mid = beats[Math.floor(beats.length / 2)];
const out = { title: cfg.title, duration: DUR, shots: shots.map((s) => ({ id: s.id, start: s.start, end: s.end, line: s.line, scene: '', set: 'paper', bars: null, in: { type: 'cut' }, sfx: s.sfx, notes: '' })),
  music: [{ start: 0, end: T(mid), mood: 'playful', intensity: 0.42 }, { start: T(mid), end: DUR, mood: 'hopeful', intensity: 0.5 }], sfx: [] };
fs.writeFileSync(path.join(dir, 'shots.json'), JSON.stringify(out, null, 1));
console.log(`${BLOCK}: ${out.shots.length} beats`);

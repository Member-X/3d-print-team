// story/make_shots.mjs - sound plan for the Remotion First Week Long (animation-studio/src/xmasguide/XmasGuide.tsx):
// a soft swish on each beat change, swish + pop on chapter cards, kick at the start. No music (as recent Longs).
// Beat starts = sentence start - 0.1 s for each beat key in FirstWeek.tsx (same rule as the composition).
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const dir = path.dirname(fileURLToPath(import.meta.url)), proj = path.dirname(dir);
const words = JSON.parse(fs.readFileSync(path.join(proj, 'timeline/words.json'), 'utf8')).words;
const cfg = JSON.parse(fs.readFileSync(path.join(proj, 'config.json'), 'utf8')); const DUR = cfg.duration;
const src = fs.readFileSync('H:/ClaudeStuff/3d-print-team/animation-studio/src/xmasguide/XmasGuide.tsx', 'utf8');
const tl = fs.readFileSync('H:/ClaudeStuff/3d-print-team/animation-studio/src/xmasguide/timeline_long.ts', 'utf8');
const SENT = JSON.parse(tl.match(/SENT[^=]*=\s*(\[\[.*?\]\]);/s)[1]);
const keys = [...src.matchAll(/^\s*\[(\d+), \(/gm)].map((m) => +m[1]);
const chapters = new Set([...src.matchAll(/^\s*\[(\d+), \([^)]*\) => <Chapter /gm)].map((m) => +m[1]));
const x = (name, at = 0, gain = -14) => ({ at, name, gain });
const starts = keys.map((i) => (i === 0 ? 0 : SENT[i][0] - 0.1));
const shots = keys.map((i, k) => ({ id: 'b' + String(k + 1).padStart(3, '0'), start: starts[k], end: k < keys.length - 1 ? starts[k + 1] : DUR,
  sfx: k === 0 ? [x('kick', 0.15, -14)] : k === keys.length - 1 ? [x('swish', 0, -14), x('pop', 0.5, -13)] : chapters.has(i) ? [x('swish', 0, -13), x('pop', 0.4, -17)] : [x('swish', 0, -18)] }));
for (const s of shots) s.line = words.filter((w) => w.start >= s.start - 0.01 && w.start < s.end - 0.01).map((w) => w.word).join(' ');
const out = { title: cfg.title, duration: DUR, shots: shots.map((s) => ({ id: s.id, start: s.start, end: s.end, line: s.line, scene: '', set: 'paper', bars: null, in: { type: 'cut' }, sfx: s.sfx, notes: '' })), music: [], sfx: [] };
fs.writeFileSync(path.join(dir, 'shots.json'), JSON.stringify(out, null, 1));
console.log(`${out.shots.length} beats, ${chapters.size} chapter cards`);


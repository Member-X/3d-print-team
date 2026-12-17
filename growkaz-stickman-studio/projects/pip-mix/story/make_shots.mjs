// story/make_shots.mjs - sound plan for the Remotion-built print-in-place Long. Cuts = section starts + motion beat starts.
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const dir = path.dirname(fileURLToPath(import.meta.url)), proj = path.dirname(dir);
const words = JSON.parse(fs.readFileSync(path.join(proj, 'timeline/words.json'), 'utf8')).words;
const cfg = JSON.parse(fs.readFileSync(path.join(proj, 'config.json'), 'utf8')); const DUR = cfg.duration;
const A = 'H:/ClaudeStuff/3d-print-team/animation-studio/src/pip/';
const PT = JSON.parse(fs.readFileSync(A + 'timeline.ts', 'utf8').split('= ')[1].split(' as const')[0]);
const src = fs.readFileSync(A + 'PipLong.tsx', 'utf8').split('const B: BeatDef[] = [')[1];
const beatSent = [...src.matchAll(/^\s*\[(\d+), \(/gm)].map((m) => +m[1]);
const FOOT = new Set(['HOOK', 'DRAW THE FISH', 'FLEXI JOINTS', 'CLEARANCE AND SWING', 'MAKE LINKS', 'SEE THE JOINT', 'TWEAK IT', 'FOLDING KEYCHAIN', 'FOLD SETTINGS', 'THE HINGE SHAPE', 'A CLEARANCE TEST', 'CHECK BEFORE YOU PRINT', 'CHOOSING A HINGE', 'OUTRO']);
const starts = new Map();
for (const [n, a] of PT.sections) starts.set(+a.toFixed(3), FOOT.has(n) ? 'foot' : 'sec');
for (const si of beatSent) { const a = PT.sent[si][0] - 0.1; if (![...starts.keys()].some((s) => Math.abs(s - a) < 0.4)) starts.set(+a.toFixed(3), 'beat'); }
const cuts = [...starts.entries()].sort((a, b) => a[0] - b[0]);
const x = (name, at = 0, gain = -14) => ({ at, name, gain });
const shots = cuts.map(([s, kind], k) => ({ id: 'b' + String(k + 1).padStart(3, '0'), start: Math.max(0, s), end: k < cuts.length - 1 ? cuts[k + 1][0] : DUR, sfx: kind === 'sec' ? [x('swish', 0, -11), x('pop', 0.35, -13)] : kind === 'foot' ? [x('swish', 0, -14)] : [x('pop', 0.3, -17)] }));
shots[0].sfx = [x('kick', 0.2, -14)];
for (const s of shots) s.line = words.filter((w) => w.start >= s.start - 0.01 && w.start < s.end - 0.01).map((w) => w.word).join(' ');
const sec = (n) => PT.sections.find((q) => q[0] === n)[1];
const M = [[0, 'playful', 0.4], [sec('TRICK 1: THE GAP'), 'wonder', 0.34], [sec('RE-HOOK'), 'playful', 0.38], [sec('CHECK BEFORE YOU PRINT'), 'hopeful', 0.34], [sec('PAYOFF: WHY IT DOESN\'T WELD SHUT'), 'wonder', 0.36], [sec('OUTRO'), 'hopeful', 0.44]];
const out = { title: cfg.title, duration: DUR, shots: shots.map((s) => ({ id: s.id, start: s.start, end: s.end, line: s.line, scene: '', set: 'paper', bars: null, in: { type: 'cut' }, sfx: s.sfx, notes: '' })),
  music: M.map(([st, mood, intensity], i) => ({ start: st, end: i < M.length - 1 ? M[i + 1][0] : DUR, mood, intensity })), sfx: [] };
fs.writeFileSync(path.join(dir, 'shots.json'), JSON.stringify(out, null, 1));
console.log(`${out.shots.length} cuts, ${out.music.length} music sections`);

// story/make_shots.mjs - sound plan for the Remotion-built moon lamp Long. Cuts = footage paragraph starts + motion beat starts.
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const dir = path.dirname(fileURLToPath(import.meta.url)), proj = path.dirname(dir);
const words = JSON.parse(fs.readFileSync(path.join(proj, 'timeline/words.json'), 'utf8')).words;
const cfg = JSON.parse(fs.readFileSync(path.join(proj, 'config.json'), 'utf8')); const DUR = cfg.duration;
const A = 'H:/ClaudeStuff/3d-print-team/animation-studio/src/lamp/';
const LT = JSON.parse(fs.readFileSync(A + 'timeline.ts', 'utf8').split('export const LT = ')[1].split(' as const')[0]);
const tsx = fs.readFileSync(A + 'LampLong.tsx', 'utf8');
const I = (w) => LT.txt.findIndex((x) => x.startsWith(w));
const beatSent = [...tsx.split('const B: BeatDef[] = [')[1].matchAll(/^\s*\[I\('([^']+)'\), \(/gm)].map((m) => I(m[1]));
const FOOT = new Set([...tsx.split('const FOOT')[1].split('};')[0].matchAll(/'([^']+)': \{ src/g)].map((m) => m[1]));
const starts = new Map();
for (const [n, a] of LT.paras) if (FOOT.has(n)) starts.set(+a.toFixed(3), 'foot');
for (const si of beatSent) { const a = LT.sent[si][0] - 0.1; if (![...starts.keys()].some((s) => Math.abs(s - a) < 0.4)) starts.set(+Math.max(0, a).toFixed(3), 'beat'); }
const SEC = new Set(LT.paras.filter(([n]) => / 1$/.test(n)).map(([, a]) => +a.toFixed(3)));
const cuts = [...starts.entries()].sort((a, b) => a[0] - b[0]);
const x = (name, at = 0, gain = -14) => ({ at, name, gain });
const shots = cuts.map(([s, kind], k) => {
  const isSec = [...SEC].some((q) => Math.abs(q - s) < 0.4);
  return { id: 'b' + String(k + 1).padStart(3, '0'), start: s, end: k < cuts.length - 1 ? cuts[k + 1][0] : DUR,
    sfx: isSec ? [x('swish', 0, -11), x('pop', 0.35, -14)] : kind === 'foot' ? [x('swish', 0, -15)] : [x('pop', 0.3, -17)] };
});
shots[0].start = 0; shots[0].sfx = [x('kick', 0.2, -14)];
for (const s of shots) s.line = words.filter((w) => w.start >= s.start - 0.01 && w.start < s.end - 0.01).map((w) => w.word).join(' ');
const at = (n) => LT.paras.find((q) => q[0] === n)[1];
const M = [[0, 'wonder', 0.34], [at('PROMISE 1'), 'playful', 0.36], [at('LOFT THE BASE 1'), 'playful', 0.34],
  [at('HULL THE CABLE CHANNEL 1'), 'playful', 0.34], [at('MOONS WITHOUT SUPPORTS 1'), 'wonder', 0.32], [at('PUNCH 1'), 'playful', 0.36],
  [at('WHERE LOFT HIT ITS LIMITS 1'), 'wonder', 0.3], [at('PRINTING 1'), 'hopeful', 0.36], [at('ASSEMBLY AND REVEAL 3'), 'wonder', 0.4], [at('OUTRO 1'), 'hopeful', 0.44]];
const out = { title: cfg.title, duration: DUR, shots: shots.map((s) => ({ id: s.id, start: s.start, end: s.end, line: s.line, scene: '', set: 'paper', bars: null, in: { type: 'cut' }, sfx: s.sfx, notes: '' })),
  music: M.map(([st, mood, intensity], i) => ({ start: st, end: i < M.length - 1 ? M[i + 1][0] : DUR, mood, intensity })), sfx: [] };
fs.writeFileSync(path.join(dir, 'shots.json'), JSON.stringify(out, null, 1));
console.log(`${out.shots.length} cuts, ${out.music.length} music sections, foot paras ${FOOT.size}, beats ${beatSent.length} (missing ${beatSent.filter((i) => i < 0).length})`);

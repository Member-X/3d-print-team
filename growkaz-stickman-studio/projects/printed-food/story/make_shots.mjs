// story/make_shots.mjs - shot list for "Can You 3D Print Food?". One shot per sentence; SKIP sentences stay inside the previous shot.
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const dir = path.dirname(fileURLToPath(import.meta.url)), proj = path.dirname(dir);
const words = JSON.parse(fs.readFileSync(path.join(proj, 'timeline/words.json'), 'utf8')).words;
const sj = JSON.parse(fs.readFileSync(path.join(proj, 'timeline/sentences.json'), 'utf8')); const SENT = sj.sentences || sj;
const cfg = JSON.parse(fs.readFileSync(path.join(proj, 'config.json'), 'utf8')); const DUR = cfg.duration;
const C = { type: 'cut' }, D = (d = 0.3) => ({ type: 'dip', dur: d });
const x = (name, at = 0, gain = -14, o = {}) => ({ at, name, gain, ...o });
const CH = [x('swish', 0, -10), x('pop', 0.35, -12)], P = [x('pop', 0.3, -15)];
const SKIP = new Set([55, 118, 121]);
// chapters: a hook/setup, b syringes, c chocolate, d pasta, e pizza, f steak, g care, h laser, i kitchen, j verdict, k outro
const CHAP = [['a', 0], ['b', 8], ['c', 25], ['d', 38], ['e', 44], ['f', 57], ['g', 71], ['h', 83], ['i', 94], ['j', 110], ['k', 120]];
const NOCARD = new Set(['a', 'k']);
const SET = { a07: 'kitchen', i04: 'kitchen' };
const EXTRA = { a01: [x('shimmer', 0.6, -16)], b06: [x('ding', 0.8, -16)], b09: [x('buzz', 0.6, -22, { dur: 0.4 })], c07: [x('buzz', 0.5, -22, { dur: 0.4 })], e11: [x('whoosh', 0.2, -14)], f06: [x('ding', 0.6, -16)], h05: [x('shimmer', 0.3, -16)], i03: [x('tick', 0.2, -18)], i10: [x('buzz', 0.4, -22, { dur: 0.4 })], j05: [x('ding', 0.5, -16)], k03: [x('ding', 0.4, -12), x('shimmer', 1.0, -16)] };
const shots = [];
for (let c = 0; c < CHAP.length; c++) {
  const [p, from] = CHAP[c], to = c < CHAP.length - 1 ? CHAP[c + 1][1] - 1 : SENT.length - 1; let n = 1;
  for (let i = from; i <= to; i++) { if (SKIP.has(i)) continue; const id = p + String(n++).padStart(2, '0'); const set = SET[id] || 'paper'; const first = i === from && !NOCARD.has(p);
    shots.push({ id, start: i === 0 ? 0 : +(SENT[i].start - 0.12).toFixed(3), set, in: first ? D(0.3) : C, sfx: [...(first ? CH : P), ...(EXTRA[id] || [])], ...(set !== 'paper' ? { amb: { name: 'roomtone', gain: -28 } } : {}) }); }
}
for (let i = 0; i < shots.length; i++) { shots[i].end = i < shots.length - 1 ? shots[i + 1].start : DUR; shots[i].line = words.filter((w) => w.start >= shots[i].start - 0.01 && w.start < shots[i].end - 0.01).map((w) => w.word).join(' '); }
const T = (id) => shots.find((s) => s.id === id).start;
const M = [['a01', 'wonder', 0.4], ['b01', 'playful', 0.4], ['c01', 'playful', 0.42], ['d01', 'calm', 0.38], ['e01', 'wonder', 0.42], ['f01', 'mystery', 0.4], ['g01', 'calm', 0.36], ['h01', 'wonder', 0.42], ['i01', 'tension', 0.38], ['j01', 'hopeful', 0.42], ['k01', 'hopeful', 0.5]];
const out = { title: cfg.title, duration: DUR, shots: shots.map((s) => ({ id: s.id, start: s.start, end: s.end, line: s.line, scene: '', set: s.set, bars: null, in: s.in, sfx: s.sfx, ...(s.amb ? { amb: s.amb } : {}), notes: '' })),
  music: M.map(([id, mood, intensity], i) => ({ start: T(id), end: i < M.length - 1 ? T(M[i + 1][0]) : DUR, mood, intensity })), sfx: [] };
fs.writeFileSync(path.join(dir, 'shots.json'), JSON.stringify(out, null, 1));
const d = out.shots.map((s) => s.end - s.start).sort((a, b) => a - b);
console.log(`${out.shots.length} shots, median ${d[d.length >> 1].toFixed(2)} s, min ${d[0].toFixed(2)}, max ${d[d.length - 1].toFixed(2)}`);
console.log(out.shots.map((s) => s.id).join(' '));

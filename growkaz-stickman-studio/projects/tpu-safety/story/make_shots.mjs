// story/make_shots.mjs - shot list for "How to Print and Release Flexible TPU Without Ruining Your Plate". SKIP sentences stay inside the previous shot.
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const dir = path.dirname(fileURLToPath(import.meta.url)), proj = path.dirname(dir);
const words = JSON.parse(fs.readFileSync(path.join(proj, 'timeline/words.json'), 'utf8')).words;
const sj = JSON.parse(fs.readFileSync(path.join(proj, 'timeline/sentences.json'), 'utf8')); const SENT = sj.sentences || sj;
const cfg = JSON.parse(fs.readFileSync(path.join(proj, 'config.json'), 'utf8')); const DUR = cfg.duration;
const C = { type: 'cut' }, D = (d = 0.3) => ({ type: 'dip', dur: d });
const x = (name, at = 0, gain = -14, o = {}) => ({ at, name, gain, ...o });
const CH = [x('swish', 0, -10), x('pop', 0.35, -12)], P = [x('pop', 0.3, -15)];
const SKIP = new Set([10, 11, 12, 18, 34, 51, 54, 64, 73, 82, 89, 99, 109, 115]);
const CHAP = [['a', 0], ['b', 13], ['c', 21], ['d', 33], ['e', 45], ['f', 55], ['g', 65], ['h', 78], ['i', 87], ['j', 98], ['k', 108], ['m', 114], ['l', 121]];
const NOCARD = new Set(['a', 'k', 'l']);
const SET = { a03: 'workshop', a10: 'workshop', b07: 'workshop', c05: 'workshop', c08: 'workshop', e07: 'kitchen', f07: 'workshop', i05: 'workshop', j04: 'kitchen', j05: 'kitchen', l03: 'workshop' };
const EXTRA = { a04: [x('hit', 3.0, -14)], b07: [x('buzz', 2.4, -22, { dur: 0.5 })], c08: [x('buzz', 6.8, -22, { dur: 0.4 })], d07: [x('buzz', 0.6, -22, { dur: 0.4 })], d10: [x('glitch', 2.4, -24)], g02: [x('glitch', 1.2, -24)], g06: [x('buzz', 0.6, -22, { dur: 0.4 })], i04: [x('buzz', 0.6, -22, { dur: 0.4 })], i09: [x('hit', 1.0, -14)], k05: [x('ding', 0.4, -14)], l03: [x('ding', 0.4, -12), x('shimmer', 1.0, -16)] };
const shots = [];
for (let c = 0; c < CHAP.length; c++) {
  const [p, from] = CHAP[c], to = c < CHAP.length - 1 ? CHAP[c + 1][1] - 1 : SENT.length - 1; let n = 1;
  for (let i = from; i <= to; i++) { if (SKIP.has(i)) continue; const id = p + String(n++).padStart(2, '0'); const set = SET[id] || 'paper'; const first = i === from && !NOCARD.has(p);
    shots.push({ id, start: i === 0 ? 0 : +(SENT[i].start - 0.12).toFixed(3), set, in: first ? D(0.3) : C, sfx: [...(first ? CH : P), ...(EXTRA[id] || [])], ...(set !== 'paper' ? { amb: { name: 'roomtone', gain: -28 } } : {}) }); }
}
for (let i = 0; i < shots.length; i++) { shots[i].end = i < shots.length - 1 ? shots[i + 1].start : DUR; shots[i].line = words.filter((w) => w.start >= shots[i].start - 0.01 && w.start < shots[i].end - 0.01).map((w) => w.word).join(' '); }
const T = (id) => shots.find((s) => s.id === id).start;
const M = [['a01', 'mystery', 0.38], ['b01', 'playful', 0.4], ['c01', 'wonder', 0.4], ['d01', 'tension', 0.38], ['e01', 'hopeful', 0.42], ['f01', 'calm', 0.38], ['g01', 'playful', 0.42], ['h01', 'wonder', 0.4], ['i01', 'tension', 0.4], ['j01', 'mystery', 0.4], ['k01', 'hopeful', 0.45], ['m01', 'hopeful', 0.55]];
const out = { title: cfg.title, duration: DUR, shots: shots.map((s) => ({ id: s.id, start: s.start, end: s.end, line: s.line, scene: '', set: s.set, bars: null, in: s.in, sfx: s.sfx, ...(s.amb ? { amb: s.amb } : {}), notes: '' })),
  music: M.map(([id, mood, intensity], i) => ({ start: T(id), end: i < M.length - 1 ? T(M[i + 1][0]) : DUR, mood, intensity })), sfx: [] };
fs.writeFileSync(path.join(dir, 'shots.json'), JSON.stringify(out, null, 1));
const d = out.shots.map((s) => s.end - s.start).sort((a, b) => a - b);
console.log(`${out.shots.length} shots, median ${d[d.length >> 1].toFixed(2)} s, min ${d[0].toFixed(2)}, max ${d[d.length - 1].toFixed(2)}`);
for (const s of out.shots) if (s.end - s.start > 10 || s.end - s.start < 1.3) console.log('  check', s.id, (s.end - s.start).toFixed(2), '|', s.line.slice(0, 80));

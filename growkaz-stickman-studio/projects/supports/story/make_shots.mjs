// story/make_shots.mjs - shot list for "Walls vs Infill". SKIP sentences stay inside the previous shot.
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const dir = path.dirname(fileURLToPath(import.meta.url)), proj = path.dirname(dir);
const words = JSON.parse(fs.readFileSync(path.join(proj, 'timeline/words.json'), 'utf8')).words;
const sj = JSON.parse(fs.readFileSync(path.join(proj, 'timeline/sentences.json'), 'utf8')); const SENT = sj.sentences || sj;
const cfg = JSON.parse(fs.readFileSync(path.join(proj, 'config.json'), 'utf8')); const DUR = cfg.duration;
const C = { type: 'cut' }, D = (d = 0.3) => ({ type: 'dip', dur: d });
const x = (name, at = 0, gain = -14, o = {}) => ({ at, name, gain, ...o });
const CH = [x('swish', 0, -10), x('pop', 0.35, -12)], P = [x('pop', 0.3, -15)];
const SKIP = new Set([9, 18, 20, 31, 34, 35, 46, 53, 60, 64, 70, 93, 100, 104, 128, 135, 140, 147]);
const CHAP = [['a', 0], ['b', 10], ['c', 21], ['d', 33], ['e', 49], ['f', 67], ['g', 97], ['h', 116], ['i', 132], ['l', 141]];
const NOCARD = new Set(['a', 'l']);
const SET = { a07: 'workshop', g06: 'workshop', i02: 'workshop', l07: 'workshop' };
const EXTRA = { a01: [x('hit', 1.2, -14)], b05: [x('buzz', 1.0, -22, { dur: 0.4 })], e05: [x('buzz', 1.2, -22, { dur: 0.4 })], f10: [x('ding', 1.0, -16)], i04: [x('hit', 0.8, -16)], l08: [x('ding', 0.4, -12), x('shimmer', 1.0, -16)] };
const shots = [];
for (let c = 0; c < CHAP.length; c++) {
  const [p, from] = CHAP[c], to = c < CHAP.length - 1 ? CHAP[c + 1][1] - 1 : SENT.length - 1; let n = 1;
  for (let i = from; i <= to; i++) { if (SKIP.has(i)) continue; const id = p + String(n++).padStart(2, '0'); const set = SET[id] || 'paper'; const first = i === from && !NOCARD.has(p);
    shots.push({ id, start: i === 0 ? 0 : +(SENT[i].start - 0.12).toFixed(3), set, in: first ? D(0.3) : C, sfx: [...(first ? CH : P), ...(EXTRA[id] || [])], ...(set !== 'paper' ? { amb: { name: 'roomtone', gain: -28 } } : {}) }); }
}
for (let i = 0; i < shots.length; i++) { shots[i].end = i < shots.length - 1 ? shots[i + 1].start : DUR; shots[i].line = words.filter((w) => w.start >= shots[i].start - 0.01 && w.start < shots[i].end - 0.01).map((w) => w.word).join(' '); }
const T = (id) => shots.find((s) => s.id === id).start;
const M = [['a01', 'mystery', 0.38], ['b01', 'wonder', 0.4], ['c01', 'playful', 0.4], ['d01', 'calm', 0.38], ['e01', 'tension', 0.4], ['f01', 'wonder', 0.42], ['g01', 'hopeful', 0.42], ['h01', 'playful', 0.4], ['i01', 'calm', 0.4], ['l01', 'hopeful', 0.5]];
const out = { title: cfg.title, duration: DUR, shots: shots.map((s) => ({ id: s.id, start: s.start, end: s.end, line: s.line, scene: '', set: s.set, bars: null, in: s.in, sfx: s.sfx, ...(s.amb ? { amb: s.amb } : {}), notes: '' })),
  music: M.map(([id, mood, intensity], i) => ({ start: T(id), end: i < M.length - 1 ? T(M[i + 1][0]) : DUR, mood, intensity })), sfx: [] };
fs.writeFileSync(path.join(dir, 'shots.json'), JSON.stringify(out, null, 1));
const d = out.shots.map((s) => s.end - s.start).sort((a, b) => a - b);
console.log(`${out.shots.length} shots, median ${d[d.length >> 1].toFixed(2)} s, min ${d[0].toFixed(2)}, max ${d[d.length - 1].toFixed(2)}`);
for (const s of out.shots) if (s.end - s.start > 10 || s.end - s.start < 1.3) console.log('  check', s.id, (s.end - s.start).toFixed(2), '|', s.line.slice(0, 80));

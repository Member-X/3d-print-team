// story/make_shots.mjs - shot list for "Smooth vs Textured PEI: Which Build Plate Should You Use?". One shot per sentence (a few merged).
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const dir = path.dirname(fileURLToPath(import.meta.url)), proj = path.dirname(dir);
const words = JSON.parse(fs.readFileSync(path.join(proj, 'timeline/words.json'), 'utf8')).words;
const sj = JSON.parse(fs.readFileSync(path.join(proj, 'timeline/sentences.json'), 'utf8')); const SENT = sj.sentences || sj;
const cfg = JSON.parse(fs.readFileSync(path.join(proj, 'config.json'), 'utf8')); const DUR = cfg.duration;
const C = { type: 'cut' }, D = (d = 0.3) => ({ type: 'dip', dur: d });
const x = (name, at = 0, gain = -14, o = {}) => ({ at, name, gain, ...o });
const CH = [x('swish', 0, -10), x('pop', 0.35, -12)], P = [x('pop', 0.3, -15)];
const MERGED = new Set([18, 23, 91]);              // spoken inside the previous shot
const CHAP = [['a', 0], ['b', 12], ['c', 28], ['d', 39], ['e', 50], ['f', 60], ['g', 69], ['h', 82], ['i', 94], ['k', 104], ['l', 111]];
const SET = { a01: 'workshop', a04: 'workshop', a06: 'workshop', a09: 'kitchen', a10: 'workshop', b07: 'workshop', b10: 'workshop', b13: 'workshop', d02: 'workshop', e02: 'workshop', f06: 'kitchen', h03: 'workshop', h06: 'kitchen', i09: 'workshop', k07: 'kitchen', l01: 'workshop', l03: 'workshop' };
const EXTRA = { a02: [x('whoosh', 3.4, -16)], a04: [x('hit', 4.0, -14)], b06: [x('riser', 1.6, -20, { dur: 2.2 })], c06: [x('swish', 1.2, -14), x('pop', 2.3)], e02: [x('hit', 4.6, -12)], e06: [x('swish', 0.3, -16)], g11: [x('buzz', 1.4, -22, { dur: 0.4 })], h09: [x('buzz', 0.4, -22, { dur: 0.4 })], i10: [x('ding', 0.4, -14)], l03: [x('ding', 0.4, -12), x('shimmer', 1.0, -16)] };
const shots = [];
for (let c = 0; c < CHAP.length; c++) {
  const [p, from] = CHAP[c], to = c < CHAP.length - 1 ? CHAP[c + 1][1] - 1 : SENT.length - 1; let n = 1;
  for (let i = from; i <= to; i++) { if (MERGED.has(i)) continue; const id = p + String(n++).padStart(2, '0'); const set = SET[id] || 'paper';
    shots.push({ id, start: i === 0 ? 0 : +(SENT[i].start - 0.12).toFixed(3), set, in: i === from && p !== 'a' && p !== 'l' ? D(0.3) : C, sfx: [...(i === from && p !== 'a' && p !== 'l' ? CH : P), ...(EXTRA[id] || [])], ...(set !== 'paper' ? { amb: { name: 'roomtone', gain: -28 } } : {}) }); }
}
for (let i = 0; i < shots.length; i++) { shots[i].end = i < shots.length - 1 ? shots[i + 1].start : DUR; shots[i].line = words.filter((w) => w.start >= shots[i].start - 0.01 && w.start < shots[i].end - 0.01).map((w) => w.word).join(' '); }
const T = (id) => shots.find((s) => s.id === id).start;
const M = [['a01', 'mystery', 0.38], ['b01', 'playful', 0.4], ['c01', 'wonder', 0.4], ['d01', 'hopeful', 0.42], ['e01', 'tension', 0.38], ['f01', 'playful', 0.42], ['g01', 'calm', 0.38], ['h01', 'mystery', 0.4], ['i01', 'hopeful', 0.45], ['k01', 'hopeful', 0.55]];
const out = { title: cfg.title, duration: DUR, shots: shots.map((s) => ({ id: s.id, start: s.start, end: s.end, line: s.line, scene: '', set: s.set, bars: null, in: s.in, sfx: s.sfx, ...(s.amb ? { amb: s.amb } : {}), notes: '' })),
  music: M.map(([id, mood, intensity], i) => ({ start: T(id), end: i < M.length - 1 ? T(M[i + 1][0]) : DUR, mood, intensity })), sfx: [] };
fs.writeFileSync(path.join(dir, 'shots.json'), JSON.stringify(out, null, 1));
const d = out.shots.map((s) => s.end - s.start).sort((a, b) => a - b);
console.log(`${out.shots.length} shots, median ${d[d.length >> 1].toFixed(2)} s, min ${d[0].toFixed(2)}, max ${d[d.length - 1].toFixed(2)}`);
for (const s of out.shots) if (s.end - s.start > 8 || s.end - s.start < 1.2) console.log('  check', s.id, (s.end - s.start).toFixed(2), '|', s.line.slice(0, 80));

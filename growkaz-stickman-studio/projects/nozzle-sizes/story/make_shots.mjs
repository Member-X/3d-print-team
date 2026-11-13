// story/make_shots.mjs - shot list for "0.2 vs 0.4 vs 0.6 vs 0.8: Which Nozzle Should You Use?".
// Shots start 0.12 s before a sentence (number) or a cue word ([word, approx s]). e01 is the Manim chalkboard slot.
// Run: node projects/nozzle-sizes/story/make_shots.mjs
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const dir = path.dirname(fileURLToPath(import.meta.url)), proj = path.dirname(dir);
const words = JSON.parse(fs.readFileSync(path.join(proj, 'timeline/words.json'), 'utf8')).words;
const sj = JSON.parse(fs.readFileSync(path.join(proj, 'timeline/sentences.json'), 'utf8')); const SENT = sj.sentences || sj;
const cfg = JSON.parse(fs.readFileSync(path.join(proj, 'config.json'), 'utf8')); const DUR = cfg.duration;
const norm = (s) => s.toLowerCase().replace(/[^\w']/g, '');
const at = (w, approx) => { const m = norm(w); const c = words.filter((k) => Math.abs(k.start - approx) < 5 && norm(k.word).startsWith(m)).sort((a, b) => Math.abs(a.start - approx) - Math.abs(b.start - approx)); if (!c.length) throw new Error('cue not found: ' + w); return c[0].start; };
const C = { type: 'cut' }, FL = { type: 'flash', dur: 0.3 }, D = (d = 0.4) => ({ type: 'dip', dur: d });
const x = (name, at = 0, gain = -14, o = {}) => ({ at, name, gain, ...o });
const CH = [x('swish', 0, -10), x('pop', 0.35, -12)], P = [x('pop', 0.3, -15)], RT = ['roomtone', -28];
const shot = (id, cue, set = 'paper', inn = C, sfx = P, amb) => [id, cue, set, inn, sfx, amb];
const seq = (p, from, to, set = 'paper', first = CH) => { const out = []; for (let i = from; i <= to; i++) out.push(shot(p + String(i - from + 1).padStart(2, '0'), i, set, i === from ? D(0.3) : C, i === from ? first : P)); return out; };

const S = [
  ...seq('a', 0, 13, 'paper', [x('hum', 0, -24, { dur: 2.2 }), x('pop', 1.0)]),
  ...seq('b', 14, 26), shot('c01', 27, 'paper', D(0.3), CH), shot('c02', ['cut', 107.8], 'paper', C, [x('swish', 0.6, -14)]),
  ...seq('c', 28, 33).map((s, i) => { s[0] = 'c' + String(i + 3).padStart(2, '0'); s[3] = C; s[4] = P; return s; }),
  ...seq('c', 35, 39).map((s, i) => { s[0] = 'c' + String(i + 9).padStart(2, '0'); s[3] = C; s[4] = P; return s; }),
  ...seq('d', 40, 53), shot('e01', 54, 'paper', D(0.4), []),
  ...seq('f', 71, 83), shot('g01', 84, 'paper', D(0.3), CH), shot('g02', ['miniature', 346], 'paper', C, P),
  ...seq('g', 85, 94).map((s, i) => { s[0] = 'g' + String(i + 3).padStart(2, '0'); s[3] = C; s[4] = P; return s; }),
  shot('h01', 95, 'paper', D(0.3), CH), ...seq('h', 96, 109).map((s, i) => { s[0] = 'h' + String(i + 3).padStart(2, '0'); s[3] = C; s[4] = P; return s; }),
  ...seq('i', 110, 120), ...seq('j', 121, 128), ...seq('k', 129, 134), ...seq('l', 135, 137, 'paper', P),
];
// fix sets / extras for specific shots
const SET = { a01: 'workshop', a06: 'workshop', a12: 'workshop', d02: 'workshop', f09: 'workshop', h11: 'workshop', h15: 'kitchen', i03: 'workshop', k06: 'workshop', l03: 'workshop' };
const EXTRA = { c08: [x('riser', 1.2, -18, { dur: 1.8 })], c09: [x('buzz', 3.4, -22, { dur: 0.4 })], c10: [x('clock', 0.5, -20, { dur: 2 })], d08: [x('hit', 1.2, -14)], f09: [x('buzz', 1.0, -22, { dur: 0.6 })], g05: [x('clock', 0.2, -18, { dur: 1.2 })], g09: [x('blip', 1.8, -14)], h05: [x('glitch', 1.0, -24)], i07: [x('blip', 0.3, -12)], j08: [x('ding', 0.4, -14)], l03: [x('ding', 0.4, -12), x('shimmer', 1.0, -16)] };
const AMB = new Set(['workshop', 'kitchen']);

const shots = S.map(([id, cue, set, inn, sfx]) => {
  const st = typeof cue === 'number' ? (cue === 0 ? 0 : SENT[cue].start - 0.12) : at(cue[0], cue[1]) - 0.12;
  const s2 = SET[id] || set;
  return { id, start: +Math.max(0, st).toFixed(3), set: s2, in: inn, sfx: [...(sfx || []), ...(EXTRA[id] || [])], ...(AMB.has(s2) ? { amb: { name: RT[0], gain: RT[1] } } : {}) };
});
for (let i = 0; i < shots.length; i++) {
  shots[i].end = i < shots.length - 1 ? shots[i + 1].start : DUR;
  if (shots[i].end <= shots[i].start) throw new Error('bad order at ' + shots[i].id);
  shots[i].line = words.filter((w) => w.start >= shots[i].start - 0.01 && w.start < shots[i].end - 0.01).map((w) => w.word).join(' ');
}
const T = (id) => shots.find((s) => s.id === id).start;
const out = { title: cfg.title, duration: DUR,
  shots: shots.map((s) => ({ id: s.id, start: s.start, end: s.end, line: s.line, scene: '', set: s.set, bars: null, in: s.in, sfx: s.sfx, ...(s.amb ? { amb: s.amb } : {}), notes: '' })),
  music: [
    { start: 0, end: T('b01'), mood: 'mystery', intensity: 0.38 },
    { start: T('b01'), end: T('c01'), mood: 'playful', intensity: 0.4 },
    { start: T('c01'), end: T('d01'), mood: 'wonder', intensity: 0.4 },
    { start: T('d01'), end: T('e01'), mood: 'hopeful', intensity: 0.42 },
    { start: T('e01'), end: T('f01'), mood: 'calm', intensity: 0.36 },
    { start: T('f01'), end: T('g01'), mood: 'tension', intensity: 0.38 },
    { start: T('g01'), end: T('h01'), mood: 'wonder', intensity: 0.4 },
    { start: T('h01'), end: T('i01'), mood: 'mystery', intensity: 0.4 },
    { start: T('i01'), end: T('j01'), mood: 'playful', intensity: 0.42 },
    { start: T('j01'), end: T('k01'), mood: 'hopeful', intensity: 0.45 },
    { start: T('k01'), end: DUR, mood: 'hopeful', intensity: 0.55 },
  ], sfx: [] };
fs.writeFileSync(path.join(dir, 'shots.json'), JSON.stringify(out, null, 1));
const d = out.shots.map((s) => s.end - s.start).sort((a, b) => a - b);
console.log(`${out.shots.length} shots, median ${d[d.length >> 1].toFixed(2)} s, min ${d[0].toFixed(2)}, max ${d[d.length - 1].toFixed(2)}`);
console.log('e01 chalk slot:', T('e01'), '->', T('f01'), '=', (T('f01') - T('e01')).toFixed(3), 's');
for (const s of out.shots) if (s.id !== 'e01' && (s.end - s.start > 8 || s.end - s.start < 1.2)) console.log('  check', s.id, (s.end - s.start).toFixed(2), '|', s.line.slice(0, 80));

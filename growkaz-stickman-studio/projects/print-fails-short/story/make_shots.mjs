// story/make_shots.mjs — shot list for the vertical "7 Print Fails" Short. One shot per sentence, starting 0.12 s early.
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const dir = path.dirname(fileURLToPath(import.meta.url)), proj = path.dirname(dir);
const words = JSON.parse(fs.readFileSync(path.join(proj, 'timeline/words.json'), 'utf8')).words;
const SENT = JSON.parse(fs.readFileSync(path.join(proj, 'timeline/sentences.json'), 'utf8'));
const DUR = 50.6;
const C = { type: 'cut' }, FL = { type: 'flash', dur: 0.25 };
const x = (name, at = 0, gain = -14, o = {}) => ({ at, name, gain, ...o });
const CH = [x('swish', 0, -10), x('pop', 0.25, -12)];
const S = [
  ['k01', 0, 'Hook: spaghetti nest on the printer, magnifier, WHY DID IT FAIL?', C, [x('impact', 0, -8)]],
  ['k02', 1, 'Seven fail icons pop into a grid: 7 FAILS, FAST', C, [x('pop', 0.2, -14), x('pop', 0.4, -14), x('pop', 0.6, -14), x('pop', 0.8, -14), x('pop', 1.0, -14)]],
  ['k03', 2, '#7 GHOSTING: ripple wall', FL, CH],
  ['k04', 3, 'Printer shakes; belt tightens', C, [x('buzz', 0.2, -20, { dur: 1 }), x('tick', 2.6, -16), x('tick', 2.9, -16)]],
  ['k05', 4, '#6 ELEPHANT FOOT: base flares, elephant foot stomps', FL, [...CH, x('kick', 0.9, -12)]],
  ['k06', 5, 'Nozzle lifts: Z OFFSET', C, [x('blip', 0.5, -14), x('ding', 2.0, -14)]],
  ['k07', 6, '#5 STRINGING: cobweb towers', FL, CH],
  ['k08', 7, 'Thermometer drops, spool into a dryer', C, [x('tick', 0.3, -18), x('ding', 3.0, -14)]],
  ['k09', 8, '#4 UNDER-EXTRUSION: gappy tower', FL, CH],
  ['k10', 9, 'Tangled spool, then a clogged nozzle', C, [x('glitch', 0.6, -18), x('hit', 2.0, -16)]],
  ['k11', 10, '#3 LAYER SHIFT: tower jogs sideways', FL, [...CH, x('hit', 1.0, -12)]],
  ['k12', 11, 'Motor SKIP!, then a belt pluck', C, [x('glitch', 0.2, -14), x('ding', 1.8, -16)]],
  ['k13', 12, '#2 WARPING: corners curl', FL, CH],
  ['k14', 13, 'Sponge washes the bed, brim ring', C, [x('swish', 0.4, -16), x('pop', 1.9, -14)]],
  ['k15', 14, '#1 SPAGHETTI: the nest', FL, CH],
  ['k16', 15, 'Part tips over; stopwatch on the first layer', C, [x('hit', 0.6, -12), x('clock', 1.6, -20, { dur: 1.5 })]],
  ['k17', 16, 'Fails drop into BED & FIRST LAYER and WET FILAMENT', C, [x('swish', 0.3, -14), x('swish', 1.0, -14), x('swish', 1.7, -14)]],
  ['k18', 17, 'End: FULL VIDEO ON MY CHANNEL', C, [x('ding', 0.4, -12)]],
];
const shots = S.map(([id, si, scene, inn, sfx]) => ({ id, start: si === 0 ? 0 : +(SENT[si].start - 0.12).toFixed(3), scene, in: inn, sfx }));
for (let i = 0; i < shots.length; i++) { shots[i].end = i < shots.length - 1 ? shots[i + 1].start : DUR; shots[i].line = words.filter(w => w.start >= shots[i].start - 0.01 && w.start < shots[i].end - 0.01).map(w => w.word).join(' '); }
const out = { title: '7 Print Fails in 50 Seconds', duration: DUR,
  shots: shots.map(s => ({ id: s.id, start: s.start, end: s.end, line: s.line, scene: s.scene, set: 'paper', bars: null, in: s.in, sfx: s.sfx, notes: '' })),
  music: [{ start: 0, end: shots[16].start, mood: 'playful', intensity: 0.5 }, { start: shots[16].start, end: DUR, mood: 'hopeful', intensity: 0.55 }], sfx: [] };
fs.writeFileSync(path.join(dir, 'shots.json'), JSON.stringify(out, null, 1));
for (const s of out.shots) console.log(s.id, s.start.toFixed(2), (s.end - s.start).toFixed(2), '|', s.line.slice(0, 70));

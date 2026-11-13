// story/make_shots.mjs — shot list for the vertical Short. Each shot starts 0.12 s before its cue word.
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const dir = path.dirname(fileURLToPath(import.meta.url)), proj = path.dirname(dir);
const words = JSON.parse(fs.readFileSync(path.join(proj, 'timeline/words.json'), 'utf8')).words;
const DUR = 53.2;
const norm = s => s.toLowerCase().replace(/[^\w']/g, '');
const at = (w, approx) => { const m = norm(w); const c = words.filter(k => Math.abs(k.start - approx) < 3 && norm(k.word).startsWith(m)).sort((a, b) => Math.abs(a.start - approx) - Math.abs(b.start - approx)); if (!c.length) throw new Error('cue not found: ' + w + '@' + approx); return c[0].start; };
const C = { type: 'cut' }, W = { type: 'whip', dur: 0.25, dir: 1 }, FL = { type: 'flash', dur: 0.25 };
const x = (name, at = 0, gain = -14, o = {}) => ({ at, name, gain, ...o });
const CH = [x('swish', 0, -10), x('pop', 0.25, -12)];
const S = [
  ['k01', null, 0, 'Hook: spools tumble into a tower, WHICH FILAMENT? header', C, [x('impact', 0, -8)]],
  ['k02', 'and', 2.4, 'Drooping mount, red X, RUINED PRINT', C, [x('slowmo', 0.2, -16)]],
  ['k03', "Let's", 4.6, 'Seven spools pop into two rows, 7 IN 50 SECONDS', W, [x('pop', 0.2, -14), x('pop', 0.4, -14), x('pop', 0.6, -14), x('pop', 0.8, -14)]],
  ['k04', 'PLA', 6.8, 'PLA card: the easy one', FL, CH],
  ['k05', 'It', 8.3, 'Thermometer 140°F / 60°C, PLA block softens', C, [x('tick', 0.2, -18), x('ding', 2.6, -14)]],
  ['k06', 'so', 12.6, 'Car in the sun, heat waves, HOT CAR', C, [x('slowmo', 0.2, -16)]],
  ['k07', 'PETG', 15.0, 'PETG card, water drops bounce off', FL, CH],
  ['k08', 'It', 17.7, 'Cheese strings between two towers', C, [x('swish', 0.3, -16)]],
  ['k09', 'ABS', 20.0, 'ABS card, sun with check: handles heat', FL, CH],
  ['k10', 'As', 21.7, 'Corners curl up off the bed', C, [x('swish', 0.5, -16)]],
  ['k11', 'and', 23.6, 'Fumes rise, enclosure drops over the printer', C, [x('whoosh', 1.0, -16)]],
  ['k12', 'ASA', 26.3, 'ASA card: outdoor ABS', FL, CH],
  ['k13', 'Sunlight', 28.5, 'ABS fades in the sun, ASA stays bright; WARPS TOO', C, [x('glitch', 1.2, -18)]],
  ['k14', 'TPU', 31.5, 'TPU card with a squishing block', FL, CH],
  ['k15', 'Go', 33.4, 'GO SLOW snail, then the strand buckles in the feed tube', C, [x('glitch', 2.0, -18)]],
  ['k17', 'Nylon', 37.2, 'Nylon card, droplets swirl into the spool', FL, [...CH, x('shimmer', 1.2, -16)]],
  ['k18', 'Dry', 40.6, 'Spool drops into a dryer', C, [x('ding', 1.0, -14)]],
  ['k19', 'Carbon', 42.5, 'Carbon fiber card: STIFF + LIGHT', FL, CH],
  ['k20', 'but', 45.0, 'Brass nozzle wears, hardened one swaps in', C, [x('buzz', 0.2, -20, { dur: 1.4 }), x('ding', 2.4, -14)]],
  ['k21', 'Pick', 48.3, 'Seven spools with weak-spot tags, PLA lights up for a figurine', C, [x('shimmer', 0.6, -14)]],
  ['k22', 'The', 50.9, 'End: FULL VIDEO ON MY CHANNEL', C, [x('ding', 0.4, -12)]],
];
const shots = S.map(([id, cue, approx, scene, inn, sfx]) => ({ id, start: cue ? +(at(cue, approx) - 0.12).toFixed(3) : 0, scene, in: inn, sfx }));
for (let i = 0; i < shots.length; i++) {
  shots[i].end = i < shots.length - 1 ? shots[i + 1].start : DUR;
  if (shots[i].end <= shots[i].start) throw new Error('bad order at ' + shots[i].id);
  shots[i].line = words.filter(w => w.start >= shots[i].start - 0.01 && w.start < shots[i].end - 0.01).map(w => w.word).join(' ');
}
const out = { title: 'Which Filament Should You Use', duration: DUR,
  shots: shots.map(s => ({ id: s.id, start: s.start, end: s.end, line: s.line, scene: s.scene, set: 'paper', bars: null, in: s.in, sfx: s.sfx, notes: '' })),
  music: [{ start: 0, end: 48.2, mood: 'playful', intensity: 0.5 }, { start: 48.2, end: DUR, mood: 'hopeful', intensity: 0.55 }], sfx: [] };
fs.writeFileSync(path.join(dir, 'shots.json'), JSON.stringify(out, null, 1));
for (const s of out.shots) console.log(s.id, s.start.toFixed(2), (s.end - s.start).toFixed(2), '|', s.line.slice(0, 70));

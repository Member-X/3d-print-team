// story/make_shots.mjs — builds story/shots.json for the filaments video. Each shot starts 0.12 s before its cue word.
// Run: node projects/filaments/story/make_shots.mjs
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const dir = path.dirname(fileURLToPath(import.meta.url)), proj = path.dirname(dir);
const words = JSON.parse(fs.readFileSync(path.join(proj, 'timeline/words.json'), 'utf8')).words;
const DUR = 187.2;
const norm = s => s.toLowerCase().replace(/[^\w']/g, '');
const at = (w, approx) => { const m = norm(w); const c = words.filter(k => Math.abs(k.start - approx) < 4 && norm(k.word).startsWith(m)).sort((a, b) => Math.abs(a.start - approx) - Math.abs(b.start - approx)); if (!c.length) throw new Error('cue not found: ' + w + '@' + approx); return c[0].start; };
const C = { type: 'cut' }, W = { type: 'whip', dur: 0.3, dir: 1 }, F = (d = 0.5) => ({ type: 'fade', dur: d }), FL = { type: 'flash', dur: 0.3 }, D = (d = 0.4) => ({ type: 'dip', dur: d }), Z = { type: 'zoom', dur: 0.4 };
const x = (name, at = 0, gain = -14, o = {}) => ({ at, name, gain, ...o });
const CH = [x('swish', 0, -10), x('pop', 0.35, -12)];
const S = [
  // id, cue, approx, set, scene, in, sfx, amb
  ['s001', null, 0, 'workshop', 'Workshop: printer finishes a phone mount, YOU lifts it proudly', C, [x('ding', 1.2, -14)], ['roomtone', -28]],
  ['s002', 'and', 2.4, 'car', 'Car interior: YOU sets mount on the sunny dashboard and leaves', W, [x('whoosh', 0, -12)], ['city', -30]],
  ['s003', 'When', 4.2, 'car', 'Dashboard close: mount droops like a banana, thermometer climbs', C, [x('slowmo', 0.2, -16)], ['city', -30]],
  ['s004', 'The', 6.4, 'workshop', 'YOU scratches head between the printer (check) and the file (check)', C, [x('pop', 0.4, -14), x('pop', 1.1, -14)], ['roomtone', -28]],
  ['s005', 'You', 8.6, 'workshop', 'Close-up YOU, embarrassed, spool with a question mark', C, [x('hit', 0, -14)], ['roomtone', -28]],
  ['s006', 'Your', 10.7, 'paper', 'Spool feeds filament into a printer, strand glides through', D(0.4), [x('hum', 0, -22, { dur: 4 })]],
  ['s007', 'Some', 15.5, 'paper', 'Scale: STRONG outweighs FUSSY', C, [x('swish', 0, -14)]],
  ['s008', 'Others', 17.3, 'paper', 'Scale: EASY vs a melting HEAT side', C, [x('swish', 0, -14)]],
  ['s009', "Let's", 19.4, 'stage', 'Seven spools roll into a line, each gets a name tag', C, [x('pop', 1.0, -15), x('pop', 1.4, -15), x('pop', 1.8, -15), x('pop', 2.2, -15)]],
  ['s010', 'Then', 23.9, 'title', 'Title card: WHICH FILAMENT?', F(0.4), [x('impact', 0, -8)]],
  // 1 PLA
  ['s011', 'Most', 27.4, 'chapter', 'Chapter 1: PLA', FL, CH],
  ['s012', "It's", 29.1, 'paper', 'Corn stalk and sugarcane turn into a green spool', C, [x('shimmer', 0.6, -16)]],
  ['s013', 'prints', 31.4, 'workshop', 'Printer prints a crisp dragon figurine, LOW TEMP / NO WARP tags', C, [x('hum', 0, -22, { dur: 3 })], ['roomtone', -28]],
  ['s014', 'Heat', 34.7, 'paper', 'Sun beats on a sweating PLA spool', W, [x('riser', 0, -16, { dur: 1.3 })]],
  ['s015', 'PLA', 36.1, 'paper', 'Big thermometer climbs to 60°C / 140°F, soft zone glows', C, [x('tick', 0.3, -18), x('ding', 2.6, -14)]],
  ['s016', 'closed', 41.3, 'street', 'Car parked in the sun, heat waves rising', C, [], ['city', -26]],
  ['s017', 'Use', 43.7, 'paper', 'Uses grid: figurine, prototype, decor, cosplay helmet; crossed-out sun', C, [x('pop', 0.3, -15), x('pop', 0.8, -15), x('pop', 1.3, -15), x('pop', 1.8, -15)]],
  // 2 PETG
  ['s018', 'PETG', 48.8, 'chapter', 'Chapter 2: PETG, water bottle beside the spool', FL, CH],
  ['s019', "It's", 52.0, 'paper', 'Bracket bends under a weight and springs back; water drops roll off', C, [x('swish', 1.0, -16)]],
  ['s020', 'It', 57.0, 'workshop', 'Print with stringy cheese strands between two towers', C, [], ['roomtone', -28]],
  ['s021', 'And', 59.0, 'workshop', 'YOU pries a part off the bed, a chunk of the surface tears off', C, [x('glitch', 2.6, -16)], ['roomtone', -28]],
  ['s022', 'Reach', 63.6, 'paper', 'Uses: bracket, planter, container; a box gets kicked and survives', C, [x('pop', 0.3, -15), x('pop', 0.9, -15), x('pop', 1.5, -15), x('kick', 3.2, -12)]],
  // 3 ABS
  ['s023', 'ABS', 69.0, 'chapter', 'Chapter 3: ABS, toy brick beside the spool', FL, CH],
  ['s024', "It's", 72.3, 'paper', 'Thermometer climbs to 100°C / 212°F', C, [x('tick', 0.3, -18), x('ding', 4.0, -14)]],
  ['s025', 'The', 77.8, 'workshop', 'Fresh print cools, cold-air swirls', C, [x('wind', 0, -22, { dur: 1.6 })], ['roomtone', -28]],
  ['s026', 'It', 79.6, 'paper', 'Big print corners curl up off the bed', C, [x('swish', 0.8, -16)]],
  ['s027', 'and', 82.6, 'workshop', 'Fumes rise from the printer; an enclosure drops over it, fan vents out the window', C, [x('whoosh', 1.6, -16)], ['roomtone', -28]],
  ['s028', 'People', 86.1, 'paper', 'Uses: car interior part, tool housing, electronics case', C, [x('pop', 0.4, -15), x('pop', 1.2, -15), x('pop', 2.0, -15)]],
  // 4 ASA
  ['s029', 'ASA', 90.6, 'chapter', 'Chapter 4: ASA, sun icon', FL, CH],
  ['s030', 'It', 93.4, 'paper', 'ABS and ASA side by side with the same warp and fume icons', C, [x('pop', 0.6, -15)]],
  ['s031', 'but', 96.0, 'garden', 'Sun beats on two parts: ABS fades and cracks, ASA stays bright', C, [x('glitch', 2.2, -18)], ['wind', -28]],
  ['s032', 'That', 99.4, 'garden', 'Garden: hose holder, mailbox, a car with trim', C, [x('pop', 0.6, -15), x('pop', 1.6, -15), x('pop', 2.6, -15)], ['wind', -28]],
  // 5 TPU
  ['s033', 'TPU', 103.9, 'chapter', 'Chapter 5: TPU, the spool bounces', FL, CH],
  ['s034', 'You', 105.5, 'paper', 'Hands squish and stretch a TPU block, it springs back', C, [x('pop', 0.5, -14), x('swish', 1.4, -16)]],
  ['s035', 'You', 108.3, 'workshop', 'Printer crawls slowly, a snail rides along', C, [x('hum', 0, -22, { dur: 2 })], ['roomtone', -28]],
  ['s036', 'and', 110.5, 'paper', 'Diagram: soft strand buckles in the feed tube on its way to the nozzle', C, [x('glitch', 1.8, -18)]],
  ['s037', 'kind', 113.4, 'paper', 'YOU tries to push a wet noodle through a straw; it folds', C, [x('pop', 1.5, -14)]],
  ['s038', "It's", 115.8, 'paper', 'Uses: phone case, gasket, bumper, a little tire bouncing', C, [x('pop', 0.4, -15), x('pop', 1.2, -15), x('pop', 2.0, -15), x('pop', 2.9, -12)]],
  // 6 Nylon
  ['s039', 'Nylon', 120.1, 'chapter', 'Chapter 6: NYLON, gear icon', FL, CH],
  ['s040', "It's", 121.6, 'paper', 'Two gears mesh smoothly, slick and tough', C, [x('tick', 0, -20, { dur: 2.6 })]],
  ['s041', 'Its', 124.4, 'paper', 'Spool pulls water droplets out of the air', C, [x('shimmer', 0.8, -16)]],
  ['s042', 'Print', 127.8, 'workshop', 'Nozzle pops and hisses with steam; the printed part snaps', C, [x('glitch', 0.8, -16), x('hit', 2.6, -14)], ['roomtone', -28]],
  ['s043', 'so', 131.2, 'workshop', 'Spool goes into a filament dryer, timer counts', C, [x('ding', 1.6, -14)], ['roomtone', -28]],
  ['s044', "It's", 133.0, 'paper', 'Uses: gears, hinges, clips, tools', C, [x('pop', 0.3, -15), x('pop', 0.9, -15), x('pop', 1.5, -15), x('pop', 2.1, -15)]],
  // 7 Carbon fiber
  ['s045', 'Last', 136.3, 'chapter', 'Chapter 7: CARBON FIBER', FL, CH],
  ['s046', 'These', 138.1, 'paper', 'Magnifier over the strand: tiny chopped fibers inside', C, [x('shimmer', 0.6, -16)]],
  ['s047', 'which', 141.2, 'paper', 'Stiff light part balanced against a feather, matte finish', C, [x('swish', 0.4, -16)]],
  ['s048', 'Those', 144.0, 'paper', 'Fibers turn into sandpaper grit', C, [x('buzz', 0.3, -20, { dur: 1 })]],
  ['s049', 'Over', 145.7, 'paper', 'Brass nozzle wears away; a hardened steel nozzle swaps in', C, [x('buzz', 0.2, -20, { dur: 1.6 }), x('ding', 2.8, -14)]],
  ['s050', "You'll", 149.7, 'paper', 'Uses: drone frame, jig, stiff bracket', C, [x('pop', 0.4, -15), x('pop', 1.2, -15), x('pop', 2.0, -15)]],
  // payoff
  ['s051', 'So', 153.0, 'stage', 'All seven spools, a trophy floats above with a question mark', D(0.4), [x('riser', 0, -14, { dur: 1.4 })]],
  ['s052', 'A', 154.4, 'stage', 'YOU searches with a magnifying glass for STRONGEST', C, [x('footstep', 0.4, -18), x('footstep', 1.2, -18)]],
  ['s053', 'But', 157.7, 'street', 'A strong part still sags on a hot dashboard', C, [x('slowmo', 0.4, -16)], ['city', -28]],
  ['s054', 'and', 161.4, 'workshop', 'A tough spool next to a printer that shakes its head: CAN\'T PRINT', C, [x('buzz', 1.0, -16)], ['roomtone', -28]],
  ['s055', 'A', 164.9, 'stage', 'Each spool shows its weak-spot tag; the matching one lights up for the part', C, [x('shimmer', 2.0, -14), x('ding', 4.2, -12)]],
  // outro
  ['s056', 'Next', 171.2, 'workshop', 'YOU holds a part, thought bubble WHERE WILL IT LIVE?', D(0.4), [x('pop', 1.2, -14)], ['roomtone', -28]],
  ['s057', 'Will', 174.7, 'paper', 'Three panels: sun, rain, hammer', C, [x('pop', 0.2, -15), x('pop', 0.9, -15), x('pop', 1.6, -15)]],
  ['s058', 'That', 177.1, 'paper', 'Arrow points from the panels to the matching spool', C, [x('swish', 0.2, -14)]],
  ['s059', 'Has', 179.0, 'workshop', 'YOU turns to the viewer, comment bubbles pop up', C, [x('pop', 1.0, -15), x('pop', 1.6, -15)], ['roomtone', -28]],
  ['s060', 'Tell', 182.0, 'title', 'End card: subscribe bell doodle, spools wave', F(0.4), [x('ding', 2.0, -12)]],
];
const shots = S.map(([id, cue, approx, set, scene, inn, sfx, amb]) => ({ id, start: cue ? +(at(cue, approx) - 0.12).toFixed(3) : 0, set, scene, in: inn, sfx: sfx || [], ...(amb ? { amb: { name: amb[0], gain: amb[1] } } : {}) }));
for (let i = 0; i < shots.length; i++) {
  shots[i].end = i < shots.length - 1 ? shots[i + 1].start : DUR;
  if (shots[i].end <= shots[i].start) throw new Error('bad order at ' + shots[i].id);
  shots[i].line = words.filter(w => w.start >= shots[i].start - 0.01 && w.start < shots[i].end - 0.01).map(w => w.word).join(' ');
}
const out = { title: '7 Filaments, One Printer: Which Plastic Wins', duration: DUR,
  shots: shots.map(s => ({ id: s.id, start: s.start, end: s.end, line: s.line, scene: s.scene, set: s.set, bars: null, in: s.in, sfx: s.sfx, ...(s.amb ? { amb: s.amb } : {}), notes: '' })),
  music: [
    { start: 0, end: 10.6, mood: 'playful', intensity: 0.35 },
    { start: 10.6, end: 27.3, mood: 'wonder', intensity: 0.4 },
    { start: 27.3, end: 153.0, mood: 'playful', intensity: 0.45 },
    { start: 153.0, end: 171.1, mood: 'hopeful', intensity: 0.45 },
    { start: 171.1, end: DUR, mood: 'hopeful', intensity: 0.55 },
  ], sfx: [] };
fs.writeFileSync(path.join(dir, 'shots.json'), JSON.stringify(out, null, 1));
const d = out.shots.map(s => s.end - s.start).sort((a, b) => a - b);
console.log(`${out.shots.length} shots, median ${d[d.length >> 1].toFixed(2)} s, min ${d[0].toFixed(2)}, max ${d[d.length - 1].toFixed(2)}`);
for (const s of out.shots) console.log(s.id, s.start.toFixed(2), (s.end - s.start).toFixed(2), '|', s.line.slice(0, 80));

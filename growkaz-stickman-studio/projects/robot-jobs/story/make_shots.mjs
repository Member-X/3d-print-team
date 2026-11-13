// story/make_shots.mjs — builds story/shots.json from a cue list. Each shot starts 0.12 s before its cue word.
// Run: node projects/robot-jobs/story/make_shots.mjs
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const dir = path.dirname(fileURLToPath(import.meta.url)), proj = path.dirname(dir);
const words = JSON.parse(fs.readFileSync(path.join(proj, 'timeline/words.json'), 'utf8')).words;
const DUR = 207.4;
const norm = s => s.toLowerCase().replace(/[^\w']/g, '');
const at = (w, approx) => { const m = norm(w); const c = words.filter(k => Math.abs(k.start - approx) < 4 && norm(k.word).startsWith(m)).sort((a, b) => Math.abs(a.start - approx) - Math.abs(b.start - approx)); if (!c.length) throw new Error('cue not found: ' + w + '@' + approx); return c[0].start; };
const C = (n) => ({ type: 'cut' }), W = { type: 'whip', dur: 0.3, dir: 1 }, F = (d = 0.5) => ({ type: 'fade', dur: d }), FL = { type: 'flash', dur: 0.35 }, D = (d = 0.4) => ({ type: 'dip', dur: d }), Z = { type: 'zoom', dur: 0.4 };
const S = [
  // id, cue, approx, set, scene, in, sfx, amb, bars
  ['s001', null, 0, 'living', 'Night living room: YOU on the couch, phone glow on face, slow push in', C(), [], ['roomtone', -26]],
  ['s002', 'a', 2.4, 'warehouse', 'Warehouse wide: orange floor robot slides under a shelf, arm lifts a package', W, [{ at: 0, name: 'whoosh', gain: -10 }], ['hum', -24]],
  ['s003', 'Another', 6.4, 'field', 'Dusk field: laser weeder rolls, a bright zap burns a weed', W, [{ at: 0, name: 'whoosh', gain: -10 }, { at: 1.6, name: 'glitch', gain: -12 }], ['wind', -24]],
  ['s004', 'And', 9.5, 'reading', 'Dark reading room: a scan on a monitor, AI box sweeps across it', W, [{ at: 0, name: 'whoosh', gain: -10 }, { at: 1.4, name: 'blip', gain: -14 }], ['hum', -26]],
  ['s005', 'This', 13.3, 'living', 'bigFace YOU, surprised, phone glow rim', C(), [{ at: 0, name: 'hit', gain: -10 }], ['roomtone', -26]],
  ['s006', "It's", 15.4, 'title', 'TITLE CARD over dusk warehouse skyline: 7 JOBS ROBOTS / ALREADY DO', F(0.5), [{ at: 0, name: 'impact', gain: -6 }], null, 'scope'],
  ['s007', 'We', 17.9, 'blueprint', 'Blueprint: a clunky sci-fi tin-can robot stomps in, label THE ROBOT WE PICTURE', D(0.4), [{ at: 0.4, name: 'pop', gain: -14 }]],
  ['s008', 'but', 21.0, 'blueprint', 'The tin-can robot is crossed out; real robot silhouettes pop in a row', C(), [{ at: 0.1, name: 'swish', gain: -12 }]],
  ['s009', "They're", 23.8, 'blueprint', 'Blueprint world grid: glowing robot dots multiply across the map', C(), [{ at: 2.6, name: 'shimmer', gain: -14 }]],
  ['s010', 'So', 28.4, 'void', 'Huge glowing countdown numbers 7 to 1 flip past', Z, [{ at: 0.2, name: 'counter', gain: -14 }]],
  ['s011', 'Then', 33.5, 'bedroom', 'Teaser: silhouette robot fumbling a towel, a big question mark, dark', D(0.4), [{ at: 0.2, name: 'riser', gain: -10, dur: 3.5 }], ['roomtone', -26]],
  // 7 delivery
  ['s012', 'Number', 38.5, 'campus', 'Chapter card 7 · DELIVERY over blurred campus', FL, [{ at: 0, name: 'impact', gain: -7 }], ['city', -26], 'scope'],
  ['s013', 'On', 40.9, 'campus3d', '3D campus: brick buildings, path, little delivery robots rolling, slow orbit', C(), [], ['city', -24]],
  ['s014', 'little', 44.0, 'campus', 'Medium: delivery robot rolls along the sidewalk past students, callout 6 WHEELS', C(), [{ at: 1.2, name: 'pop', gain: -14 }], ['city', -24]],
  ['s015', 'One', 47.2, 'blueprint', 'Blueprint campus map: dotted delivery routes multiply, MILLIONS OF TRIPS', Z, [{ at: 0.4, name: 'counter', gain: -14 }]],
  ['s016', 'No', 51.4, 'campus', 'Robot close: two crossed-out icons pop: driver, tip jar', C(), [{ at: 0.3, name: 'pop', gain: -12 }, { at: 1.4, name: 'pop', gain: -12 }], ['city', -24]],
  ['s017', 'Just', 54.0, 'campus', 'Crosswalk wide: robot waits beside YOU at the red light, both cross on WALK', C(), [{ at: 3.4, name: 'blip', gain: -12 }], ['city', -22]],
  // 6 frying
  ['s018', 'Number', 59.4, 'kitchen', 'Chapter card 6 · FRYING over blurred kitchen', FL, [{ at: 0, name: 'impact', gain: -7 }], ['hum', -24], 'scope'],
  ['s019', 'In', 61.6, 'kitchen', 'Kitchen wide: robot arm on a rail above fryers, cook at the counter', C(), [], ['hum', -22]],
  ['s020', 'drops', 64.8, 'kitchen', 'Insert: basket drops into bubbling oil, timer, pulled out on time', C(), [{ at: 0.3, name: 'hit', gain: -10 }], ['hum', -22]],
  ['s021', 'It', 69.3, 'kitchen', 'Cook bigFace flinches from an oil splash, robot gripper unbothered', C(), [{ at: 0.4, name: 'swish', gain: -12 }], ['hum', -22]],
  ['s022', 'never', 70.8, 'kitchen', 'Robot arm repeats the move while the clock spins, cook yawns', C(), [{ at: 0.2, name: 'clock', gain: -14, dur: 1.8 }], ['hum', -22]],
  // 5 recycling
  ['s023', 'Number', 73.1, 'recycle', 'Chapter card 5 · RECYCLING over blurred plant', FL, [{ at: 0, name: 'impact', gain: -7 }], ['hum', -22], 'scope'],
  ['s024', 'On', 76.2, 'recycle', 'Plant wide: conveyor of mixed trash, suction arms dart down', C(), [], ['hum', -20]],
  ['s025', 'camera-guided', 77.7, 'recycle', 'Camera view UI: boxes snap onto BOTTLE, CAN, CARDBOARD as they are named', C(), [{ at: 0.2, name: 'blip', gain: -14 }], ['hum', -22]],
  ['s026', 'They', 82.1, 'recycle', 'Arms grab in a blur, speed lines, DOZENS / MIN readout', C(), [{ at: 0.2, name: 'whoosh', gain: -10 }], ['hum', -20]],
  ['s027', 'for', 84.0, 'recycle', 'Window cycles day/night while the arm keeps sorting, clock spins', C(), [{ at: 0.2, name: 'clock', gain: -14, dur: 2.5 }], ['hum', -22]],
  // 4 farming
  ['s028', 'Number', 87.3, 'field', 'Chapter card 4 · FARMING over blurred field', FL, [{ at: 0, name: 'impact', gain: -7 }], ['wind', -24], 'scope'],
  ['s029', 'Some', 89.5, 'field', 'Golden field wide: tractor with a long camera spray boom, farmer watches', C(), [], ['wind', -22]],
  ['s030', 'spot', 92.0, 'topdown', 'Top-down: crop rows, camera boxes find weeds, nozzles puff only on weeds', Z, [{ at: 0.6, name: 'blip', gain: -14 }, { at: 1.8, name: 'swish', gain: -14 }], ['wind', -26]],
  ['s031', 'Other', 96.2, 'field', 'Dusk: laser weeder zaps weeds, bright flashes, no spray', C(), [{ at: 1.5, name: 'glitch', gain: -12 }, { at: 2.6, name: 'glitch', gain: -14 }], ['wind', -24]],
  ['s032', 'Less', 101.5, 'field', 'Farmer cheers as the spray cloud shrinks to tiny dots', C(), [{ at: 0.2, name: 'ding', gain: -12 }], ['wind', -24]],
  // 3 warehouses
  ['s033', 'Number', 104.1, 'warehouse', 'Chapter card 3 · WAREHOUSES over blurred warehouse', FL, [{ at: 0, name: 'impact', gain: -7 }], ['hum', -22], 'scope'],
  ['s034', 'Amazon', 106.6, 'warehouse3d', '3D fly-over: rows of shelves, orange robots gliding, 1,000,000+ counter', C(), [{ at: 1.6, name: 'counter', gain: -14 }], ['hum', -20]],
  ['s035', 'They', 110.8, 'warehouse', 'Medium: robot slides under a shelf, lifts it, carries it toward a worker', C(), [{ at: 1.4, name: 'powerup', gain: -14 }], ['hum', -22]],
  ['s036', 'so', 114.3, 'warehouse', 'Worker at the station packs fast and smiles: WALK LESS, PACK MORE', C(), [{ at: 0.6, name: 'pop', gain: -12 }, { at: 2.2, name: 'pop', gain: -12 }], ['hum', -22]],
  // 2 surgery
  ['s037', 'Number', 117.7, 'or', 'Chapter card 2 · SURGERY over blurred operating room', FL, [{ at: 0, name: 'impact', gain: -7 }], ['hum', -24], 'scope'],
  ['s038', 'In', 119.9, 'or', 'Operating room wide: lamp cone, robot arm over the table, 2022 readout', C(), [{ at: 0.4, name: 'pop', gain: -14 }], ['hum', -22]],
  ['s039', 'stitched', 122.0, 'or', 'Insert: needle arcs place neat stitches along a pink tube, PIG TISSUE callout', C(), [{ at: 0.5, name: 'tick', gain: -14 }, { at: 1.2, name: 'tick', gain: -14 }, { at: 1.9, name: 'tick', gain: -14 }], ['hum', -24]],
  ['s040', 'It', 125.2, 'blueprint', 'Blueprint: camera icon scans, a dotted stitch path plans itself', Z, [{ at: 0.4, name: 'blip', gain: -14 }]],
  ['s041', 'the', 128.5, 'or', 'FREEZE: robot arm mid-stitch, drops hang in the air, FIRST badge', FL, [{ at: 0, name: 'freeze', gain: -8 }], null, 'scope'],
  ['s042', 'It', 133.1, 'or', 'Surgeon in lab coat studies a clipboard: EXPERIMENT, NOT ROUTINE', D(0.3), [{ at: 0.6, name: 'pop', gain: -12 }], ['hum', -24]],
  ['s043', 'But', 136.5, 'blueprint', 'Blueprint compare: ROBOT stitches evenly spaced, HUMAN slightly uneven', C(), [{ at: 1.2, name: 'ding', gain: -12 }]],
  // 1 reading scans
  ['s044', 'And', 141.8, 'reading', 'Chapter card 1 · READING SCANS over blurred reading room', FL, [{ at: 0, name: 'impact', gain: -5 }], ['hum', -24], 'scope'],
  ['s045', 'In', 144.6, 'reading', 'Reading room wide: doctor at glowing monitors, snowy night window, SWEDEN label', C(), [{ at: 1.2, name: 'pop', gain: -14 }], ['hum', -24]],
  ['s046', 'AI', 146.9, 'reading', 'Insert monitor: scan, AI box sweeps and circles a spot', C(), [{ at: 0.4, name: 'blip', gain: -14 }], ['hum', -24]],
  ['s047', 'Doctors', 149.6, 'card', 'Data card: MORE CANCERS FOUND counts 0 to 20%', C(), [{ at: 0.4, name: 'counter', gain: -14 }]],
  ['s048', 'and', 153.4, 'card', 'Compare bars: READING WORK before vs with AI, nearly half', C(), [{ at: 0.4, name: 'swish', gain: -14 }]],
  ['s049', 'The', 157.8, 'reading', 'Doctor stays in the chair; glowing AI outline appears beside, not instead', C(), [{ at: 0.4, name: 'shimmer', gain: -14 }], ['hum', -24]],
  ['s050', 'It', 160.7, 'reading', 'Doctor and AI outline point at the same spot on the X-ray', C(), [{ at: 0.6, name: 'ding', gain: -12 }], ['hum', -24]],
  // twist
  ['s051', 'So', 162.9, 'void', "HERE'S THE TWIST line, dark", FL, [{ at: 0, name: 'stinger', gain: -8 }], null, 'scope'],
  ['s052', 'The', 165.7, 'blueprint', 'Blueprint: MATH, CHESS, PATTERNS icons pop as named', D(0.3), [{ at: 0, name: 'pop', gain: -14 }]],
  ['s053', 'turned', 170.4, 'void', 'Robot arm checkmates in one smooth move, EASY badge', C(), [{ at: 1.0, name: 'hit', gain: -10 }]],
  ['s054', 'The', 173.1, 'bedroom', 'Bedroom: kid in pink beanie folds a towel easily', D(0.3), [], ['roomtone', -26]],
  ['s055', 'walking', 177.0, 'bedroom', 'Humanoid robot trips over toys on a messy floor', C(), [{ at: 1.0, name: 'swish', gain: -12 }], ['roomtone', -26]],
  ['s056', 'are', 179.0, 'bedroom', 'Robot on the floor tangled in the towel; kid giggles', C(), [{ at: 0.1, name: 'hit', gain: -8 }], ['roomtone', -26]],
  ['s057', 'Scientists', 181.3, 'blueprint', "MORAVEC'S PARADOX: HARD↔EASY swap diagram", Z, [{ at: 0.4, name: 'shimmer', gain: -12 }]],
  // outro
  ['s058', 'Robots', 185.9, 'office', 'Dusk office: YOU at desk, a small robot arm takes one sticky note', D(0.4), [], ['roomtone', -24]],
  ['s059', "They're", 189.5, 'blueprint', 'Task checklist: robot icon checks off one task at a time', C(), [{ at: 0.8, name: 'tick', gain: -12 }, { at: 1.8, name: 'tick', gain: -12 }]],
  ['s060', 'The', 193.5, 'office', 'bigFace YOU thinking, glancing sideways at the robot arm', C(), [], ['roomtone', -24]],
  ['s061', 'Tell', 197.9, 'office', 'YOU hands the robot a coffee mug; the robot drops it', C(), [{ at: 2.6, name: 'hit', gain: -8 }], ['roomtone', -24]],
  ['s062', 'And', 201.8, 'end', 'End screen: question, comment bubble, subscribe, cast + robots', F(0.4), [{ at: 0.6, name: 'pop', gain: -12 }]],
];
const shots = S.map(([id, cue, approx, set, scene, inn, sfx, amb, bars]) => ({ id, start: cue ? +(at(cue, approx) - 0.12).toFixed(3) : 0, set, scene, in: inn, sfx: sfx || [], ...(amb ? { amb: { name: amb[0], gain: amb[1] } } : {}), bars: bars || null }));
for (let i = 0; i < shots.length; i++) {
  shots[i].end = i < shots.length - 1 ? shots[i + 1].start : DUR;
  if (shots[i].end <= shots[i].start) throw new Error('bad order at ' + shots[i].id);
  shots[i].line = words.filter(w => w.start >= shots[i].start - 0.01 && w.start < shots[i].end - 0.01).map(w => w.word).join(' ');
}
const out = { title: '7 Jobs Robots Already Do Better Than You Think', duration: DUR,
  shots: shots.map(s => ({ id: s.id, start: s.start, end: s.end, line: s.line, scene: s.scene, set: s.set, bars: s.bars, in: s.in, sfx: s.sfx, ...(s.amb ? { amb: s.amb } : {}), notes: '' })),
  music: [
    { start: 0, end: 17.9, mood: 'mystery', intensity: 0.5 },
    { start: 17.9, end: 38.5, mood: 'wonder', intensity: 0.4 },
    { start: 38.5, end: 104.1, mood: 'playful', intensity: 0.5 },
    { start: 104.1, end: 117.7, mood: 'wonder', intensity: 0.55 },
    { start: 117.7, end: 141.8, mood: 'tension', intensity: 0.45 },
    { start: 141.8, end: 162.9, mood: 'hopeful', intensity: 0.5 },
    { start: 162.9, end: 185.9, mood: 'mystery', intensity: 0.4 },
    { start: 185.9, end: DUR, mood: 'hopeful', intensity: 0.55 },
  ], sfx: [] };
fs.writeFileSync(path.join(dir, 'shots.json'), JSON.stringify(out, null, 1));
const d = out.shots.map(s => s.end - s.start).sort((a, b) => a - b);
console.log(`${out.shots.length} shots, median ${d[d.length >> 1].toFixed(2)} s, min ${d[0].toFixed(2)}, max ${d[d.length - 1].toFixed(2)}`);
for (const s of out.shots) console.log(s.id, s.start.toFixed(2), (s.end - s.start).toFixed(2), '|', s.line.slice(0, 70));

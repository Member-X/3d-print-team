// story/make_shots.mjs — shot list for "7 Print Fails". Shots start 0.12 s before a sentence (number) or a cue word ([word, approx]).
// Run: node projects/print-fails/story/make_shots.mjs
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const dir = path.dirname(fileURLToPath(import.meta.url)), proj = path.dirname(dir);
const words = JSON.parse(fs.readFileSync(path.join(proj, 'timeline/words.json'), 'utf8')).words;
const sj = JSON.parse(fs.readFileSync(path.join(proj, 'timeline/sentences.json'), 'utf8')); const SENT = sj.sentences || sj;
const DUR = 481.0;
const norm = s => s.toLowerCase().replace(/[^\w']/g, '');
const at = (w, approx) => { const m = norm(w); const c = words.filter(k => Math.abs(k.start - approx) < 4 && norm(k.word).startsWith(m)).sort((a, b) => Math.abs(a.start - approx) - Math.abs(b.start - approx)); if (!c.length) throw new Error('cue not found: ' + w + '@' + approx); return c[0].start; };
const C = { type: 'cut' }, W = { type: 'whip', dur: 0.3, dir: 1 }, F = (d = 0.5) => ({ type: 'fade', dur: d }), FL = { type: 'flash', dur: 0.3 }, D = (d = 0.4) => ({ type: 'dip', dur: d });
const x = (name, at = 0, gain = -14, o = {}) => ({ at, name, gain, ...o });
const CH = [x('swish', 0, -10), x('pop', 0.35, -12)];
const POPS = (n, t0 = 0.3, dt = 0.5) => Array.from({ length: n }, (_, i) => x('pop', t0 + i * dt, -15));
const RT = ['roomtone', -28];
const S = [
  // id, sentence index | [cue, approx], set, scene, in, sfx, amb
  ['h01', 0, 'workshop', 'Night workshop: YOU presses start on the printer, moon in the window', C, [x('blip', 0.8, -14)], RT],
  ['h02', 1, 'workshop', 'Morning: YOU walks in with a mug of coffee', D(0.3), [x('footstep', 0.2, -18), x('footstep', 0.6, -18)], RT],
  ['h03', 2, 'workshop', 'Printer close: a nest of spaghetti, nozzle still drawing loops; mug drops', C, [x('hum', 0, -22, { dur: 4 }), x('hit', 2.6, -12)], RT],
  ['h04', 3, 'paper', 'Big face YOU, flat groan, AGAIN? pill', C, [x('hit', 0, -14)]],
  ['h05', 4, 'paper', 'A failed part under a magnifier, NOT RANDOM pill', C, [x('swish', 0, -14)]],
  ['h06', 5, 'paper', 'Magnifier finds clue tags on the part; arrow to a wrench: FIX', C, [x('pop', 0.6, -15), x('pop', 1.1, -15), x('ding', 3.2, -14)]],
  ['h07', 6, 'stage', 'Countdown shelf: seven failed parts with question tags', W, POPS(7, 0.2, 0.25)],
  ['h08', 7, 'paper', 'Three panels pop: WHAT IT LOOKS LIKE / WHAT\'S GOING ON / HOW TO FIX', C, POPS(3, 0.3, 1.2)],
  ['h09', 8, 'paper', 'Slicer panel with one slider: ONE SETTING; then a sponge: 2-MINUTE CLEAN', C, [x('blip', 0.4, -14), x('swish', 2.2, -14)]],
  ['h10', 10, 'paper', 'YOU juggles seven sticky notes, sweating', C, [x('swish', 0.4, -16)]],
  ['h11', 11, 'stage', 'Seven icons funnel into two boxes marked ? and ?', C, [x('riser', 0, -16, { dur: 2.5 }), x('ding', 4.6, -14)]],
  // 7 ghosting
  ['g01', 12, 'chapter', 'Chapter 7: GHOSTING (aka ringing)', FL, CH],
  ['g02', 13, 'paper', 'Wall close-up: letter A and corner, faint echo ripples appear', C, [x('shimmer', 1.6, -16)]],
  ['g03', 14, 'paper', 'MYTH: FILAMENT spool, crossed out; printer shakes', C, [x('buzz', 2.2, -18, { dur: 0.6 })]],
  ['g04', 16, 'paper', 'Head zips and stops, frame wobbles, wobble lands in the wall', C, [x('whoosh', 0.3, -16), x('whoosh', 1.6, -16)]],
  ['g05', 17, 'workshop', 'Printer with a wrench badge: ALL ABOUT THE MACHINE', C, [x('pop', 0.3, -14)], RT],
  ['g06', 18, 'paper', 'Slicer panel: OUTER WALL SPEED and ACCELERATION sliders slide down', C, [x('blip', 0.8, -14), x('blip', 2.8, -14)]],
  ['g07', 19, 'paper', 'Screwdriver tightens belt and screws', C, [x('tick', 0.3, -16), x('tick', 0.6, -16), x('tick', 0.9, -16)]],
  ['g08', 20, 'workshop', 'Wobbly table shakes, printer moves onto a solid bench', C, [x('kick', 1.6, -14)], RT],
  ['g09', 21, 'paper', 'Printer shakes itself, wave graph, cancel wave makes a flat line', C, [x('buzz', 0.4, -20, { dur: 1.6 }), x('ding', 5.0, -14)]],
  ['g10', 23, 'workshop', 'YOU slides the printer across, RE-RUN THE CHECK button glows', C, [x('blip', 1.4, -14)], RT],
  ['g11', 24, 'paper', 'Ripply part with an eye: LOOKS ONLY; then a box and lid with a ?', C, [x('swish', 1.9, -14)]],
  // 6 elephant foot
  ['e01', 26, 'chapter', 'Chapter 6: ELEPHANT FOOT', FL, CH],
  ['e02', 27, 'paper', 'Box with a flared base standing in a puddle; elephant foot stomps', C, [x('kick', 2.6, -12)]],
  ['e03', 28, 'paper', 'A box and a lid side by side, SNAP FIT arrows', C, [x('pop', 0.4, -14), x('pop', 1.0, -14)]],
  ['e04', 29, 'paper', 'Caliper checks pass, bottom edge zooms, lid jams: red X', C, [x('tick', 0.6, -16), x('hit', 4.0, -14)]],
  ['e05', 30, 'paper', 'TWO CAUSES pills', C, POPS(2, 0.3, 0.6)],
  ['e06', 31, 'paper', 'Cross-section: nozzle too close, first layer squished flat and spreading', C, [x('slowmo', 0.4, -18)]],
  ['e07', ['or', 110.3], 'paper', 'Hot bed glows, soft bottom layers squash under the stack', C, [x('hum', 0, -22, { dur: 3 })]],
  ['e08', 32, 'paper', 'Nozzle lifts a hair: Z OFFSET up arrow', C, [x('blip', 0.6, -14), x('ding', 3.0, -14)]],
  ['e09', 34, 'paper', 'Bed thermometer drops a few degrees', C, [x('tick', 0.3, -18)]],
  ['e10', 35, 'paper', 'Slicer toggle ELEPHANT FOOT COMPENSATION trims the bottom layer', C, [x('blip', 0.6, -14), x('swish', 2.4, -14)]],
  ['e11', 36, 'paper', 'Design: a small bevel on the bottom edge hides the bulge', C, [x('shimmer', 1.6, -16)]],
  // 5 stringing
  ['s01', 37, 'chapter', 'Chapter 5: STRINGING', FL, CH],
  ['s02', 38, 'paper', 'Two towers joined by cobweb strings, a spider drops in', C, [x('swish', 2.0, -16)]],
  ['s03', 39, 'paper', 'Nozzle hops across the gap on a dotted travel path', C, [x('whoosh', 1.0, -16)]],
  ['s04', 40, 'paper', 'Ooze drips from the tip and drags into a string', C, [x('slowmo', 0.4, -18)]],
  ['s05', 41, 'paper', 'Blue PETG spool: FAMOUS FOR IT', C, [x('pop', 0.3, -14)]],
  ['s06', 42, 'paper', 'Thermometer: hot plastic drips like honey', C, [x('tick', 0.3, -18)]],
  ['s07', 44, 'paper', 'Thermometer steps down: −10°F / −5°C', C, [x('tick', 0.3, -18), x('ding', 2.4, -14)]],
  ['s08', 45, 'paper', 'Temperature tower: strings thin out level by level, best level checked', C, [...POPS(5, 2.2, 0.4), x('ding', 6.6, -14)]],
  ['s09', 47, 'paper', 'Retraction diagram: filament pulls back up before the hop', C, [x('swish', 1.8, -14)]],
  ['s10', 49, 'paper', 'RETRACTION slider nudges up', C, [x('blip', 0.5, -14)]],
  ['s11', 50, 'paper', 'Spool soaks up drops from the air', C, [x('shimmer', 1.2, -16)]],
  ['s12', 51, 'paper', 'Nozzle pops and steams: POP! POP!', C, [x('pop', 0.6, -10), x('pop', 1.0, -10), x('pop', 1.6, -10)]],
  ['s13', 53, 'paper', 'Spool into a dryer: 120°F / 50°C, timer', C, [x('ding', 4.0, -14)]],
  ['s14', 55, 'paper', 'Heat gun sweeps across, strings shrink away', C, [x('wind', 0.3, -20, { dur: 2.5 })]],
  // 4 under-extrusion
  ['u01', 56, 'chapter', 'Chapter 4: UNDER-EXTRUSION', FL, CH],
  ['u02', 57, 'paper', 'Tower prints solid, then goes gappy and see-through halfway up', C, [x('hum', 0, -22, { dur: 3 }), x('glitch', 3.0, -18)]],
  ['u03', 59, 'paper', 'Printer thought bubble: a fat stream; reality: a thin trickle', C, [x('pop', 0.6, -14)]],
  ['u04', 60, 'workshop', 'YOU walks over to the spool', C, [x('footstep', 0.3, -18), x('footstep', 0.8, -18)], RT],
  ['u05', 62, 'paper', 'Tangled spool, the strand snags tight, the extruder strains', C, [x('glitch', 1.4, -18)]],
  ['u06', 64, 'paper', 'Ear icon, CLICK CLICK, extruder gear slips on the filament', C, [x('tick', 1.6, -12), x('tick', 2.0, -12), x('tick', 2.4, -12), x('tick', 2.8, -12)]],
  ['u07', 66, 'paper', 'Cut-away nozzle with a clog: PARTIAL CLOG', C, [x('hit', 0.3, -16)]],
  ['u08', 67, 'paper', 'Cold pull steps: HEAT, PUSH, COOL, PULL; gunky tip comes out', C, [...POPS(4, 2.0, 0.9), x('swish', 6.0, -12)]],
  ['u09', 69, 'paper', 'Old nozzle out, new nozzle in: CHEAP', C, [x('swish', 1.0, -14), x('ding', 2.2, -14)]],
  ['u10', 70, 'paper', 'Speedometer; hot end melts at a fixed rate', C, [x('riser', 0, -18, { dur: 2 })]],
  ['u11', 72, 'paper', 'Needle in the red, output thins out: FALLS BEHIND', C, [x('glitch', 1.2, -18)]],
  ['u12', 73, 'paper', 'Wet spool with drops, a sticky note: REMEMBER THIS', C, [x('pop', 2.6, -14)]],
  // re-hook
  ['r01', 75, 'stage', 'Countdown board flips to 3; the spaghetti nest peeks in', D(0.4), [x('swish', 0, -12), x('riser', 1.4, -16, { dur: 3 })]],
  // 3 layer shift
  ['l01', 77, 'chapter', 'Chapter 3: LAYER SHIFT', FL, CH],
  ['l02', 78, 'paper', 'Tower steps sideways mid-print; a stack of books gets bumped', C, [x('hit', 1.0, -12), x('kick', 3.4, -14)]],
  ['l03', 79, 'paper', 'Checks above and below the step, WRONG PLACE arrow', C, [x('pop', 0.6, -14), x('pop', 2.0, -14), x('buzz', 3.6, -18, { dur: 0.6 })]],
  ['l04', 81, 'paper', 'Motor icon jolts: SKIP!', C, [x('glitch', 0.2, -14)]],
  ['l05', 82, 'paper', 'Step counter ticks up, one step falls out unnoticed', C, [x('counter', 0.2, -18, { dur: 3 })]],
  ['l06', 83, 'paper', 'Printer whistles happily while printing next to a ghost of where the part should be', C, [x('whistle', 0.4, -16)]],
  ['l07', 84, 'paper', 'USUAL REASONS list: belt slips on its pulley', C, [x('pop', 0.2, -14), x('swish', 2.2, -16)]],
  ['l08', 86, 'paper', 'Pulley close-up, a tiny screw backs out', C, [x('tick', 0.8, -16)]],
  ['l09', 87, 'paper', 'Speedometer in the red, motors sweat', C, [x('riser', 0, -18, { dur: 2 })]],
  ['l10', 88, 'paper', 'Nozzle crashes into a curled-up corner: BONK', C, [x('hit', 1.6, -10)]],
  ['l11', 89, 'workshop', 'Power off; a hand slowly pushes the head along each rail', C, [x('blip', 0.3, -16), x('swish', 2.0, -18)], RT],
  ['l12', 91, 'paper', 'Finger plucks a belt: TWANG; a floppy belt: FLOP', C, [x('ding', 1.2, -16), x('swish', 3.4, -16)]],
  ['l13', 93, 'paper', 'Checklist: TIGHTEN / SLOW DOWN / WATCH CORNERS; zoom on a curled corner', C, [...POPS(3, 0.3, 1.0), x('whoosh', 4.0, -14)]],
  // 2 warping
  ['w01', 95, 'chapter', 'Chapter 2: WARPING', FL, CH],
  ['w02', 96, 'paper', 'Flat plate corners lift into a potato chip', C, [x('swish', 1.0, -16)]],
  ['w03', 97, 'paper', 'Layers cool and arrows pull inward, adding up', C, [x('wind', 0.2, -22, { dur: 2 })]],
  ['w04', 99, 'paper', 'Big flat part, biggest arrows at the corners, corners give', C, [x('glitch', 2.4, -18)]],
  ['w05', 100, 'paper', 'Side by side: PLA barely curls', C, [x('pop', 1.4, -14)]],
  ['w06', 102, 'paper', 'ABS and ASA curl a lot, nylon joins them', C, [x('pop', 0.4, -14), x('pop', 3.6, -14)]],
  ['w07', 104, 'paper', 'Fingerprint smudge on the bed, soap and sponge wash it off', C, [x('swish', 2.4, -16), x('shimmer', 6.0, -16)]],
  ['w08', 106, 'paper', 'Bed thermometer: 140°F / 60°C for PLA', C, [x('tick', 0.3, -18), x('ding', 3.6, -14)]],
  ['w09', 108, 'paper', 'A brim ring prints around the part, then peels off', C, [x('pop', 0.6, -14), x('swish', 5.0, -14)]],
  ['w10', 110, 'workshop', 'An AC unit blows across the printer, a corner lifts', C, [x('wind', 0.3, -18, { dur: 4 })], RT],
  ['w11', 112, 'workshop', 'An enclosure drops over the printer, warm air glows inside', C, [x('whoosh', 0.6, -14)], RT],
  // 1 spaghetti
  ['p01', 113, 'chapter', 'Chapter 1: SPAGHETTI', FL, CH],
  ['p02', 114, 'paper', 'Part comes loose and tips over; printer: ?', C, [x('hit', 1.2, -12)]],
  ['p03', 115, 'paper', 'Nozzle keeps laying loops onto thin air, the nest grows', C, [x('hum', 0, -22, { dur: 5 })]],
  ['p04', 116, 'paper', 'A blob wraps the hot end: BIG CLEANUP', C, [x('hit', 1.6, -14)]],
  ['p05', 117, 'paper', 'Grip: weak first layer, slight warp, nozzle knocks the part loose', C, [x('kick', 5.4, -12)]],
  ['p06', 119, 'paper', 'Tall skinny part with a tiny footprint wobbles; a brim steadies it', C, [x('swish', 1.0, -16), x('ding', 5.4, -14)]],
  ['p07', 121, 'paper', 'Overhang with nothing under it turns to noodles', C, [x('glitch', 4.4, -18)]],
  ['p08', 123, 'paper', '45° guide on the overhang, supports grow underneath', C, [x('pop', 1.0, -14), x('shimmer', 2.6, -16)]],
  ['p09', 124, 'workshop', 'YOU watches the first layer with a 1-minute timer', C, [x('clock', 0.2, -20, { dur: 4 })], RT],
  ['p10', 126, 'paper', 'Camera icon spots the mess: PAUSED; spool saved', C, [x('blip', 1.4, -12), x('ding', 5.0, -14)]],
  // payoff
  ['y01', 129, 'stage', 'All seven fail icons line up in a row', D(0.4), [...POPS(7, 0.2, 0.2), x('riser', 1.8, -16, { dur: 2 })]],
  ['y02', 131, 'stage', 'Spaghetti, warping, elephant foot slide into BED & FIRST LAYER', C, [x('swish', 0.3, -14), x('swish', 1.4, -14), x('swish', 2.5, -14)]],
  ['y03', 132, 'stage', 'Layer shift follows a curled corner into the bed box', C, [x('swish', 2.6, -14)]],
  ['y04', 133, 'stage', 'Stringing and under-extrusion drop into WET FILAMENT', C, [x('swish', 0.5, -14), x('swish', 1.6, -14)]],
  ['y05', 134, 'stage', 'Ghosting sits off to the side, shaking', C, [x('buzz', 1.4, -20, { dur: 1 })]],
  ['y06', 135, 'workshop', 'Two habits: clean bed + first layer check', C, [x('pop', 3.2, -14), x('shimmer', 4.2, -16)], RT],
  ['y07', 137, 'paper', 'Sealed box with desiccant, and a dryer', C, [x('pop', 1.6, -14), x('ding', 3.6, -14)]],
  // outro
  ['o01', 138, 'workshop', 'YOU about to toss a failed part in the trash, stops', D(0.4), [x('swish', 1.0, -14)], RT],
  ['o02', 139, 'workshop', 'YOU studies the part with a magnifier, nods, lightbulb', C, [x('ding', 3.0, -14)], RT],
  ['o03', 141, 'stage', 'Seven icons, comment bubble ?, subscribe bell', C, [x('pop', 0.6, -14), x('ding', 3.0, -12)]],
];
const shots = S.map(([id, cue, set, scene, inn, sfx, amb]) => {
  const st = typeof cue === 'number' ? (cue === 0 ? 0 : SENT[cue].start - 0.12) : at(cue[0], cue[1]) - 0.12;
  return { id, start: +Math.max(0, st).toFixed(3), set, scene, in: inn, sfx: sfx || [], ...(amb ? { amb: { name: amb[0], gain: amb[1] } } : {}) };
});
for (let i = 0; i < shots.length; i++) {
  shots[i].end = i < shots.length - 1 ? shots[i + 1].start : DUR;
  if (shots[i].end <= shots[i].start) throw new Error('bad order at ' + shots[i].id);
  shots[i].line = words.filter(w => w.start >= shots[i].start - 0.01 && w.start < shots[i].end - 0.01).map(w => w.word).join(' ');
}
const T = id => shots.find(s => s.id === id).start;
const out = { title: '7 Print Fails and What Each One Is Telling You', duration: DUR,
  shots: shots.map(s => ({ id: s.id, start: s.start, end: s.end, line: s.line, scene: s.scene, set: s.set, bars: null, in: s.in, sfx: s.sfx, ...(s.amb ? { amb: s.amb } : {}), notes: '' })),
  music: [
    { start: 0, end: T('h04'), mood: 'mystery', intensity: 0.35 },
    { start: T('h04'), end: T('g01'), mood: 'wonder', intensity: 0.4 },
    { start: T('g01'), end: T('r01'), mood: 'playful', intensity: 0.42 },
    { start: T('r01'), end: T('l01'), mood: 'tension', intensity: 0.4 },
    { start: T('l01'), end: T('p01'), mood: 'playful', intensity: 0.45 },
    { start: T('p01'), end: T('y01'), mood: 'tension', intensity: 0.42 },
    { start: T('y01'), end: T('o01'), mood: 'hopeful', intensity: 0.45 },
    { start: T('o01'), end: DUR, mood: 'hopeful', intensity: 0.55 },
  ], sfx: [] };
fs.writeFileSync(path.join(dir, 'shots.json'), JSON.stringify(out, null, 1));
const d = out.shots.map(s => s.end - s.start).sort((a, b) => a - b);
console.log(`${out.shots.length} shots, median ${d[d.length >> 1].toFixed(2)} s, min ${d[0].toFixed(2)}, max ${d[d.length - 1].toFixed(2)}`);
for (const s of out.shots) console.log(s.id, s.start.toFixed(2), (s.end - s.start).toFixed(2), '|', s.line.slice(0, 90));

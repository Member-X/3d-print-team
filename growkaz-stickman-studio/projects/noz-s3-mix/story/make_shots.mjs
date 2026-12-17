// story/make_shots.mjs - sound plan for the Remotion nozzle Long (animation-studio/src/nozzle/NozLong.tsx):
// a swish on each cut (softer into footage), kick at the start, pop on the last beat. No music (as recent Longs).
// Cut times come from video-scripts/nozzle-04-vs-08/noz_cuts_s3.json (exported from NOZ_CUTS by animation-studio/cuts-noz.ts).
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const dir = path.dirname(fileURLToPath(import.meta.url)), proj = path.dirname(dir);
const words = JSON.parse(fs.readFileSync(path.join(proj, 'timeline/words.json'), 'utf8')).words;
const cfg = JSON.parse(fs.readFileSync(path.join(proj, 'config.json'), 'utf8')); const DUR = cfg.duration;
const cuts = JSON.parse(fs.readFileSync('H:/ClaudeStuff/3d-print-team/video-scripts/nozzle-04-vs-08/noz_cuts_s3.json', 'utf8'));
const x = (name, at = 0, gain = -14) => ({ at, name, gain });
const shots = cuts.map(([s, kind], k) => ({ id: 'c' + String(k + 1).padStart(3, '0'), start: s, end: k < cuts.length - 1 ? cuts[k + 1][0] : DUR,
  sfx: k === 0 ? [x('kick', 0.15, -14)] : k === cuts.length - 1 ? [x('swish', 0, -14), x('pop', 0.5, -13)] : kind === 'beat' ? [x('swish', 0, -13), x('pop', 0.4, -17)] : [x('swish', 0, -17)] }));
for (const s of shots) s.line = words.filter((w) => w.start >= s.start - 0.01 && w.start < s.end - 0.01).map((w) => w.word).join(' ');
const out = { title: cfg.title, duration: DUR, shots: shots.map((s) => ({ id: s.id, start: s.start, end: s.end, line: s.line, scene: '', set: 'paper', bars: null, in: { type: 'cut' }, sfx: s.sfx, notes: '' })), music: [], sfx: [] };
fs.writeFileSync(path.join(dir, 'shots.json'), JSON.stringify(out, null, 1));
console.log(`${out.shots.length} cuts`);



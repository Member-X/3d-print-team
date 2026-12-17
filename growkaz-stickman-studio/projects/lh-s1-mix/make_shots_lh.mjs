// story/make_shots.mjs - sound plan for one moon lamp Short (shared by lamp-s1/s2/s3-mix). Cuts = beat starts in LampShorts.tsx.
// Usage: node make_shots.mjs <project dir> <S1|S2|S3>
import fs from 'fs'; import path from 'path';
const proj = process.argv[2], key = process.argv[3];
const words = JSON.parse(fs.readFileSync(path.join(proj, 'timeline/words.json'), 'utf8')).words;
const sents = JSON.parse(fs.readFileSync(path.join(proj, 'timeline/sentences.json'), 'utf8'));
const cfg = JSON.parse(fs.readFileSync(path.join(proj, 'config.json'), 'utf8')); const DUR = cfg.duration;
const tsx = fs.readFileSync('H:/ClaudeStuff/3d-print-team/animation-studio/src/layerheight/LHShorts.tsx', 'utf8');
const block = tsx.split(`const ${key}: BeatDef[] = [`)[1].split('\n];')[0];
const idx = [...block.matchAll(/^\s*\[(\d+), /gm)].map((m) => +m[1]);
const starts = idx.map((i) => (i === 0 ? 0 : Math.max(0, sents[i].start - 0.1)));
const x = (name, at = 0, gain = -14) => ({ at, name, gain });
const shots = starts.map((s, k) => ({ id: 'b' + String(k + 1).padStart(3, '0'), start: +s.toFixed(3), end: k < starts.length - 1 ? +starts[k + 1].toFixed(3) : DUR,
  sfx: k === 0 ? [x('kick', 0.2, -14)] : k === starts.length - 1 ? [x('pop', 0.2, -13)] : [x('swish', 0, -15)] }));
for (const s of shots) s.line = words.filter((w) => w.start >= s.start - 0.01 && w.start < s.end - 0.01).map((w) => w.word).join(' ');
const out = { title: cfg.title, duration: DUR, shots: shots.map((s) => ({ id: s.id, start: s.start, end: s.end, line: s.line, scene: '', set: 'paper', bars: null, in: { type: 'cut' }, sfx: s.sfx, notes: '' })),
  music: [{ start: 0, end: DUR, mood: 'playful', intensity: 0.36 }], sfx: [] };
fs.mkdirSync(path.join(proj, 'story'), { recursive: true });
fs.writeFileSync(path.join(proj, 'story', 'shots.json'), JSON.stringify(out, null, 1));
console.log(`${key}: ${out.shots.length} cuts`);

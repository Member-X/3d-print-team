// writes story/shots.json for orn-s1/s2/s3-mix: swish on each beat, kick at start, pop on the like/share beat. No music.
import fs from 'fs';
const cuts = JSON.parse(fs.readFileSync('H:/ClaudeStuff/3d-print-team/video-scripts/name-ornament/orn_short_cuts.json', 'utf8'));
for (const [k, proj] of [['S1', 'orn-s1-mix'], ['S2', 'orn-s2-mix'], ['S3', 'orn-s3-mix']]) {
  const P = 'projects/' + proj + '/'; const cfg = JSON.parse(fs.readFileSync(P + 'config.json', 'utf8')); const c = cuts[k];
  const x = (name, at = 0, gain = -14) => ({ at, name, gain });
  const shots = c.map((s, i) => ({ id: 'b' + String(i + 1).padStart(2, '0'), start: +s.toFixed(3), end: i < c.length - 1 ? +c[i + 1].toFixed(3) : cfg.duration, line: '', scene: '', set: 'paper', bars: null, in: { type: 'cut' }, notes: '',
    sfx: i === 0 ? [x('kick', 0.1, -14)] : i === c.length - 1 ? [x('swish', 0, -14), x('pop', 0.3, -13)] : [x('swish', 0, -16)] }));
  fs.mkdirSync(P + 'story', { recursive: true });
  fs.writeFileSync(P + 'story/shots.json', JSON.stringify({ title: cfg.title, duration: cfg.duration, shots, music: [], sfx: [] }, null, 1));
  console.log(proj, shots.length);
}

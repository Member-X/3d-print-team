// Veterans.tsx — "Veterans Day vs Memorial Day: Which Is Which?" (Long, 16:9), 2D motion graphics.
// One beat per sentence group; each beat starts 0.1 s before its first sentence (timings from timeline.ts).
import React from 'react';
import { AbsoluteFill, Sequence, Audio, staticFile, useVideoConfig } from 'remotion';
import { useFonts } from '../scenes/MotionSample';
import { SENT, DURATION } from './timeline';
import { C, useT, ease, inout, pop, lerp, H1, Sub, Pill, Label, Big, Bg, Layer, Chapter, Check, Cross, QMark } from '../adaptive/kit';
import { TX, Cal, ClockAt, Flag, Pole, Poppy, Stone, Tree, RailCar, Card, TLine, Icon } from './vkit';

const TOTAL = 10;
const o = (i: number, b: number) => SENT[i][0] - SENT[b][0]; // seconds from beat start (beat b) to sentence i
const NAVY = '#27447f';

const Pages = (t: number, hi = [0, 0, 0], y = 640, k0 = 0.2) => (
  <Layer>
    <Cal x={460} y={y} top="NOVEMBER" big="11" sub="VETERANS DAY" color={C.orange} k={pop(t, k0)} hi={hi[0]} />
    <Cal x={960} y={y} top="MAY" big="MON" sub="MEMORIAL DAY" color={C.teal} k={pop(t, k0 + 0.25)} hi={hi[1]} bigSize={110} />
    <Cal x={1460} y={y} top="MAY" big="SAT" sub="ARMED FORCES DAY" color={C.blue} k={pop(t, k0 + 0.5)} hi={hi[2]} bigSize={110} />
  </Layer>
);

type BeatDef = [number, (t: number) => React.ReactNode];
const B: BeatDef[] = [
  // ---------- HOOK / SETUP ----------
  [0, (t) => <><Bg /><H1 text="THREE DAYS. ONE MIX-UP." />{Pages(t)}</>],
  [1, (t) => <><Bg /><H1 text="ONE: PEOPLE WHO SERVED" size={76} />{Pages(t, [ease(t, 0.2, 0.4), 0, 0], 640, -5)}</>],
  [2, (t) => <><Bg /><H1 text="TWO: DIED WHILE SERVING" size={76} />{Pages(t, [0, ease(t, 0.2, 0.4), 0], 640, -5)}</>],
  [3, (t) => <><Bg /><H1 text="THREE: SERVING RIGHT NOW" size={76} />{Pages(t, [0, 0, ease(t, 0.2, 0.4)], 640, -5)}</>],
  [4, (t) => <><Bg panel /><H1 text="ONE WAS MOVED" color={C.orange} /><Layer>
    <Cal x={640} y={650} w={340} top="NOVEMBER" big="11" color={C.orange} k={pop(t, 0.3)} />
    <Cal x={1280} y={650} w={340} top="OCTOBER" big="MON" color={C.dim} k={pop(t, 4.0)} />
    <path d="M 830 640 L 1090 640" stroke={C.yellow} strokeWidth={10} strokeDasharray="18 14" opacity={ease(t, 3.4)} /><polygon points="1090,610 1140,640 1090,670" fill={C.yellow} opacity={ease(t, 3.6)} />
    <path d="M 1280 860 Q 960 960 640 860" stroke={C.green} strokeWidth={10} fill="none" opacity={ease(t, 6.4)} /><polygon points="660,830 620,862 676,884" fill={C.green} opacity={ease(t, 6.6)} />
  </Layer></>],
  [5, (t) => <><Bg /><Big lines={[{ text: 'WHAT THE REASON', size: 90 }, { text: 'TELLS US', size: 90, color: C.yellow }]} y={300} /><Layer><QMark x={1500} y={520} s={0.9} k={pop(t, 1.0)} /></Layer></>],
  [6, (t) => <><Bg /><H1 text="IN THIS VIDEO" />{['WHICH DAY IS WHICH', 'WHERE EACH ONE CAME FROM', 'AN EASY WAY TO KEEP THEM STRAIGHT'].map((s, i) => <Pill key={s} text={s} x={160} y={330 + i * 120} t0={0.8 + i * 1.6} bg={[C.orange, C.teal, C.yellow][i]} />)}</>],
  [7, (t) => <><Bg panel /><Layer><Card x={960} y={560} w={1100} h={380} title="WHY WAS VETERANS DAY MOVED?" accent={C.yellow} k={pop(t, 0.3)} sub={'and why is it back in November?'} /></Layer></>],
  [9, (t) => <><Bg /><H1 text="A NOTE FIRST" /><Pill text="PLAIN" x={300} y={500} t0={o(10, 9) + 1.0} bg={C.teal} size={54} /><Pill text="RESPECTFUL" x={640} y={500} t0={o(10, 9) + 2.0} bg={C.orange} size={54} /><Pill text="WHAT THE RECORDS SHOW" x={300} y={640} t0={o(10, 9) + 3.2} bg={C.yellow} size={54} /><Layer><Flag x={1500} y={640} w={380} k={pop(t, 0.6)} /></Layer></>],
  // ---------- CH1 THE QUICK ANSWER ----------
  [11, () => <Chapter n={1} total={TOTAL} title={'THE QUICK\nANSWER'} icon={<g transform="translate(0 0) scale(0.55)"><Cal x={0} y={0} top="NOV" big="11" color={C.orange} /></g>} />],
  [12, (t) => <><Bg /><H1 text="VETERANS DAY" color={C.orange} /><Layer><Cal x={560} y={640} w={440} top="NOVEMBER" big="11" color={C.orange} k={pop(t, 0.3)} /></Layer><Pill text="EVERYONE WHO SERVED" x={900} y={560} t0={o(13, 12) + 0.2} bg={C.orange} size={50} /><Pill text="THANK THOSE STILL WITH US" x={900} y={680} t0={o(13, 12) + 4.0} bg={C.yellow} size={44} /></>],
  [14, (t) => <><Bg panel /><H1 text="NOVEMBER 11 ON A WEEKEND?" size={74} /><Layer><Cal x={560} y={650} w={340} top="NOV" big="11" sub="Sat or Sun" color={C.orange} k={pop(t, 0.3)} /></Layer><Pill text="FEDERAL DAY OFF: FRIDAY OR MONDAY" x={800} y={520} t0={1.4} bg={C.teal} size={44} /><Pill text="THE OBSERVANCE STAYS ON THE 11TH" x={800} y={650} t0={4.8} bg={C.yellow} size={44} /></>],
  [15, (t) => <><Bg /><H1 text="MEMORIAL DAY" color={C.teal} /><Layer><Cal x={560} y={640} w={440} top="MAY" big="MON" sub="last Monday" color={C.teal} k={pop(t, 0.3)} bigSize={150} /></Layer><Pill text="DIED WHILE SERVING" x={900} y={600} t0={o(16, 15) + 0.2} bg={C.teal} size={54} /></>],
  [17, (t) => <><Bg /><H1 text="ARMED FORCES DAY" color={C.blue} /><Layer><Cal x={560} y={640} w={440} top="MAY" big="SAT" sub="third Saturday" color={C.blue} k={pop(t, 0.3)} bigSize={150} /></Layer><Pill text="SERVING RIGHT NOW" x={900} y={560} t0={1.6} bg={C.blue} fg={C.ink} size={54} /><Pill text="EVERY BRANCH" x={900} y={690} t0={5.6} bg={C.panel2} fg={C.ink} size={50} /></>],
  [18, (t) => <><Bg panel /><H1 text="AN EASY WAY TO REMEMBER" size={78} /><Pill text="VETERANS DAY = THANK" x={560} y={440} t0={0.4} bg={C.orange} size={60} /><Pill text="MEMORIAL DAY = REMEMBER" x={560} y={600} t0={o(19, 18) + 0.2} bg={C.teal} size={60} /><Pill text="ARMED FORCES DAY = SALUTE" x={560} y={760} t0={o(20, 18) + 0.2} bg={C.blue} fg={C.ink} size={60} /></>],
  [21, (t) => <><Bg /><H1 text="ONE MORE DIFFERENCE" /><Layer>
    <Card x={370} y={650} w={520} h={360} title="VETERANS DAY" accent={C.orange} k={pop(t, 0.3)} stamp="FEDERAL HOLIDAY" stampK={pop(t, o(22, 21) + 0.8)} />
    <Card x={960} y={650} w={520} h={360} title="MEMORIAL DAY" accent={C.teal} k={pop(t, 0.5)} stamp="FEDERAL HOLIDAY" stampK={pop(t, o(22, 21) + 1.6)} />
    <Card x={1550} y={650} w={520} h={360} title="ARMED FORCES" sub={'a Saturday'} accent={C.blue} k={pop(t, 0.7)} stamp="NOT A FEDERAL HOLIDAY" stampColor={C.red} stampK={pop(t, o(23, 21) + 0.6)} />
  </Layer></>],
  // ---------- CH2 NOVEMBER 11, 1918 ----------
  [25, () => <Chapter n={2} total={TOTAL} title={'NOVEMBER 11,\n1918'} icon={<ClockAt x={0} y={0} r={150} h={11} m={0} />} />],
  [26, (t) => <><Bg /><H1 text="WORLD WAR ONE" /><Sub text="more than four years of fighting" /><Layer><Card x={600} y={640} w={560} h={300} title="GERMANY" accent={C.red} k={pop(t, 1.2)} /><Card x={1320} y={640} w={560} h={300} title="THE ALLIES" accent={C.teal} k={pop(t, 1.8)} /><TX x={960} y={660} size={90} fill={C.yellow} k={pop(t, 2.6)}>VS</TX></Layer><Pill text="THEY AGREE TO STOP" x={960} y={900} anchor="center" t0={3.4} bg={C.yellow} size={48} /></>],
  [27, (t) => <><Bg panel /><H1 text="THE ARMISTICE" color={C.orange} /><Sub text="early hours · November 11, 1918" /><Layer>{[140, 380, 1500, 1740].map((x, i) => <Tree key={x} x={x} y={900} s={1 + (i % 2) * 0.15} />)}<RailCar x={960} y={780} s={1.3} k={pop(t, 0.8)} /></Layer><Pill text="A RAILWAY CAR IN A FRENCH FOREST" x={960} y={930} anchor="center" t0={4.5} bg={C.yellow} size={44} /></>],
  [28, (t) => <><Bg /><H1 text="IT TOOK EFFECT AT 11 A.M." /><Layer><ClockAt x={960} y={650} r={240} h={lerp(10, 11, inout(t, 0.4, 2.2)) > 10.999 ? 11 : 10} m={t < 2.6 ? lerp(40, 59.9, inout(t, 0.4, 2.2)) : 0} k={pop(t, 0.2)} /></Layer></>],
  [29, (t) => <><Bg /><H1 text="THE ELEVENTH HOUR" size={84} />{['11TH HOUR', '11TH DAY', '11TH MONTH'].map((s, i) => <Pill key={s} text={s} x={380 + i * 480} y={560} anchor="center" t0={0.9 + i * 1.1} bg={[C.yellow, C.orange, C.teal][i]} size={56} />)}<Layer><ClockAt x={960} y={850} r={110} h={11} m={0} k={pop(t, 4.2)} /></Layer></>],
  [30, (t) => <><Bg panel /><H1 text="A CEASEFIRE, NOT A PEACE TREATY" size={74} /><Layer><Card x={600} y={640} w={640} h={320} title="ARMISTICE" sub={'stop the fighting'} accent={C.teal} k={pop(t, 0.5)} /><Card x={1320} y={640} w={640} h={320} title="PEACE TREATY" sub={'the formal peace'} accent={C.orange} k={pop(t, 1.5)} /></Layer></>],
  [31, (t) => <><Bg /><H1 text="THE TREATY OF VERSAILLES" size={78} /><Layer><TLine t={t} y={620} x0={300} x1={1620} ev={[{ at: 0.6, label: 'JUNE 1919', sub: 'signed', color: C.orange }, { at: o(32, 31) + 0.2, label: 'JANUARY 1920', sub: 'took effect', color: C.teal }, { at: o(32, 31) + 2.6, label: 'USA', sub: 'separate peace', color: C.blue }]} /></Layer></>],
  [33, (t) => <><Bg panel /><H1 text="FIGHTING CONTINUED" color={C.orange} /><Sub text="on the Western Front, until 11 a.m." /><Layer>
    <rect x={260} y={600} width={1400} height={26} rx={13} fill={C.dim} /><rect x={260} y={600} width={1400 * ease(t, 1.0, 6)} height={26} rx={13} fill={C.orange} />
    <TX x={260} y={690} size={44} anchor="middle" fill={C.ink} k={ease(t, 0.8)}>SIGNED · ~5 A.M.</TX><TX x={1660} y={690} size={44} fill={C.yellow} k={ease(t, 5.6)}>11:00</TX>
  </Layer></>],
  [35, (t) => <><Bg /><H1 text="THE LAST AMERICAN KILLED" size={78} /><Layer>
    <rect x={260} y={560} width={1400} height={26} rx={13} fill={C.dim} /><rect x={260} y={560} width={1400 * 0.983} height={26} rx={13} fill={C.orange} />
    <circle cx={260 + 1400 * 0.983} cy={573} r={24} fill={C.red} opacity={pop(t, 1.4)} /><TX x={260 + 1400 * 0.983 - 40} y={500} size={58} fill={C.ink} anchor="end" k={pop(t, 1.6)}>HENRY GUNTHER · 10:59</TX>
    <TX x={1660} y={660} size={44} fill={C.yellow} anchor="end" k={ease(t, o(36, 35))}>11:00 · ONE MINUTE LATER</TX>
  </Layer><Sub text="from Baltimore" y={240} t0={0.6} /></>],
  [37, (t) => <><Bg panel /><H1 text="ESTIMATED CASUALTIES, NOV 11" size={70} /><Sub text="killed, wounded or missing · all sides" y={225} /><Layer><TX x={960} y={640} size={230} fill={C.yellow} k={pop(t, 1.0)}>~11,000</TX></Layer><Label text="historian Joseph Persico's estimate" x={960} y={760} t0={2.6} size={44} color={C.ink} /></>],
  [38, (t) => <><Bg /><H1 text="1919 · THE FIRST ANNIVERSARY" size={74} /><Layer><ClockAt x={620} y={680} r={190} h={11} m={0} k={pop(t, 0.5)} /></Layer>{['PARADES', 'PUBLIC MEETINGS', 'A PAUSE AT 11 A.M.'].map((s, i) => <Pill key={s} text={s} x={940} y={520 + i * 120} t0={2.0 + i * 2.0} bg={[C.orange, C.teal, C.yellow][i]} size={52} />)}</>],
  // ---------- CH3 ARMISTICE DAY TO VETERANS DAY ----------
  [39, () => <Chapter n={3} total={TOTAL} title={'ARMISTICE DAY\nTO VETERANS DAY'} icon={<g><text fontFamily="Fredoka" fontWeight={700} fontSize={90} fill={C.ink} textAnchor="middle" y={30}>1954</text></g>} />],
  [40, (t) => <><Bg /><H1 text="1921 · THE UNKNOWN SOLDIER" size={78} /><Layer><Stone x={560} y={800} k={pop(t, 0.5) * 2.6} /></Layer><Pill text="BURIED AT ARLINGTON, NOV 11" x={800} y={500} t0={1.2} bg={C.teal} size={46} /><Pill text="NATIONAL OBSERVANCE STILL HELD THERE" x={800} y={620} t0={o(41, 40) + 0.3} bg={C.yellow} size={40} /><Pill text="WREATH-LAYING AT 11 A.M." x={800} y={740} t0={o(41, 40) + 4.0} bg={C.orange} size={46} /></>],
  [42, (t) => <><Bg panel /><H1 text="MAKING IT OFFICIAL" /><Layer><TLine t={t} y={600} x0={420} x1={1500} ev={[{ at: 0.6, label: '1926', sub: 'presidents asked to mark it yearly', color: C.teal }, { at: o(43, 42) + 0.2, label: '1938', sub: 'legal holiday for world peace', color: C.orange }]} size={64} /></Layer></>],
  [44, (t) => <><Bg /><H1 text="PARADES AND CEREMONIES" size={78} /><Layer><TX x={960} y={600} size={96} fill={C.yellow} k={pop(t, o(45, 44) + 0.3)}>AMERICA'S PARADE</TX><TX x={960} y={700} size={50} fill={C.ink} w={600} k={pop(t, o(45, 44) + 1.4)}>New York City · since 1919</TX>{[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${lerp(-100, 2000, ((t * 0.12 + i * 0.2) % 1))} 900)`}><circle r={26} cy={-70} fill={C.sub} /><rect x={-24} y={-44} width={48} height={90} rx={14} fill={[C.orange, C.teal, C.yellow, C.blue, C.red][i]} /></g>)}</Layer></>],
  [46, (t) => <><Bg panel /><H1 text="MORE WARS, MORE VETERANS" size={78} />{['WORLD WAR TWO', 'THE KOREAN WAR'].map((s, i) => <Pill key={s} text={s} x={160} y={400 + i * 120} t0={0.5 + i * 1.8} bg={[C.orange, C.teal][i]} size={54} />)}<Pill text="ARMISTICE DAY BELONGS TO MORE THAN ONE WAR" x={160} y={700} t0={o(47, 46) + 0.4} bg={C.yellow} size={44} /></>],
  [48, (t) => <><Bg /><H1 text="1954 · A NEW NAME" /><Pill text="CONGRESS CHANGES THE NAME" x={160} y={420} t0={0.6} bg={C.teal} size={50} /><Pill text="EISENHOWER SIGNS IT" x={160} y={540} t0={o(49, 48) + 0.4} bg={C.orange} size={50} /><Pill text="HE COMMANDED ALLIED FORCES IN EUROPE, WWII" x={160} y={650} t0={o(49, 48) + 3.4} bg={C.panel2} fg={C.ink} size={38} /></>],
  [50, (t) => <><Bg panel /><Layer>
    <TX x={960} y={430} size={150} fill={C.red} k={1 - ease(t, 0.8, 0.5)}>ARMISTICE DAY</TX>
    <TX x={960} y={600} size={150} fill={C.orange} k={pop(t, 1.0, 0.6)}>VETERANS DAY</TX>
    {['WWI', 'WWII', 'KOREA', 'VIETNAM', 'GULF WAR', 'IRAQ', 'AFGHANISTAN'].map((s, i) => { const row = i < 4 ? 0 : 1, n = row ? 3 : 4, j = row ? i - 4 : i, cx = 960 + (j - (n - 1) / 2) * 340; return <g key={s} opacity={pop(t, o(51, 50) + i * 0.3)}><rect x={cx - 150} y={700 + row * 120} width={300} height={96} rx={24} fill={C.panel2} /><TX x={cx} y={767 + row * 120} size={s.length > 8 ? 40 : 48}>{s}</TX></g>; })}
  </Layer></>],
  [52, (t) => <><Bg /><H1 text="ONE SMALL DETAIL" /><Layer>
    <TX x={960} y={560} size={140} fill={C.ink} k={ease(t, 0.8)}>Veteran's Day</TX>
    <line x1={650} y1={470} x2={1280} y2={470} stroke={C.red} strokeWidth={0} />
    <circle cx={1005} cy={470} r={46 * (1 - ease(t, 2.4, 0.5)) } fill="none" stroke={C.red} strokeWidth={8} />
    <TX x={960} y={780} size={150} fill={C.green} k={pop(t, 3.4, 0.6)}>Veterans Day</TX>
  </Layer><Pill text="A DAY FOR HONORING ALL VETERANS" x={960} y={920} anchor="center" t0={o(54, 52) + 0.5} bg={C.yellow} size={46} /></>],
  // ---------- CH4 MEMORIAL DAY ----------
  [55, () => <Chapter n={4} total={TOTAL} title={'MEMORIAL DAY'} icon={<g transform="translate(0 70)"><Stone x={-80} y={0} flower k={1.4} /><Stone x={80} y={0} flag k={1.4} /></g>} />],
  [56, (t) => <><Bg /><H1 text="THE CIVIL WAR" /><Layer><TX x={960} y={620} size={150} fill={C.red} k={pop(t, 1.0)}>600,000+</TX><TX x={960} y={720} size={52} fill={C.ink} w={600} k={ease(t, 2.0)}>at least, lives lost · the most of any American war</TX>{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <Stone key={i} x={260 + i * 200} y={930} k={ease(t, 3.6 + i * 0.25)} />)}</Layer></>],
  [57, (t) => <><Bg panel /><H1 text="MAY 1868" /><Sub text="General John Logan, leader of a Union veterans group" /><Pill text="DECORATE SOLDIERS' GRAVES WITH FLOWERS" x={160} y={500} t0={2.4} bg={C.teal} size={48} /><Layer>{[0, 1, 2, 3, 4].map((i) => <Stone key={i} x={420 + i * 270} y={900} k={ease(t, 3.4 + i * 0.3)} flower={t > 5 + i * 0.3} />)}</Layer></>],
  [58, (t) => <><Bg /><H1 text="MAY 30, 1868" /><Pill text="FIRST NATIONAL OBSERVANCE" x={160} y={380} t0={0.8} bg={C.yellow} size={54} /><Pill text="INCLUDING ARLINGTON NATIONAL CEMETERY" x={160} y={500} t0={2.6} bg={C.teal} size={46} /><Layer><Flag x={1450} y={760} w={380} k={pop(t, 1.2)} /></Layer></>],
  [59, (t) => <><Bg panel /><H1 text="DECORATION" center y={280} size={140} color={C.yellow} /><H1 text="DAY" center y={450} size={140} color={C.orange} t0={0.3} /><Layer><Poppy x={1560} y={640} s={1.6} k={pop(t, 0.6)} /></Layer></>],
  [60, (t) => <><Bg /><H1 text="ALL AMERICAN WARS" /><Layer><TX x={560} y={620} size={90} fill={C.sub} k={1 - ease(t, 3.4, 0.5)}>Decoration Day</TX><TX x={1160} y={620} size={110} fill={C.teal} k={pop(t, 3.8, 0.6)}>Memorial Day</TX></Layer><Pill text="REMEMBERS THOSE WHO DIED IN EVERY WAR" x={960} y={820} anchor="center" t0={0.6} bg={C.panel2} fg={C.ink} size={46} /></>],
  [61, (t) => <><Bg panel /><H1 text="1971 · MOVED TO A MONDAY" size={74} /><Layer><Cal x={640} y={650} w={340} top="MAY" big="30" color={C.dim} k={pop(t, 0.4)} /><path d="M 840 650 L 1040 650" stroke={C.yellow} strokeWidth={10} strokeDasharray="18 14" /><polygon points="1040,620 1090,650 1040,680" fill={C.yellow} /><Cal x={1280} y={650} w={340} top="MAY" big="MON" sub="last Monday" color={C.teal} k={pop(t, 2.2)} bigSize={100} /></Layer></>],
  [63, (t) => <><Bg /><H1 text="MEMORIAL DAY TRADITIONS" size={76} /><Layer>{Array.from({ length: 5 }).map((_, r) => Array.from({ length: 12 }).map((__, c) => <Stone key={`${r}${c}`} x={170 + c * 140} y={620 + r * 86} k={ease(t, 1.6 + (c + r * 2) * 0.05, 0.3) * 0.62} flag />))}</Layer><Pill text="HUNDREDS OF THOUSANDS OF SMALL FLAGS · THE OLD GUARD" x={960} y={450} anchor="center" t0={o(64, 63) + 0.4} bg={C.yellow} size={42} /></>],
  [65, (t) => <><Bg panel /><H1 text="FLAGS AT HALF-STAFF" /><Layer>{(() => { const up = inout(t, 3.6, 2.4); return <Pole x={640} top={300} bottom={960} flagY={lerp(540, 380, up)} w={300} />; })()}</Layer><Pill text="UNTIL NOON" x={1100} y={520} t0={1.0} bg={C.teal} size={54} /><Pill text="THEN RAISED TO THE TOP" x={1100} y={640} t0={3.4} bg={C.yellow} size={50} /></>],
  [66, (t) => <><Bg /><H1 text="A NATIONAL MOMENT OF REMEMBRANCE" size={70} /><Layer><ClockAt x={620} y={680} r={200} h={3} m={0} k={pop(t, 0.5)} color={C.teal} /></Layer><Pill text="3 P.M. LOCAL TIME" x={960} y={560} t0={2.0} bg={C.teal} size={54} /><Pill text="PAUSE FOR ONE MINUTE" x={960} y={690} t0={4.2} bg={C.yellow} size={54} /><Pill text="SINCE THE YEAR 2000" x={960} y={820} t0={6.0} bg={C.panel2} fg={C.ink} size={44} /></>],
  // ---------- CH5 ARMED FORCES DAY ----------
  [67, () => <Chapter n={5} total={TOTAL} title={'ARMED FORCES\nDAY'} icon={<g><circle r={120} fill={C.blue} /><text fontFamily="Fredoka" fontWeight={700} fontSize={64} fill={C.ink} textAnchor="middle" y={22}>1950</text></g>} />],
  [68, (t) => <><Bg /><H1 text="ONE DEFENSE DEPARTMENT" size={78} /><Sub text="late 1940s · each service had its own celebration" /><Layer>{['ARMY', 'NAVY', 'MARINE CORPS', 'AIR FORCE'].map((s, i) => <Card key={s} x={340 + i * 414} y={680} w={380} h={240} title={s} accent={[C.green, C.blue, C.red, C.teal][i]} k={pop(t, 2.0 + i * 0.9)} />)}</Layer></>],
  [69, (t) => <><Bg panel /><H1 text="1949 · ONE JOINT DAY" /><Layer><Card x={960} y={600} w={1000} h={340} title="ARMED FORCES DAY" accent={C.blue} k={pop(t, 0.5)} sub={'announced by the Secretary of Defense'} /></Layer></>],
  [70, (t) => <><Bg /><H1 text="MAY 1950 · THE FIRST ONE" /><Layer><Cal x={620} y={650} w={400} top="MAY" big="SAT" sub="third Saturday" color={C.blue} k={pop(t, 0.5)} bigSize={130} /></Layer><Pill text="HELD EVERY YEAR SINCE" x={960} y={600} t0={o(71, 70) + 0.4} bg={C.blue} fg={C.ink} size={50} /></>],
  [72, (t) => <><Bg panel /><H1 text="SERVING RIGHT NOW" /><Layer>{['ACTIVE DUTY', 'NATIONAL GUARD', 'RESERVE'].map((s, i) => <g key={s} opacity={pop(t, 1.4 + i * 1.2)}><rect x={260 + i * 500} y={520} width={440} height={170} rx={30} fill={C.panel2} stroke={C.blue} strokeWidth={6} /><TX x={480 + i * 500} y={625} size={50}>{s}</TX></g>)}</Layer></>],
  [73, (t) => <><Bg /><H1 text="NOT A FEDERAL HOLIDAY" color={C.red} /><Layer><Cross x={500} y={620} s={2} k={pop(t, 0.5)} /></Layer><Pill text="NO EXTRA FEDERAL DAY OFF" x={700} y={600} t0={1.4} bg={C.panel2} fg={C.ink} size={52} /></>],
  [74, (t) => <><Bg panel /><H1 text="MARKED WITH EVENTS" /><Layer><Icon kind="gate" x={560} y={650} s={1.6} k={pop(t, 0.5)} /><Icon kind="hall" x={1260} y={650} s={1.6} k={pop(t, 1.4)} /></Layer><Label text="bases" x={560} y={860} t0={0.8} size={46} color={C.ink} /><Label text="communities" x={1260} y={860} t0={1.7} size={46} color={C.ink} /></>],
  // ---------- CH6 THE HOLIDAY THAT WAS MOVED ----------
  [75, () => <Chapter n={6} total={TOTAL} title={'THE HOLIDAY\nTHAT WAS MOVED'} icon={<g><Cal x={0} y={0} w={240} top="NOV" big="11" color={C.orange} /></g>} />],
  [76, (t) => <><Bg /><H1 text="1968 · A NEW LAW" /><Pill text="MORE THREE-DAY WEEKENDS" x={160} y={420} t0={1.2} bg={C.teal} size={54} /><Pill text="HOLIDAYS SLIDE ONTO MONDAYS" x={160} y={540} t0={4.0} bg={C.yellow} size={54} /></>],
  [77, (t) => <><Bg panel /><H1 text="WHY SUPPORTERS WANTED IT" size={74} />{['TRAVEL', 'BUSINESS', 'TIME OFF'].map((s, i) => <Pill key={s} text={s} x={420 + i * 400} y={560} anchor="center" t0={0.8 + i * 1.3} bg={[C.teal, C.orange, C.yellow][i]} size={56} />)}</>],
  [78, (t) => <><Bg /><H1 text="WHICH HOLIDAYS MOVED?" size={78} />{['MEMORIAL DAY', "WASHINGTON'S BIRTHDAY", 'COLUMBUS DAY', 'VETERANS DAY'].map((s, i) => <Pill key={s} text={`${s}  →  MONDAY`} x={200} y={380 + i * 125} t0={[0.3, o(79, 78), o(80, 78), o(81, 78)][i]} bg={[C.teal, C.blue, C.orange, C.yellow][i]} fg={i === 1 ? C.ink : C.bg} size={52} />)}</>],
  [81, (t) => <><Bg panel /><H1 text="VETERANS DAY · 1971" /><Layer><Cal x={620} y={650} w={340} top="NOV" big="11" color={C.dim} k={1} /><path d="M 820 650 L 1020 650" stroke={C.yellow} strokeWidth={10} strokeDasharray="18 14" /><polygon points="1020,620 1070,650 1020,680" fill={C.yellow} /><Cal x={1260} y={650} w={340} top="OCTOBER" big="MON" sub="fourth Monday" color={C.orange} k={pop(t, 0.8)} bigSize={100} /></Layer></>],
  [82, (t) => <><Bg /><H1 text="IT DIDN'T GO OVER WELL" size={80} /><Layer><Cross x={400} y={600} s={1.6} k={pop(t, 0.6)} /></Layer><Pill text="THE DATE CARRIED THE MEANING" x={620} y={580} t0={o(83, 82) + 0.3} bg={C.yellow} size={54} /></>],
  [84, (t) => <><Bg panel /><H1 text="THE DAY THE GUNS STOPPED" size={76} /><Sub text="on the Western Front · 1918" /><Layer><ClockAt x={520} y={700} r={170} h={11} m={0} /></Layer><Pill text="NOT JUST ANY MONDAY IN THE FALL" x={820} y={680} t0={2.4} bg={C.orange} size={50} /></>],
  [85, (t) => <><Bg /><H1 text="TWO DATES, ONE CONFUSION" size={78} /><Layer><Cal x={620} y={650} w={340} top="NOV" big="11" sub="many states" color={C.orange} k={pop(t, 0.6)} /><Cal x={1300} y={650} w={340} top="OCT" big="MON" sub="federal" color={C.dim} k={pop(t, 1.4)} /><TX x={960} y={670} size={110} fill={C.red} k={pop(t, 2.4)}>?</TX></Layer></>],
  [86, (t) => <><Bg panel /><H1 text="BACK TO NOVEMBER 11" /><Layer><TLine t={t} y={600} x0={460} x1={1460} ev={[{ at: 0.6, label: '1975', sub: 'President Ford signs it', color: C.teal }, { at: o(88, 86) - 0.2, label: '1978', sub: 'back on Nov 11', color: C.orange }]} size={72} /></Layer></>],
  [87, (t) => <><Bg /><H1 text="THE OTHERS STAYED PUT" /><Layer><Cal x={560} y={650} w={300} top="MAY" big="MON" sub="Memorial Day" color={C.teal} k={pop(t, 0.4)} bigSize={90} /><Cal x={960} y={650} w={300} top="FEB" big="MON" sub="Washington's B-day" color={C.blue} k={pop(t, 0.9)} bigSize={90} /><Cal x={1360} y={650} w={300} top="OCT" big="MON" sub="Columbus Day" color={C.orange} k={pop(t, 1.4)} bigSize={90} /></Layer></>],
  [88, (t) => <><Bg panel /><Layer><Cal x={960} y={600} w={500} top="NOVEMBER" big="11" color={C.orange} k={pop(t, 0.3)} /><Check x={1360} y={420} s={1.6} k={pop(t, 1.4)} /></Layer></>],
  // ---------- CH7 REMEMBRANCE DAY ABROAD ----------
  [89, () => <Chapter n={7} total={TOTAL} title={'REMEMBRANCE\nDAY ABROAD'} icon={<Poppy x={0} y={-30} s={1.2} />} />],
  [90, (t) => <><Bg /><H1 text="NOT ONLY AN AMERICAN DATE" size={76} />{['UNITED KINGDOM', 'CANADA', 'AUSTRALIA'].map((s, i) => <Pill key={s} text={s} x={480 + i * 480} y={540} anchor="center" t0={1.4 + i * 1.0} bg={[C.red, C.teal, C.blue][i]} fg={C.ink} size={50} />)}<Label text="REMEMBRANCE DAY" x={960} y={760} t0={o(90, 89) - 0.2 > 0 ? 1.4 : 2} size={72} color={C.yellow} /></>],
  [91, (t) => <><Bg panel /><H1 text="RED POPPIES" color={C.red} /><Layer><Poppy x={420} y={500} s={1.6} k={pop(t, 0.5)} /><Poppy x={700} y={560} s={1.1} k={pop(t, 1.0)} /></Layer><Pill text="MANY PEOPLE WEAR THEM" x={900} y={480} t0={0.8} bg={C.red} fg={C.ink} size={50} /><Pill text="A MOMENT OF SILENCE AT 11" x={900} y={610} t0={4.0} bg={C.yellow} size={50} /></>],
  [92, (t) => <><Bg /><H1 text="THE POPPY COMES FROM A POEM" size={76} /><Layer><Poppy x={1500} y={560} s={2} k={pop(t, 0.6)} /></Layer><Pill text="JOHN McCRAE · CANADIAN DOCTOR" x={160} y={470} t0={o(93, 92) + 0.2} bg={C.teal} size={50} /><Pill text={'"IN FLANDERS FIELDS" · 1915'} x={160} y={600} t0={o(93, 92) + 2.4} bg={C.yellow} size={54} /><Pill text="POPPIES BETWEEN THE GRAVES" x={160} y={730} t0={o(93, 92) + 5.4} bg={C.red} fg={C.ink} size={48} /></>],
  [94, (t) => <><Bg panel /><H1 text="REMEMBRANCE SUNDAY" /><Sub text="Britain's main national ceremony · the nearest Sunday" /><Layer><Cal x={960} y={680} w={380} top="SUNDAY" big="8–14" sub="nearest Nov 11" color={C.red} k={pop(t, 1.0)} bigSize={110} /></Layer></>],
  [95, (t) => <><Bg /><H1 text="FRANCE AND BELGIUM" /><Sub text="public holidays on November 11" /><Layer><Cal x={720} y={680} w={340} top="NOV" big="11" color={C.orange} k={pop(t, 0.8)} /><Cal x={1200} y={680} w={340} top="NOV" big="11" color={C.orange} k={pop(t, 1.4)} /></Layer><Label text="France" x={720} y={920} t0={1.2} size={46} color={C.ink} /><Label text="Belgium" x={1200} y={920} t0={1.8} size={46} color={C.ink} /></>],
  [96, (t) => <><Bg panel /><H1 text="THE SAME HOUR, DIFFERENT WAYS" size={74} /><Layer><ClockAt x={960} y={660} r={230} h={11} m={0} k={pop(t, 0.4)} /></Layer></>],
  // ---------- CH8 WHO COUNTS AS A VETERAN ----------
  [97, () => <Chapter n={8} total={TOTAL} title={'WHO COUNTS\nAS A VETERAN?'} icon={<g><circle cy={-40} r={60} fill={C.orange} /><rect x={-70} y={30} width={140} height={110} rx={40} fill={C.orange} /></g>} />],
  [99, (t) => <><Bg /><H1 text="THE FEDERAL DEFINITION" size={80} /><Layer><Card x={960} y={640} w={1300} h={380} title="SERVED IN THE ACTIVE MILITARY" accent={C.orange} k={pop(t, 0.4)} sub={'and left under conditions\nother than dishonorable'} /></Layer></>],
  [100, (t) => <><Bg panel /><H1 text="WHAT IT DOESN'T REQUIRE" size={76} /><Layer>
    <g opacity={pop(t, 0.5)}><rect x={230} y={470} width={440} height={200} rx={28} fill={C.panel2} /><TX x={450} y={560} size={44}>COMBAT</TX><Icon kind="check" x={450} y={625} s={0.7} k={pop(t, 1.0)} /></g>
    <g opacity={pop(t, o(101, 100) + 0.2)}><rect x={740} y={470} width={440} height={200} rx={28} fill={C.panel2} /><TX x={960} y={560} size={44}>A WAR</TX><Icon kind="check" x={960} y={625} s={0.7} k={pop(t, o(101, 100) + 0.7)} /></g>
    <g opacity={pop(t, o(102, 100) + 0.2)}><rect x={1250} y={470} width={440} height={200} rx={28} fill={C.panel2} /><TX x={1470} y={560} size={44}>A LONG CAREER</TX><Icon kind="check" x={1470} y={625} s={0.7} k={pop(t, o(102, 100) + 0.7)} /></g>
  </Layer><Pill text="A FEW YEARS IN PEACETIME COUNTS" x={960} y={850} anchor="center" t0={o(102, 100) + 1.0} bg={C.yellow} size={46} /></>],
  [103, (t) => <><Bg /><H1 text="EVERY WAR · EVERY BRANCH · EVERY ERA" size={66} /><Layer>{['WWI', 'WWII', 'KOREA', 'VIETNAM', 'GULF WAR', 'IRAQ', 'AFGHAN.'].map((s, i) => <g key={s} opacity={pop(t, 0.6 + i * 0.4)}><circle cx={270 + i * 230} cy={640} r={100} fill={[C.red, C.orange, C.teal, C.blue, C.yellow, C.green, C.sub][i]} /><TX x={270 + i * 230} y={652} size={s.length > 6 ? 30 : 36} fill={C.bg}>{s}</TX></g>)}</Layer></>],
  // ---------- CH9 HOW TO MARK THE DAYS ----------
  [104, () => <Chapter n={9} total={TOTAL} title={'HOW TO MARK\nTHE DAYS'} icon={<Icon kind="hand" x={0} y={0} s={1.2} />} />],
  [105, (t) => <><Bg /><H1 text="VETERANS DAY" color={C.orange} /><Layer><Icon kind="hand" x={420} y={640} s={2} k={pop(t, 0.5)} /></Layer><Pill text="A SIMPLE THANK YOU" x={800} y={560} t0={0.8} bg={C.orange} size={54} /><Pill text="IS A GOOD PLACE TO START" x={800} y={680} t0={3.0} bg={C.yellow} size={54} /></>],
  [106, (t) => <><Bg panel /><H1 text="VETERANS DAY · MORE WAYS" size={76} /><Layer><Icon kind="hall" x={520} y={640} s={1.5} k={pop(t, 0.4)} /><Icon kind="gate" x={1000} y={650} s={1.5} k={pop(t, 1.6)} /></Layer><Label text="a local ceremony" x={520} y={830} t0={0.8} size={44} color={C.ink} /><Label text="a veterans' cemetery" x={1000} y={830} t0={2.0} size={44} color={C.ink} /></>],
  [107, (t) => <><Bg /><H1 text="WANT TO DO MORE?" /><Pill text="VETERANS OF FOREIGN WARS" x={160} y={470} t0={1.4} bg={C.teal} size={54} /><Pill text="AMERICAN LEGION POSTS" x={160} y={600} t0={3.6} bg={C.orange} size={54} /><Pill text="OFTEN WELCOME VOLUNTEERS" x={160} y={740} t0={5.6} bg={C.yellow} size={54} /></>],
  [108, (t) => <><Bg panel /><H1 text="MEMORIAL DAY" color={C.teal} /><Layer><Pole x={520} top={300} bottom={960} flagY={560} w={260} /></Layer><Pill text="VISIT A CEMETERY" x={900} y={470} t0={1.0} bg={C.teal} size={50} /><Pill text="FLAG AT HALF-STAFF UNTIL NOON" x={900} y={590} t0={3.0} bg={C.yellow} size={46} /><Pill text="PAUSE AT 3 P.M." x={900} y={710} t0={5.4} bg={C.orange} size={50} /></>],
  [109, (t) => <><Bg /><H1 text="A QUIETER GREETING" /><Layer><Icon kind="candle" x={460} y={640} s={2} k={pop(t, 0.5)} /></Layer><Pill text={'INSTEAD OF "HAPPY"'} x={800} y={500} t0={1.6} bg={C.panel2} fg={C.ink} size={54} /><Pill text={'"I\'M THINKING OF THOSE WE\'VE LOST"'} x={800} y={640} t0={4.6} bg={C.teal} size={46} /></>],
  [110, (t) => <><Bg panel /><H1 text="ARMED FORCES DAY" color={C.blue} /><Pill text="THANK SOMEONE SERVING NOW" x={160} y={470} t0={1.2} bg={C.blue} fg={C.ink} size={54} /><Pill text="OR GO TO A COMMUNITY EVENT" x={160} y={610} t0={3.6} bg={C.yellow} size={54} /></>],
  [111, (t) => <><Bg /><H1 text="WHO DOES EACH DAY FOCUS ON?" size={74} /><Layer>
    <Card x={370} y={650} w={520} h={340} title="VETERANS DAY" sub={'all who served'} accent={C.orange} k={pop(t, o(113, 111) + 0.1)} />
    <Card x={960} y={650} w={520} h={340} title="MEMORIAL DAY" sub={'died in service'} accent={C.teal} k={pop(t, o(114, 111) + 0.1)} />
    <Card x={1550} y={650} w={520} h={340} title="ARMED FORCES DAY" sub={'serving now'} accent={C.blue} k={pop(t, o(115, 111) + 0.1)} />
  </Layer><Pill text="THE GROUPS CAN OVERLAP" x={960} y={920} anchor="center" t0={o(112, 111) + 0.6} bg={C.yellow} size={50} /></>],
  // ---------- CH10 THE VERDICT ----------
  [116, () => <Chapter n={10} total={TOTAL} title={'THE VERDICT'} icon={<g><Cal x={0} y={0} w={240} top="NOV" big="11" color={C.orange} /></g>} />],
  [117, (t) => <><Bg panel /><Big lines={[{ text: 'WHY WAS IT MOVED?', size: 100 }, { text: 'WHY IS IT BACK?', size: 100, color: C.yellow }]} y={290} /></>],
  [118, (t) => <><Bg /><H1 text="MOVED FOR CONVENIENCE" size={76} color={C.orange} /><H1 text="BACK BECAUSE THE DATE MATTERED" size={76} y={230} color={C.teal} t0={o(118, 118) + 3.6} /><Layer><Cal x={960} y={720} w={330} top="NOV" big="11" color={C.orange} k={pop(t, 3.8)} /></Layer></>],
  [119, (t) => <><Bg panel /><H1 text="REAL MOMENTS, NOT JUST A DAY OFF" size={70} /><Sub text="the date keeps the memory attached" /><Layer><ClockAt x={960} y={720} r={170} h={11} m={0} k={pop(t, 0.6)} /></Layer></>],
  [120, (t) => <><Bg /><H1 text="11 A.M." center y={300} size={170} color={C.yellow} /><H1 text="THE ARMISTICE TOOK EFFECT" center y={520} size={72} t0={0.5} /><Layer><Flag x={1560} y={760} w={340} k={pop(t, 1.4)} /></Layer></>],
  [121, (t) => <><Bg panel /><H1 text="THE THREE DAYS" />{[['VETERANS DAY', 'THANKS EVERYONE WHO SERVED', C.orange], ['MEMORIAL DAY', 'REMEMBERS THOSE WHO DIED SERVING', C.teal], ['ARMED FORCES DAY', 'SALUTES THOSE SERVING NOW', C.blue]].map(([a, b, c], i) => <Pill key={a as string} text={`${a}: ${b}`} x={140} y={400 + i * 150} t0={[0.3, o(123, 121), o(124, 121)][i] + 0.2} bg={c as string} fg={i === 2 ? C.ink : C.bg} size={46} />)}</>],
  [125, (t) => <><Bg /><H1 text="IS THERE A VETERAN YOU'D LIKE TO THANK?" size={66} center y={240} /><Sub text="share their story in the comments" center y={370} t0={o(126, 125)} /><Pill text="LIKE" x={560} y={620} anchor="center" t0={o(127, 125) + 0.3} bg={C.yellow} size={58} /><Pill text="SHARE" x={960} y={620} anchor="center" t0={o(128, 125) + 0.3} bg={C.teal} size={58} /><Pill text="SUBSCRIBE" x={1380} y={620} anchor="center" t0={o(128, 125) + 2.8} bg={C.orange} size={58} /></>],
  [129, (t) => <><Bg panel /><H1 text="THANK YOU" center y={260} size={170} color={C.yellow} /><H1 text="TO EVERYONE WHO HAS SERVED" center y={500} size={70} t0={0.5} /><Layer><Flag x={960} y={820} w={300} k={pop(t, 0.8)} /></Layer></>],
];

const Beat: React.FC<{ render: (t: number) => React.ReactNode }> = ({ render }) => { const t = useT(); return <AbsoluteFill>{render(t)}</AbsoluteFill>; };

export const Veterans: React.FC<{ withAudio?: boolean }> = ({ withAudio = true }) => {
  useFonts(); const { fps } = useVideoConfig();
  const starts = B.map(([i]) => (i === 0 ? 0 : Math.round((SENT[i][0] - 0.1) * fps)));
  const end = Math.round(DURATION * fps);
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      {B.map(([, render], k) => <Sequence key={k} from={starts[k]} durationInFrames={(k < B.length - 1 ? starts[k + 1] : end) - starts[k]}><Beat render={render} /></Sequence>)}
      {withAudio && <Audio src={staticFile('veterans/voice.wav')} />}
    </AbsoluteFill>
  );
};
export const VETERANS_FRAMES = (fps: number) => Math.round(DURATION * fps);

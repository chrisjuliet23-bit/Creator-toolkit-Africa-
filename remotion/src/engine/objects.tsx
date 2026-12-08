// @ts-nocheck
// Animated objects for voiceover reels: things that ACT OUT the message instead of captions
// (the user's rule, 8 Dec 2026: "use motion graphics to explain everything… no need for captions").
// Every object is drawn in a 100x100 box and placed with <Obj x y size> (x,y = centre on the 360x640 stage).
// Timings are timeline seconds, like the rest of the kit. Colours default to navy / orange; pass others per brand.
import React from 'react';
import {bk, ei, eio, eo, lerp, r01, useT} from './kit';

const N = '#13294B', O = '#F26B0F', SK = '#7A4A2E', BLUE = '#4DA3FF', YEL = '#FFC83D', LT = '#E6ECF4';
const S = {stroke: N, strokeWidth: 3, strokeLinejoin: 'round', strokeLinecap: 'round'};
const mix = (a, b, p) => {
  const h = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const A = h(a), B = h(b);
  return `rgb(${A.map((v, i) => Math.round(lerp(p, v, B[i]))).join(',')})`;
};

// Placement + entrance (pop with overshoot) + optional exit.
export const Obj = ({x, y, size = 120, at = -9, out = 99, rot = 0, scale = 1, children, style = {}}) => {
  const t = useT();
  const p = r01(t, at, at + 0.42, bk);
  const o = r01(t, at, at + 0.14) * (1 - r01(t, out, out + 0.2, ei));
  if (o <= 0) return null;
  return (
    <svg viewBox="0 0 100 100" width={size} height={size}
      style={{position: 'absolute', left: x - size / 2, top: y - size / 2, overflow: 'visible', opacity: o,
        transform: `scale(${lerp(p, 0.4, 1) * scale * lerp(r01(t, out, out + 0.2, ei), 1, 0.6)}) rotate(${rot}deg)`, ...style}}>
      {children}
    </svg>
  );
};
// Stage-sized SVG layer for lines/links between objects.
export const Layer = ({children, style = {}}) => (
  <svg viewBox="0 0 360 640" style={{position: 'absolute', inset: 0, overflow: 'visible', ...style}}>{children}</svg>
);
const Shadow = ({y = 94, rx = 34}) => <ellipse cx={50} cy={y} rx={rx} ry={4} fill="rgba(19,41,75,.14)" />;

// ---------- home ----------
export const House = ({lit = 1, grey = 0, door = O, roof = N}) => (
  <g style={{filter: `grayscale(${grey})`}}>
    <Shadow y={92} rx={40} />
    <rect x={64} y={20} width={9} height={18} fill={roof} />
    <rect x={22} y={44} width={56} height={46} fill="#fff" {...S} />
    <path d="M12 48 L50 16 L88 48" fill={roof} stroke={roof} strokeWidth={6} strokeLinejoin="round" />
    <rect x={44} y={64} width={13} height={26} rx={2} fill={door} {...S} />
    {[[28, 54], [62, 54]].map(([x, y], i) => (
      <g key={i}><rect x={x} y={y} width={11} height={11} fill={mix('#CFD6E0', '#FFD37A', lit)} {...S} strokeWidth={2.4} />
        {lit > 0.3 && <rect x={x - 4} y={y - 4} width={19} height={19} fill="#FFD37A" opacity={(lit - 0.3) * 0.35} rx={6} />}</g>))}
  </g>
);
export const Office = ({lit = 1}) => (
  <g>
    <Shadow y={94} rx={30} />
    <rect x={26} y={10} width={48} height={84} fill="#fff" {...S} />
    {[0, 1, 2, 3, 4].map((r) => [0, 1, 2].map((c) => (
      <rect key={`${r}${c}`} x={33 + c * 12} y={18 + r * 13} width={8} height={8} fill={mix('#CFD6E0', '#FFD37A', (r + c) % 2 ? lit : lit * 0.7)} stroke={N} strokeWidth={1.6} />)))}
    <rect x={44} y={82} width={12} height={12} fill={O} {...S} />
  </g>
);
export const Sofa = ({c = O}) => (
  <g>
    <Shadow y={84} rx={40} />
    <rect x={14} y={36} width={72} height={30} rx={10} fill={c} {...S} />
    <rect x={8} y={50} width={16} height={28} rx={7} fill={c} {...S} />
    <rect x={76} y={50} width={16} height={28} rx={7} fill={c} {...S} />
    <rect x={22} y={56} width={56} height={22} rx={5} fill={mix(c, '#ffffff', 0.25)} {...S} />
    <rect x={16} y={78} width={5} height={7} fill={N} /><rect x={79} y={78} width={5} height={7} fill={N} />
  </g>
);

// ---------- problems ----------
// Tap that drips between `drip` and `stop`; puddle grows.
export const Tap = ({drip = 0, stop = 99}) => {
  const t = useT();
  const on = t > drip && t < stop;
  const age = Math.max(0, Math.min(t, stop) - drip);
  const drops = on ? [0, 1, 2].map((k) => ((t - drip) / 0.55 + k / 3) % 1) : [];
  return (
    <g>
      <rect x={4} y={26} width={10} height={22} rx={2} fill={LT} {...S} />
      <path d="M14 32 H58 a8 8 0 0 1 8 8 V52 H54 V44 H14 Z" fill="#C7D0DC" {...S} />
      <rect x={30} y={22} width={8} height={10} fill="#C7D0DC" {...S} />
      <rect x={22} y={16} width={24} height={7} rx={3.5} fill={O} {...S} />
      {drops.map((p, i) => <ellipse key={i} cx={60} cy={lerp(p, 56, 88)} rx={lerp(p, 2.4, 3.2)} ry={lerp(p, 3.2, 4.4)} fill={BLUE} opacity={p > 0.92 ? 0 : 1} />)}
      <ellipse cx={60} cy={92} rx={Math.min(30, 4 + age * 6)} ry={Math.min(5, 1.2 + age)} fill={BLUE} opacity={age > 0 ? 0.55 : 0} />
    </g>
  );
};
// Wall socket that sparks and shakes while active.
export const Socket = ({spark = 0, stop = 99}) => {
  const t = useT();
  const on = t > spark && t < stop;
  const j = on ? Math.sin(t * 61) * 1.6 : 0;
  return (
    <g transform={`translate(${j} 0)`}>
      <path d="M50 78 C 50 92, 72 96, 96 92" fill="none" stroke={N} strokeWidth={4} strokeLinecap="round" />
      <rect x={28} y={16} width={44} height={62} rx={10} fill="#fff" {...S} />
      <rect x={38} y={34} width={5} height={12} rx={2} fill={N} /><rect x={57} y={34} width={5} height={12} rx={2} fill={N} />
      <circle cx={50} cy={60} r={4} fill={N} />
      {on && [0, 1, 2, 3, 4].map((i) => {
        const a = i * 72 + Math.sin(t * 23 + i) * 30, f = (Math.sin(t * 37 + i * 2) + 1) / 2;
        return f > 0.35 && <path key={i} d="M0 0 L6 -4 L4 2 L12 -1" transform={`translate(50 40) rotate(${a}) translate(${20 + f * 8} 0) scale(${0.8 + f * 0.6})`} fill="none" stroke={YEL} strokeWidth={2.6} strokeLinejoin="round" />;
      })}
      {on && <circle cx={50} cy={40} r={6 + Math.abs(Math.sin(t * 29)) * 6} fill={YEL} opacity={0.35} />}
    </g>
  );
};
// Washing machine: shakes and smokes while broken, spins calmly once fixed.
export const Washer = ({bad = 0, stop = 99}) => {
  const t = useT();
  const on = t > bad && t < stop;
  const j = on ? Math.sin(t * 47) * 2.2 : 0;
  const spin = t > stop ? (t - stop) * 540 : on ? Math.sin(t * 9) * 20 : 0;
  return (
    <g>
      <Shadow y={94} rx={32} />
      {on && [0, 1, 2].map((k) => { const p = ((t - bad) / 0.9 + k / 3) % 1; return <circle key={k} cx={34 + k * 12 + Math.sin(p * 6) * 3} cy={lerp(p, 12, -18)} r={lerp(p, 4, 10)} fill="#9AA3B2" opacity={(1 - p) * 0.75} />; })}
      <g transform={`translate(${j} 0) rotate(${j * 0.8} 50 90)`}>
        <rect x={18} y={12} width={64} height={80} rx={7} fill="#fff" {...S} />
        <line x1={18} y1={28} x2={82} y2={28} {...S} />
        <circle cx={30} cy={20} r={3} fill={O} /><rect x={50} y={17} width={24} height={6} rx={3} fill={LT} />
        <circle cx={50} cy={60} r={21} fill={LT} {...S} />
        <g transform={`rotate(${spin} 50 60)`}><circle cx={50} cy={60} r={13} fill={BLUE} opacity={0.35} /><path d="M40 60 Q50 50 60 60" fill="none" stroke={N} strokeWidth={2.4} /></g>
      </g>
    </g>
  );
};
// Wall with paint. `from` fraction painted at start, `paint` = [t0,t1] rolls it to full. Roller rides the edge.
export const PaintWall = ({from = 0.45, paint = [99, 100], c = O, idle = true}) => {
  const t = useT();
  const f = lerp(r01(t, paint[0], paint[1], eio), from, 1);
  const x = 14 + f * 72;
  const bob = t > paint[0] && t < paint[1] ? Math.sin(t * 14) * 12 : 0;
  return (
    <g>
      <rect x={12} y={12} width={76} height={76} rx={4} fill="#F6EFE4" {...S} />
      <rect x={13.5} y={13.5} width={(f) * 73} height={73} fill={c} opacity={0.85} />
      {f < 0.999 && <path d={`M${x} 13 L${x - 3} 30 L${x + 1} 48 L${x - 3} 66 L${x} 87`} fill="none" stroke={c} strokeWidth={2} opacity={0.6} />}
      <g transform={idle && f < 0.999 && t < paint[0] ? 'translate(18 58) rotate(-70)' : `translate(${Math.min(x, 84)} ${46 + bob})`}>
        <rect x={-5} y={-16} width={10} height={32} rx={4} fill={mix(c, '#ffffff', 0.15)} {...S} />
        <path d="M5 0 H14 V22" fill="none" stroke={N} strokeWidth={3} />
        <rect x={10} y={22} width={8} height={18} rx={3} fill={N} />
      </g>
    </g>
  );
};
// Calendar page: cracks in two at `crack`; a check draws at `check`.
export const Calendar = ({crack = 99, check = 99, mark = 99}) => {
  const t = useT();
  const s = r01(t, crack + 0.15, crack + 0.5, eo);
  const d = r01(t, crack, crack + 0.2);
  const half = (side) => (
    <g transform={`translate(${side * s * 7} ${s * 4}) rotate(${side * s * 6} 50 86)`} clipPath={`url(#cal${side})`}>
      <rect x={16} y={18} width={68} height={70} rx={8} fill="#fff" {...S} />
      <path d="M16 26 a8 8 0 0 1 8 -8 H76 a8 8 0 0 1 8 8 V36 H16 Z" fill={O} {...S} />
      {[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => <rect key={`${r}${c}`} x={25 + c * 14} y={45 + r * 13} width={8} height={7} rx={2} fill={r === 1 && c === 2 ? O : LT} />))}
    </g>
  );
  return (
    <g>
      <defs><clipPath id="cal-1"><path d="M0 0 H52 L46 30 L56 52 L48 100 H0 Z" /></clipPath><clipPath id="cal1"><path d="M52 0 H100 V100 H48 L56 52 L46 30 Z" /></clipPath></defs>
      {half(-1)}{half(1)}
      <rect x={30} y={12} width={5} height={12} rx={2.5} fill={N} /><rect x={65} y={12} width={5} height={12} rx={2.5} fill={N} />
      <path d="M52 18 L46 30 L56 52 L48 88" fill="none" stroke="#D7263D" strokeWidth={3} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - d} opacity={1 - s} />
      <path d="M33 62 L45 73 L68 48" fill="none" stroke={O} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - r01(t, check, check + 0.35)} />
      {t > mark && <circle cx={57} cy={61} r={8 + Math.sin((t - mark) * 6) * 1.5} fill="none" stroke={O} strokeWidth={2.4} />}
    </g>
  );
};
export const Clock = ({speed = 1, from = 0}) => {
  const t = useT();
  const a = (t - from) * 360 * speed;
  return (
    <g>
      <circle cx={50} cy={50} r={36} fill="#fff" {...S} />
      {[0, 1, 2, 3].map((i) => <line key={i} x1={50} y1={18} x2={50} y2={23} {...S} transform={`rotate(${i * 90} 50 50)`} />)}
      <line x1={50} y1={50} x2={50} y2={30} {...S} strokeWidth={4} transform={`rotate(${a / 12} 50 50)`} />
      <line x1={50} y1={50} x2={50} y2={24} stroke={O} strokeWidth={3} strokeLinecap="round" transform={`rotate(${a} 50 50)`} />
      <circle cx={50} cy={50} r={3.5} fill={N} />
    </g>
  );
};

// ---------- people ----------
// mood: -1 frown … 1 smile. helmet = technician.
export const Person = ({c = N, mood = 0, helmet = false, skin = SK, wave = 0}) => (
  <g>
    <Shadow y={96} rx={26} />
    <path d="M22 96 V78 a24 24 0 0 1 24 -24 h8 a24 24 0 0 1 24 24 V96 Z" fill={c} {...S} />
    {helmet && <path d="M40 58 L50 72 L60 58" fill="none" stroke="#fff" strokeWidth={3} />}
    <circle cx={50} cy={34} r={17} fill={skin} {...S} />
    <circle cx={44} cy={32} r={1.9} fill={N} /><circle cx={56} cy={32} r={1.9} fill={N} />
    <path d={`M43 ${41 - mood * 1.5} Q50 ${41 + mood * 5} 57 ${41 - mood * 1.5}`} fill="none" stroke={N} strokeWidth={2.4} strokeLinecap="round" />
    {mood < -0.5 && <path d="M40 26 L46 28 M60 26 L54 28" stroke={N} strokeWidth={2} strokeLinecap="round" />}
    {helmet && <><path d="M32 30 a18 17 0 0 1 36 0 Z" fill={O} {...S} /><rect x={29} y={28} width={42} height={5} rx={2.5} fill={O} {...S} /></>}
    {wave > 0 && <path d={`M74 70 L86 ${52 - wave * 6}`} stroke={c} strokeWidth={8} strokeLinecap="round" />}
  </g>
);
export const StressCloud = () => {
  const t = useT();
  return (
    <g transform={`translate(${Math.sin(t * 9) * 2} 0)`}>
      <path d="M26 56 a14 14 0 0 1 4 -27 a18 18 0 0 1 34 -4 a14 14 0 0 1 10 31 Z" fill="#5B6578" {...S} />
      <path d="M52 56 L44 72 L53 72 L46 88" fill="none" stroke={YEL} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round" opacity={Math.sin(t * 13) > -0.3 ? 1 : 0.2} />
    </g>
  );
};

// ---------- solutions ----------
export const Toolbox = ({open = 99}) => {
  const t = useT();
  const p = r01(t, open, open + 0.4, bk);
  const up = r01(t, open + 0.2, open + 0.6, bk);
  return (
    <g>
      <Shadow y={90} rx={38} />
      <g transform={`translate(0 ${-up * 30})`} opacity={up}>
        <g transform="rotate(-18 36 50)"><rect x={33} y={22} width={6} height={36} rx={3} fill="#C7D0DC" {...S} /><circle cx={36} cy={20} r={7} fill="none" stroke={N} strokeWidth={5} /></g>
        <g transform="rotate(16 62 50)"><rect x={59} y={34} width={5} height={24} fill="#C7D0DC" {...S} /><rect x={56} y={18} width={11} height={18} rx={4} fill={O} {...S} /></g>
      </g>
      <rect x={14} y={50} width={72} height={38} rx={5} fill={O} {...S} />
      <rect x={44} y={58} width={12} height={8} rx={2} fill={N} />
      <g transform={`rotate(${-p * 120} 14 50)`}><rect x={14} y={42} width={72} height={10} rx={4} fill={mix(O, '#ffffff', 0.2)} {...S} />
        <path d="M38 42 V36 H62 V42" fill="none" stroke={N} strokeWidth={4} /></g>
    </g>
  );
};
export const Shield = ({at = 0, c = O}) => {
  const t = useT();
  return (
    <g>
      <path d="M50 92 C 22 80, 16 60, 16 30 L50 14 L84 30 C 84 60, 78 80, 50 92 Z" fill={c} {...S} />
      <path d="M34 52 L46 64 L68 38" fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - r01(t, at + 0.2, at + 0.55)} />
    </g>
  );
};
const gearPath = (() => {
  let d = '';
  for (let i = 0; i < 8; i++) {
    const a0 = (i / 8) * Math.PI * 2, w = Math.PI / 8;
    const pts = [[a0 - w * 0.55, 31], [a0 - w * 0.35, 42], [a0 + w * 0.35, 42], [a0 + w * 0.55, 31]];
    pts.forEach(([a, r], k) => { d += `${i === 0 && k === 0 ? 'M' : 'L'}${(50 + Math.cos(a) * r).toFixed(1)} ${(50 + Math.sin(a) * r).toFixed(1)} `; });
  }
  return d + 'Z';
})();
export const Gear = ({speed = 60, from = 0, c = N}) => {
  const t = useT();
  return (
    <g transform={`rotate(${(t - from) * speed} 50 50)`}>
      <path d={gearPath} fill={c} {...S} stroke={c} />
      <circle cx={50} cy={50} r={13} fill="#fff" stroke={c} strokeWidth={3} />
    </g>
  );
};
export const Sparkles = ({at = 0, c = O, center = false}) => {
  const t = useT();
  return (
    <g>
      {[[50, 50, 1], [22, 26, 0.55], [78, 30, 0.45], [74, 76, 0.6], [24, 74, 0.4]].map(([x, y, s], i) => {
        if (i === 0 && !center) return null;
        const p = r01(t, at + i * 0.08, at + i * 0.08 + 0.3, bk);
        const tw = 0.85 + Math.sin((t - at) * 5 + i) * 0.15;
        return <path key={i} d="M0 -20 L5 -5 L20 0 L5 5 L0 20 L-5 5 L-20 0 L-5 -5 Z" fill={i ? YEL : c} transform={`translate(${x} ${y}) scale(${s * p * tw}) rotate(${(t - at) * 30})`} />;
      })}
    </g>
  );
};
export const Heart = ({at = 0, c = '#E63946'}) => {
  const t = useT();
  const beat = 1 + Math.max(0, Math.sin((t - at) * 7)) * 0.06;
  return <path d="M50 86 C 12 60, 10 34, 26 24 C 38 16, 48 24, 50 32 C 52 24, 62 16, 74 24 C 90 34, 88 60, 50 86 Z" fill={c} {...S} stroke={c} transform={`translate(50 54) scale(${beat}) translate(-50 -54)`} />;
};
export const Bulb = ({on = 99}) => {
  const t = useT();
  const p = r01(t, on, on + 0.25);
  return (
    <g>
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <line key={i} x1={50} y1={4} x2={50} y2={12} stroke={YEL} strokeWidth={4} strokeLinecap="round" transform={`rotate(${-90 + i * 30} 50 40) `} opacity={r01(t, on + 0.1 + i * 0.03, on + 0.3 + i * 0.03)} />)}
      {p > 0 && <circle cx={50} cy={40} r={30} fill={YEL} opacity={0.25 * p} />}
      <path d="M50 16 a24 24 0 0 1 14 43 V68 H36 V59 a24 24 0 0 1 14 -43 Z" fill={mix('#E6ECF4', YEL, p)} {...S} />
      <rect x={36} y={68} width={28} height={8} fill="#C7D0DC" {...S} /><rect x={40} y={76} width={20} height={8} rx={3} fill="#C7D0DC" {...S} />
    </g>
  );
};
export const Wrench = ({turn = 99, c = '#C7D0DC'}) => {
  const t = useT();
  const a = t > turn ? Math.sin(r01(t, turn, turn + 0.9, eio) * Math.PI * 3) * 28 : 0;
  return (
    <g transform={`rotate(${-35 + a} 50 50)`}>
      <rect x={44} y={34} width={12} height={58} rx={6} fill={c} {...S} />
      <path d="M36 10 a18 18 0 1 0 28 0 V28 H56 V8 H44 V28 H36 Z" fill={c} {...S} />
    </g>
  );
};
export const PhoneRing = ({at = 0, c = O}) => {
  const t = useT();
  const shake = t > at ? Math.sin((t - at) * 40) * 8 * (Math.sin((t - at) * 3) > 0 ? 1 : 0.2) : 0;
  return (
    <g>
      {t > at && [0, 1, 2].map((k) => { const p = ((t - at) / 1.2 + k / 3) % 1; return <circle key={k} cx={50} cy={50} r={lerp(p, 26, 50)} fill="none" stroke={c} strokeWidth={3} opacity={1 - p} />; })}
      <circle cx={50} cy={50} r={26} fill={c} />
      <path d="M38 36 c2 -2 5 -2 6 0 l3 5 c1 2 0 4 -2 5 l-2 1 c2 5 6 9 11 11 l1 -2 c1 -2 3 -3 5 -2 l5 3 c2 1 2 4 0 6 l-3 3 c-12 1 -28 -15 -27 -27 Z" fill="#fff" transform={`rotate(${shake} 50 50)`} />
    </g>
  );
};
// Map pin (location / person node)
export const Pin = ({c = O, inner = '#fff'}) => (
  <g><Shadow y={94} rx={14} /><path d="M50 92 C 30 66, 22 54, 22 40 a28 28 0 0 1 56 0 c0 14 -8 26 -28 52 Z" fill={c} {...S} stroke={c} /><circle cx={50} cy={40} r={11} fill={inner} /></g>
);
export const Magnifier = () => (
  <g><circle cx={42} cy={42} r={24} fill="rgba(255,255,255,.6)" {...S} strokeWidth={6} /><line x1={60} y1={60} x2={84} y2={84} stroke={N} strokeWidth={10} strokeLinecap="round" /></g>
);
export const Gauge = ({v = 0}) => (
  <g>
    {[['#2BB673', 180, 240], [YEL, 240, 300], ['#D7263D', 300, 360]].map(([c, a, b], i) => {
      const p = (deg) => [50 + Math.cos((deg * Math.PI) / 180) * 38, 66 + Math.sin((deg * Math.PI) / 180) * 38];
      const [x0, y0] = p(a), [x1, y1] = p(b);
      return <path key={i} d={`M${x0} ${y0} A38 38 0 0 1 ${x1} ${y1}`} fill="none" stroke={c} strokeWidth={12} />;
    })}
    <g transform={`rotate(${lerp(v, -80, 80)} 50 66)`}><path d="M47 66 L50 30 L53 66 Z" fill={N} /></g>
    <circle cx={50} cy={66} r={6} fill={N} />
  </g>
);
// A line that draws from a to b, then a pulse dot travels along it.
export const Link = ({x1, y1, x2, y2, at = 0, dur = 0.4, c = O, w = 3, dash = false, pulse = true, bend = 0}) => {
  const t = useT();
  const p = r01(t, at, at + dur, eio);
  const mx = (x1 + x2) / 2 - (y2 - y1) * bend, my = (y1 + y2) / 2 + (x2 - x1) * bend;
  const d = `M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}`;
  const q = ((t - at - dur) / 0.9) % 1;
  const qq = q;
  const px = (1 - qq) * (1 - qq) * x1 + 2 * (1 - qq) * qq * mx + qq * qq * x2, py = (1 - qq) * (1 - qq) * y1 + 2 * (1 - qq) * qq * my + qq * qq * y2;
  return (
    <g>
      <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" pathLength={1} strokeDasharray={dash ? '0.02 0.025' : 1} strokeDashoffset={dash ? 0 : 1 - p} opacity={dash ? p : 1} />
      {pulse && t > at + dur && <circle cx={px} cy={py} r={w + 2.5} fill={c} />}
    </g>
  );
};

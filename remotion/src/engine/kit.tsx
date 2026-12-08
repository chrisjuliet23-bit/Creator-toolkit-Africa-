// @ts-nocheck
// RULE ZERO (the user's rule): before building anything with this kit, start from the user's libraries:
// motion graphics library + T1-T50 templates, captions C1-C15, text animations A1-A12, fonts, colours and sounds
// (see .claude/skills/talking-head-motion-edit/references/libraries.md).
// Recreate the library template, label every option with its code (e.g. "T45 Phone UI"), and always offer options to pick from.
// Only go outside the libraries for things they don't have (e.g. extra images), and agree that with the user first.
// Motion kit for fully animated (voiceover-led) reels. Everything is driven by the timeline clock in seconds,
// so the Player preview and the final render match frame for frame.
// Keyframe rules (see the skill's references/keyframes.md): quick (6-12 frames), eased, continuous; no blur on letters.
import React, {createContext, useContext} from 'react';
import {AbsoluteFill, Easing, Img, interpolate, OffthreadVideo, Sequence, useCurrentFrame} from 'remotion';
import {asset} from './asset';

export const FPS = 30;
export const eo = Easing.out(Easing.cubic);
export const ei = Easing.in(Easing.cubic);
export const eio = Easing.inOut(Easing.cubic);
export const bk = Easing.out(Easing.back(1.7));
const CL = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const r01 = (t, a, b, e = eo) => interpolate(t, [a, b], [0, 1], {...CL, easing: e});
export const lerp = (p, a, b) => a + (b - a) * p;
export const useT = () => useCurrentFrame() / FPS;
// Smooth decaying wobble (a sine, never random) for "something's wrong" moments.
export const shake = (t, at, amp = 4, dur = 0.45) => {
  if (t < at || t > at + dur) return 0;
  const k = (t - at) / dur;
  return Math.sin(k * Math.PI * 7) * amp * (1 - k);
};

// ---- brand theme (set once per project) ----
export const Theme = createContext({main: 'Montserrat', supp: 'Poppins', accent: '#F26B0F', ink: '#13294B', grad: ['#E85D04', '#FF9F43', '#FFD29A']});
export const useTheme = () => useContext(Theme);
export const gradText = (t, g) => ({
  backgroundImage: `linear-gradient(100deg, ${g[0]} 0%, ${g[1]} 35%, ${g[2]} 50%, ${g[1]} 65%, ${g[0]} 100%)`,
  backgroundSize: '250% 100%',
  backgroundPosition: `${150 - ((t * 45) % 200)}% 0`,
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  color: 'transparent',
});

// ---- beats: cross-fade in over 8 frames, overlays exit over the last 10 frames ----
export const BeatCtx = createContext({start: 0, end: 1e9});
export const useExit = () => {
  const t = useT();
  const b = useContext(BeatCtx);
  return r01(t, b.end - 10 / FPS, b.end, ei);
};
export const Beat = ({s, e, first, children}) => {
  const t = useT();
  const lead = 8 / FPS;
  if (t < s - lead || t > e + 0.05) return null;
  const o = first ? 1 : r01(t, s - lead, s, eio);
  return (
    <BeatCtx.Provider value={{start: s, end: e}}>
      <AbsoluteFill style={{opacity: o}}>{children}</AbsoluteFill>
    </BeatCtx.Provider>
  );
};
export const Out = ({children, dy = 14, style = {}}) => {
  const x = useExit();
  return <div style={{position: 'absolute', inset: 0, opacity: 1 - x, transform: `translateY(${x * dy}px)`, ...style}}>{children}</div>;
};

// ---- footage ----
export const ClipCtx = createContext({dir: 'clients/clips/'});
export const Clip = ({name, from, dur, style = {}, pos = '50% 50%', zoom = [1, 1.08], filter = undefined}) => {
  const {dir} = useContext(ClipCtx);
  const t = useT();
  const p = Math.min(Math.max((t - from) / dur, 0), 1);
  const s = lerp(p, zoom[0], zoom[1]); // slow linear drift is the one place linear is right
  return (
    <div style={{position: 'absolute', overflow: 'hidden', ...style}}>
      <Sequence from={Math.round(from * FPS)} durationInFrames={Math.round(dur * FPS) + 2} layout="none">
        <OffthreadVideo src={asset(dir + name + '.mp4')} muted style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos, transform: `scale(${s})`, filter}} />
      </Sequence>
    </div>
  );
};
export const Pic = ({src, style = {}}) => <Img src={asset(src)} style={{display: 'block', ...style}} />;

// ---- entrances (all eased; no blur) ----
export const Rise = ({at, dur = 0.3, dy = 16, style = {}, children}) => {
  const t = useT();
  const p = r01(t, at, at + dur);
  return <div style={{position: 'absolute', opacity: p, transform: `translateY(${(1 - p) * dy}px)`, ...style}}>{children}</div>;
};
export const Fade = ({at, dur = 0.25, style = {}, children}) => {
  const t = useT();
  return <div style={{position: 'absolute', opacity: r01(t, at, at + dur, eio), ...style}}>{children}</div>;
};
export const Pop = ({at, dur = 0.38, from = 0.6, origin = '50% 50%', style = {}, children}) => {
  const t = useT();
  const p = r01(t, at, at + dur, bk);
  const o = r01(t, at, at + dur * 0.45);
  const {transform = '', ...rest} = style;
  return <div style={{position: 'absolute', opacity: o, transform: `${transform} scale(${lerp(p, from, 1)})`, transformOrigin: origin, ...rest}}>{children}</div>;
};
export const Wipe = ({at, dur = 0.45, dir = 'right', e = eio, style = {}, children}) => {
  const t = useT();
  const q = (1 - r01(t, at, at + dur, e)) * 100;
  const clip = {right: `inset(0 ${q}% 0 0)`, left: `inset(0 0 0 ${q}%)`, up: `inset(${q}% 0 0 0)`, down: `inset(0 0 ${q}% 0)`}[dir];
  return <div style={{position: 'absolute', clipPath: clip, WebkitClipPath: clip, ...style}}>{children}</div>;
};

// ---- words: each word eases up 10px over 0.22s at the moment it is spoken ----
// k: 's' = supporting font (italic, gradient), 'g' = main font in gradient, 'a' = accent colour, 'w' = white, 'n' = ink
export const Words = ({ws, size = 24, color = '#fff', align = 'center', lh = 1.14, upper = true, shadow = undefined, gap = 0.26, style = {}}) => {
  const t = useT();
  const th = useTheme();
  return (
    <div style={{textAlign: align, lineHeight: lh, fontSize: size, color, ...style}}>
      {ws.map((w, i) => {
        const p = r01(t, w.t - 1 / FPS, w.t - 1 / FPS + 0.22);
        const sup = w.k === 's';
        const st = {
          display: 'inline-block', opacity: p, transform: `translateY(${(1 - p) * 10}px)`, marginRight: `${gap}em`,
          fontFamily: sup ? th.supp : th.main, fontWeight: sup ? 600 : 800, fontStyle: sup ? 'italic' : 'normal',
          textTransform: sup || !upper ? 'none' : 'uppercase', fontSize: sup ? '1.16em' : '1em', textShadow: shadow, letterSpacing: sup ? 0 : '-0.01em',
        };
        if (sup || w.k === 'g') Object.assign(st, gradText(t, th.grad), {textShadow: 'none', paddingRight: '0.06em', filter: shadow ? 'drop-shadow(0 2px 6px rgba(0,0,0,.35))' : undefined});
        if (w.k === 'a') st.color = th.accent;
        if (w.k === 'w') st.color = '#fff';
        if (w.k === 'n') st.color = th.ink;
        return <span key={i} style={st}>{w.w}</span>;
      })}
    </div>
  );
};
// Phrases replace each other: the outgoing phrase lifts away in 0.12s, finishing as the next one's first word lands.
export const Phr = ({groups, valign = 'start', box = {}, ...rest}) => {
  const t = useT();
  return (
    <div style={{display: 'grid', alignItems: valign}}>
      {groups.map((g, i) => {
        const s = g[0].t;
        const nx = groups[i + 1] ? groups[i + 1][0].t : 1e9;
        if (t < s - 0.1 || t > nx) return null;
        const o = r01(t, nx - 0.12, nx, ei);
        return (
          <div key={i} style={{gridArea: '1 / 1', opacity: 1 - o, transform: `translateY(${-o * 12}px)`, ...box}}>
            <Words ws={g} {...rest} />
          </div>
        );
      })}
    </div>
  );
};

// ---- small vector icons (stroke) ----
const P = {
  phone: ['M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z'],
  mail: ['M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z', 'M22 7l-10 6L2 7'],
  globe: ['M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20z', 'M2 12h20', 'M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z'],
  pin: ['M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z', 'M12 7a3 3 0 1 0 0 6 3 3 0 1 0 0-6z'],
  clock: ['M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20z', 'M12 6v6l4 2'],
  cal: ['M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z', 'M16 2v4M8 2v4M3 10h18'],
  chat: ['M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z'],
  star: ['M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z'],
  user: ['M12 4a4 4 0 1 0 0 8 4 4 0 1 0 0-8z', 'M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1'],
  search: ['M11 4a7 7 0 1 0 0 14 7 7 0 1 0 0-14z', 'M21 21l-4.3-4.3'],
  alert: ['M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z', 'M12 9v4M12 17h.01'],
  shield: ['M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z', 'M9 12l2 2 4-4'],
  check: ['M5 12.5l4.2 4.2L19 7'],
  x: ['M6 6l12 12M18 6L6 18'],
  heart: ['M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z'],
};
export const Ico = ({n, size = 22, c = '#fff', sw = 2, fill = 'none', draw = 1}) => (
  <svg viewBox="0 0 24 24" width={size} height={size} style={{display: 'block', overflow: 'visible'}}>
    {P[n].map((d, i) => (
      <path key={i} d={d} fill={fill} stroke={c} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} />
    ))}
  </svg>
);
// Round badge with a check or cross that draws itself.
export const Badge = ({at, kind = 'check', size = 34, bg = '#F26B0F', c = '#fff', glow = true, style = {}}) => {
  const t = useT();
  return (
    <Pop at={at} style={style}>
      <div style={{width: size, height: size, borderRadius: '50%', background: bg, display: 'grid', placeItems: 'center', boxShadow: glow ? `0 0 22px ${bg}88` : 'none'}}>
        <Ico n={kind} size={size * 0.56} c={c} sw={3} draw={r01(t, at + 0.12, at + 0.4)} />
      </div>
    </Pop>
  );
};

// Arcs that draw themselves (like the swooshes in a logo).
export const Arcs = ({at = 0, c1 = '#13294B', c2 = '#F26B0F', opacity = 1}) => {
  const t = useT();
  const p = r01(t, at, at + 0.7, eio);
  const q = r01(t, at + 0.15, at + 0.85, eio);
  const s = (v) => ({pathLength: 1, strokeDasharray: 1, strokeDashoffset: 1 - v, fill: 'none', strokeLinecap: 'round'});
  return (
    <svg viewBox="0 0 360 640" style={{position: 'absolute', inset: 0, opacity}}>
      <path d="M-20 150 C 60 40, 170 -10, 300 -30" stroke={c1} strokeWidth={26} {...s(p)} />
      <path d="M-20 190 C 70 70, 190 10, 330 -10" stroke={c2} strokeWidth={6} {...s(q)} />
      <path d="M380 500 C 300 600, 190 660, 60 680" stroke={c1} strokeWidth={26} {...s(p)} />
      <path d="M380 455 C 290 580, 170 640, 30 660" stroke={c2} strokeWidth={6} {...s(q)} />
    </svg>
  );
};

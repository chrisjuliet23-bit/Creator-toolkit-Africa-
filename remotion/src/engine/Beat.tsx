import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill, Easing, interpolate, OffthreadVideo, useCurrentFrame, useVideoConfig} from 'remotion';
import {bz, clamp, draw, eio, eo, mode, pk, prep, val} from './engine';
import type {Beat as BeatT, Opt} from './types';
import {Captions} from './Captions';

const GX = '.slam span[data-count],.bign b,.rv b,.lock b,.av,.ccr b,.hv,.gcol b,.def b,.ttl .p1.red span,.ttl .a1,.nu b,.rzw';
const GWB = '.notif,.app,.def,.chip2,.warn,.npill,.nban,.cc,.chk.dark .ci,.fm span:not(.op)';
const GWF = '.ringw,.piew,.gph,.lc,.gw';

function decorate(st: HTMLElement) {
  st.querySelectorAll(GX).forEach((e) => e.classList.add('gx'));
  st.querySelectorAll(GWB).forEach((e) => e.classList.add('gwb'));
  st.querySelectorAll(GWF).forEach((e) => e.classList.add('gwf'));
  st.querySelectorAll('.slam.green').forEach((e) => e.classList.add('gx-g'));
  st.querySelectorAll('.slam.red,.rzw,.ttl .p1.red span,.hv.r').forEach((e) => e.classList.add('gx-r'));
}

// The video's zoom / punch-in / blur / shrink-to-circle at time t (pure function of t).
function videoStyle(o: Opt, t: number, m: string): React.CSSProperties {
  let z = 1;
  for (const [a, b2, s, zd] of o.zoom) {
    if (t >= a && t < b2 + 0.3) z = t < b2 ? 1 + (s - 1) * (zd > 0.2 ? eio : eo)(clamp((t - a) / Math.max(zd || 0.22, 0.22))) : 1 + (s - 1) * (1 - eo(clamp((t - b2) / 0.3)));
  }
  if (o.vz) z *= val(pk(o.vz), t);
  const st: React.CSSProperties = {transform: m === 'P' ? undefined : `scale(${z})`};
  if (o.vb) st.filter = `blur(${val(pk(o.vb), t)}px)`;
  if (o.sc) {
    if (m !== 'P') Object.assign(st, {left: 0, top: 0, width: 360, height: 640, borderRadius: 0, boxShadow: 'none'});
    else {
      const p = eio(clamp((t - o.sc[0]) / o.sc[1])), k = eo(clamp((t - o.sc[0]) / (o.sc[1] * 0.75)));
      const cx = bz(180, 330, -60, 79, p), cy = bz(320, 380, 430, 511, p), w = 360 + (118 - 360) * k, h = 640 + (118 - 640) * k;
      Object.assign(st, {left: cx - w / 2, top: cy - h / 2, width: w, height: h, borderRadius: 59 * k, boxShadow: k > 0.5 ? undefined : 'none'});
    }
  }
  return st;
}

export const BeatStage: React.FC<{
  beat: BeatT; panelBg: string; src: string; fromFrame: number; lead: number; lengthFrames: number; exitFrames: number; isFirst: boolean;
}> = ({beat, panelBg, src, fromFrame, lead, lengthFrames, exitFrames, isFirst}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const o = beat.opts[0];
  const t = (frame - lead) / fps; // seconds since the beat's own start
  const ref = useRef<HTMLDivElement>(null);
  const L = useRef<unknown[] | null>(null);
  const m = mode(o, t);

  useLayoutEffect(() => {
    const st = ref.current;
    if (!st) return;
    if (!L.current) { decorate(st); L.current = prep(st); }
    draw(L.current, t);
  }, [t]);

  // 1) the incoming beat fades in over the outgoing one (no hard cut)
  const enter = isFirst ? 1 : interpolate(frame, [0, lead], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
  // 2) every graphic on this beat has finished leaving before the beat ends (no spill-over)
  const exit = interpolate(frame, [lengthFrames - exitFrames, lengthFrames], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.in(Easing.cubic)});
  const layer: React.CSSProperties = {opacity: 1 - exit, transform: `translateY(${exit * 14}px)`};

  let fl = 0;
  for (const g of o.flash) if (t >= g && t < g + 0.7) fl = Math.max(fl, 1 - (t - g) / 0.7);
  // panel (cream / light backgrounds) fades with the timeline instead of a CSS transition
  let panelOp = 0;
  for (const [, a, b2] of o.lay) panelOp = Math.max(panelOp, Math.min(eo(clamp((t - a) / 0.35)), 1 - eo(clamp((t - b2) / 0.35))));
  const capOff = o.capoff.some(([a, b2]) => t >= a && t < b2);
  const glitch = o.gl.some((g) => t >= g && t < g + 0.22);

  return (
    <AbsoluteFill style={{opacity: enter}}>
      <div ref={ref} className={`in ${o.cls || ''} m-${m}${glitch ? ' gl' : ''}`} data-m={m}>
        <OffthreadVideo src={src} trimBefore={fromFrame} muted className="vid" style={videoStyle(o, t, m)} />
        <div className={`panel ${panelBg}`} style={{opacity: panelOp}} dangerouslySetInnerHTML={{__html: `${o.bgx || ''}<div class="pz"><div class="pzi">${o.pz || ''}</div></div>`}} />
        <div className="lz" style={layer} dangerouslySetInnerHTML={{__html: o.lz || ''}} />
        <div className="capt" style={{...layer, visibility: capOff ? 'hidden' : undefined}}><Captions phrases={beat.phrases || []} t={t} /></div>
        <div className="fl" style={{opacity: fl}} />
        <div className="fx" dangerouslySetInnerHTML={{__html: o.fx || ''}} />
      </div>
    </AbsoluteFill>
  );
};

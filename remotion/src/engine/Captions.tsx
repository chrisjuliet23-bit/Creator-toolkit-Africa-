import React from 'react';
import {Easing, interpolate} from 'remotion';
import type {Caption} from './types';

// House caption: C1 editorial stack, SLIDE UP (0.28 s, whole caption at once). No blur-in: it was unreadable.
export const Captions: React.FC<{caps: Caption[]; t: number}> = ({caps, t}) => {
  let ci = -1;
  caps.forEach((c, i) => { if (c.t <= t + 0.03) ci = i; });
  if (ci < 0) return null;
  const c = caps[ci];
  const p = interpolate(t - c.t, [0, 0.28], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.2, 0.8, 0.2, 1)});
  const runs: [number, string[]][] = [];
  c.w.forEach(([w, k]) => {
    if (runs.length && runs[runs.length - 1][0] === k) runs[runs.length - 1][1].push(w);
    else runs.push([k, [w]]);
  });
  return (
    <span style={{display: 'inline-block', transform: `translateY(${(1 - p) * 14}px)`, opacity: p}}>
      {runs.map(([k, ws], i) => (
        <React.Fragment key={i}>
          {i > 0 ? ' ' : ''}
          <i className={'run' + (k ? ' k' : '')}>
            {ws.map((w, j) => (
              <React.Fragment key={j}>{j > 0 ? ' ' : ''}{k ? <b className="cw">{w}</b> : <em className="cw">{w}</em>}</React.Fragment>
            ))}
          </i>
        </React.Fragment>
      ))}
    </span>
  );
};

import React from 'react';
import {Easing, interpolate} from 'remotion';

export type Word = {w: string; k: number; t: number};
const out = Easing.out(Easing.cubic);
const inn = Easing.in(Easing.cubic);
const ramp = (x: number, a: number, b: number, e: (n: number) => number) =>
  interpolate(x, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e});

// Smooth-flow captions (house C1 stack): each word slides up on its own spoken moment, the line builds
// in place (no reflow), and the outgoing line lifts away WHILE the next one arrives, so the motion never stops.
const WORD_IN = 0.2; // s, quick ease-out per word
const LINE_OUT = 0.12; // s, outgoing line lifts away and finishes exactly as the next line's first word lands

const Line: React.FC<{words: Word[]; t: number; leave: number}> = ({words, t, leave}) => {
  const runs: [number, Word[]][] = [];
  words.forEach((w) => {
    if (runs.length && runs[runs.length - 1][0] === w.k) runs[runs.length - 1][1].push(w);
    else runs.push([w.k, [w]]);
  });
  return (
    <span style={{position: 'absolute', left: 0, right: 0, top: 0, opacity: 1 - leave, transform: `translateY(${-leave * 12}px)`}}>
      {runs.map(([k, ws], i) => (
        <i key={i} className={'run' + (k ? ' k' : '')}>
          {ws.map((w, j) => {
            const p = ramp(t, w.t - 0.03, w.t - 0.03 + WORD_IN, out);
            const st: React.CSSProperties = {opacity: p, transform: `translateY(${(1 - p) * 10}px)`};
            return (
              <React.Fragment key={j}>
                {j > 0 ? ' ' : ''}
                {k ? <b className="cw" style={st}>{w.w}</b> : <em className="cw" style={st}>{w.w}</em>}
              </React.Fragment>
            );
          })}
        </i>
      ))}
    </span>
  );
};

export const Captions: React.FC<{phrases: Word[][]; t: number}> = ({phrases, t}) => {
  let pi = -1;
  phrases.forEach((p, i) => { if (p[0].t - 0.03 <= t) pi = i; });
  // the outgoing line keeps showing until the next line starts, while it lifts away
  if (pi < 0) return null;
  const nextStart = pi + 1 < phrases.length ? phrases[pi + 1][0].t - 0.03 : Infinity;
  return (
    <>
            <Line words={phrases[pi]} t={t} leave={nextStart === Infinity ? 0 : ramp(t, nextStart - LINE_OUT, nextStart, inn)} />
    </>
  );
};

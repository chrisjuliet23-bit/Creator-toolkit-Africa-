import React from 'react';
import {AbsoluteFill, Audio, Sequence, useCurrentFrame, useVideoConfig} from 'remotion';
import './engine.css';
import '../fonts';
import {BeatStage} from './Beat';
import type {Beat} from './types';

export type ReelProps = {
  beats: Beat[]; video: string; sfxBase: string; glide: string; totalFrames: number;
  leadFrames?: number; exitFrames?: number;
};

// One continuous timeline: footage + beats (cross-faded, each with planned exits) + voice + sound effects.
export const MotionReel: React.FC<ReelProps> = ({beats, video, sfxBase, glide, totalFrames, leadFrames = 8, exitFrames = 10}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const starts = beats.map((b) => Math.round(b.o * fps));
  const ends = [...starts.slice(1), totalFrames];
  const sfx: [number, string][] = [];
  beats.forEach((b, i) => (b.opts[0].sfx || []).forEach(([t, id]) => {
    const f = Math.round((b.o + t) * fps);
    if (f <= ends[i] + 2) sfx.push([f, id === 'GLIDE' ? glide : id]);
  }));
  return (
    <AbsoluteFill className="root" data-cap="c5" data-ca="none" data-grad="gold" data-glow="soft" data-dep="soft"
      style={{['--gt' as string]: frame / fps} as React.CSSProperties}>
      {beats.map((b, i) => {
        const lead = i === 0 ? 0 : leadFrames;
        const from = starts[i] - lead;
        const bg = b.opts[0].bg.startsWith('@') ? beats[5].opts[0].bg : b.opts[0].bg;
        return (
          <Sequence key={b.id} from={from} durationInFrames={ends[i] - from} premountFor={fps}>
            <BeatStage beat={b} panelBg={bg} src={video} fromFrame={from} lead={lead} lengthFrames={ends[i] - from} exitFrames={exitFrames} isFirst={i === 0} />
          </Sequence>
        );
      })}
      <Audio src={video} />
      {sfx.map(([f, id], k) => (
        <Sequence key={k} from={f}><Audio src={`${sfxBase}${id}.mp3`} /></Sequence>
      ))}
    </AbsoluteFill>
  );
};

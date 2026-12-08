import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {MAIN as POPPINS, ACCENT as SERIF} from './fonts';

// A glass card that springs in, counts 1 -> 20%, then exits BEFORE its scene ends (no spill-over).
const GlassCard: React.FC<{exitAt: number}> = ({exitAt}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = spring({frame: f, fps, config: {damping: 200}, durationInFrames: 18});
  const exit = interpolate(f, [exitAt, exitAt + 10], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.in(Easing.cubic)});
  const pct = Math.round(interpolate(f, [12, 40], [1, 20], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)}));
  return (
    <div style={{position: 'absolute', left: 72, right: 72, top: 1180, height: 516, borderRadius: 66, padding: 54,
      background: 'linear-gradient(135deg, rgba(26,26,30,.9), rgba(60,62,70,.85))', border: '3px solid rgba(255,255,255,.16)',
      boxShadow: '0 0 66px rgba(71,194,138,.42)', color: '#fff', fontFamily: POPPINS,
      opacity: enter * (1 - exit), transform: `translateY(${(1 - enter) * 60 + exit * 40}px)`}}>
      <div style={{fontSize: 33, fontWeight: 700, letterSpacing: 4, opacity: .85}}>UTILIZATION</div>
      <div style={{fontFamily: SERIF, fontSize: 190, color: '#47c28a', lineHeight: 1.1}}>{pct}%</div>
      <div style={{height: 21, borderRadius: 99, background: 'rgba(255,255,255,.18)', marginTop: 20}}>
        <div style={{height: '100%', width: `${pct}%`, borderRadius: 99, background: '#47c28a'}} />
      </div>
    </div>
  );
};

const Scene: React.FC<{bg: string; label: string}> = ({bg, label}) => (
  <AbsoluteFill style={{background: bg}}>
    <div style={{position: 'absolute', top: 300, width: '100%', textAlign: 'center', color: '#fff', fontFamily: SERIF, fontSize: 96}}>{label}</div>
    <GlassCard exitAt={62} />
  </AbsoluteFill>
);

export const SmoothTest: React.FC = () => (
  <TransitionSeries>
    <TransitionSeries.Sequence durationInFrames={80}><Scene bg="#1c1b1d" label="Scene one" /></TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: 10})} />
    <TransitionSeries.Sequence durationInFrames={80}><Scene bg="#3a1416" label="Scene two" /></TransitionSeries.Sequence>
  </TransitionSeries>
);

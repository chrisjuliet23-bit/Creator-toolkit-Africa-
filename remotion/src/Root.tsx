import {Composition} from 'remotion';
import {SmoothTest} from './SmoothTest';

export const RemotionRoot: React.FC = () => (
  <>
    {/* 1080x1920, 30 fps: the house format for Reels / TikTok / Shorts */}
    <Composition id="SmoothTest" component={SmoothTest} durationInFrames={150} fps={30} width={1080} height={1920} />
  </>
);

import React from 'react';
import {createRoot} from 'react-dom/client';
import {Player} from '@remotion/player';
import {CreditLimit, CREDIT_LIMIT_FRAMES} from '../credit-limit/CreditLimit';

const App = () => (
  <Player component={CreditLimit} durationInFrames={CREDIT_LIMIT_FRAMES} fps={30} compositionWidth={360} compositionHeight={640}
    controls showVolumeControls allowFullscreen clickToPlay doubleClickToFullscreen spaceKeyToPlayOrPause
    style={{width: '100%', aspectRatio: '9 / 16', borderRadius: 16, overflow: 'hidden', background: '#000'}} />
);
createRoot(document.getElementById('app')!).render(<App />);

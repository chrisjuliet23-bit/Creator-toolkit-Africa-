// House fonts (F5): Poppins = main, DM Serif Display = complementary. Bundled locally, so renders never depend on the network.
import {loadFont} from '@remotion/fonts';
import {asset} from './engine/asset';

export const MAIN = 'Poppins';
export const ACCENT = 'DM Serif Display';

for (const w of ['400', '500', '600', '700', '800']) {
  loadFont({family: MAIN, url: asset(`fonts/poppins-latin-${w}-normal.woff2`), weight: w});
}
loadFont({family: ACCENT, url: asset('fonts/dm-serif-display-latin-400-normal.woff2'), weight: '400'});
loadFont({family: ACCENT, url: asset('fonts/dm-serif-display-latin-400-italic.woff2'), weight: '400', style: 'italic'});

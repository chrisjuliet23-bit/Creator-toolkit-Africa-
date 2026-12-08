// House fonts (N7): Poppins = main, Playfair Display Italic = complementary (supporting). Bundled locally, so renders never depend on the network.
import {loadFont} from '@remotion/fonts';
import {asset} from './engine/asset';

export const MAIN = 'Poppins';
export const ACCENT = 'Playfair Display';
export const LEGACY_ACCENT = 'DM Serif Display';

for (const w of ['400', '500', '600', '700', '800']) {
  loadFont({family: MAIN, url: asset(`fonts/poppins-latin-${w}-normal.woff2`), weight: w});
}
loadFont({family: LEGACY_ACCENT, url: asset('fonts/dm-serif-display-latin-400-normal.woff2'), weight: '400'});
for (const w of ['500', '600', '700', '800']) {
  loadFont({family: ACCENT, url: asset(`fonts/playfair-display-latin-${w}-italic.woff2`), weight: w, style: 'italic'});
}

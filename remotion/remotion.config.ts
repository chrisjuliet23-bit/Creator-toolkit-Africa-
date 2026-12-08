import {Config} from '@remotion/cli/config';

// Use the browser already installed in this environment (no extra download).
Config.setBrowserExecutable('/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell');
// High-quality defaults for Reels/TikTok masters.
Config.setVideoImageFormat('png');
Config.setCodec('h264');
Config.setCrf(15);
Config.setPixelFormat('yuv420p');
Config.setConcurrency(4);

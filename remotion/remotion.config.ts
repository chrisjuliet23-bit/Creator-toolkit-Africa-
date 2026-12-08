import {Config} from '@remotion/cli/config';
import {existsSync} from 'node:fs';

// In the cloud workspace, reuse the browser that's already installed. On your own computer, Remotion downloads its own.
const CLOUD_BROWSER = '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell';
if (existsSync(CLOUD_BROWSER)) Config.setBrowserExecutable(CLOUD_BROWSER);
// High-quality defaults for Reels/TikTok masters.
Config.setVideoImageFormat('png');
Config.setCodec('h264');
Config.setCrf(15);
Config.setPixelFormat('yuv420p');
Config.setConcurrency(4);

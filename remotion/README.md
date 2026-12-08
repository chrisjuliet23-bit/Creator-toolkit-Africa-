# Remotion project (Jayframes motion edits)

One continuous timeline for talking-head Reels, so motion graphics enter, exit and transition smoothly with no overlap between scenes.

## What's installed (Remotion 4.0.549)
| Package | Job |
|---|---|
| `remotion`, `@remotion/cli` | The engine, the Studio (scrubbable timeline) and rendering |
| `@remotion/transitions` | Smooth scene changes (fade, slide, wipe) that never overlap |
| `@remotion/motion-blur` | Natural motion blur on fast moves, so they don't look choppy |
| `@remotion/media`, `@remotion/media-utils` | Frame-exact video and audio, durations, waveforms |
| `@remotion/captions` | Word-timed captions from a transcript |
| `@remotion/shapes`, `@remotion/paths` | Rings, cards, and line-draw graphs (for example the credit score line) |
| `@remotion/noise` | Subtle organic movement (light leaks, drift) |
| `@remotion/fonts` + Fontsource | House fonts F5 (Poppins + DM Serif Display), bundled locally in `public/fonts` |

## Commands
```bash
npm install
```
```bash
npm run studio
```
```bash
npx remotion render src/index.ts SmoothTest out/smooth-test.mp4
```

## Rules
- Format: 1080×1920, 30 fps, H.264 CRF 15, yuv420p (see `remotion.config.ts`).
- Every graphic has its own exit animation that finishes before its scene ends. Scene changes use `TransitionSeries`.
- Client footage, audio and renders go in `public/clients/`, which git ignores. They never go in this public repo.
- Licence: free for individuals and companies of up to 3 people. Larger teams need a Remotion company licence.

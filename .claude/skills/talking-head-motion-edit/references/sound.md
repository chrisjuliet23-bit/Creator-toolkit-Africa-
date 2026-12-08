# Sound

## The user's direction
- Sounds must be **soft, light, minimal and low**. Several originals were "too loud".
- Claude may source or make missing sounds itself.
- The "soft glide whoosh" (Swoosh 07 layered with a whisper glide) was rejected. The glide is now **Swoosh 07 on its own**.

## Rules (from the 8 reference Shorts, `sound-design-study.md`)
- A short click or pop (~40 ms) on most pop-ups, placed 1–2 frames before the visual.
- A riser (~200 ms lead) into big reveals. A whoosh on transitions.
- A bass impact on title cards and stamps. A tonal ding on money and notifications.
- Leave about 1 in 4 graphics silent. Never stack two whooshes.
- Density: 130–160 sounds per minute for tech and UI explainers, 30–55 per minute for music-led storytelling.

## The kit
- Default 23-role kit, picked from the user's own pack: `sfx-kit.md`. The full pack catalogue: `sfx-catalogue.md`.
- Soft processing: trimmed, a high-shelf cut of −4 dB above 7 kHz, peaks at −20 to −13 dBFS.
- Sounds.zip (16 soft UI sounds):
  - light click, UI tap, confirm tap, clean pop, notification ding;
  - air whoosh, Swoosh 07, whisper glide;
  - windy thud, low warning.
- Made by Claude: rising tone, zip strike, digital counter ticks.
- Still missing: a **real keyboard typing sound** (12_Typing is a placeholder), plus pen scribble and a dedicated riser.
- Sound effects library (42 sounds): https://claude.ai/artifact/9RY4ny16pjELUEhLuDQhGh

## Licences
- MA_ and Mountain Audio files need the user's Motion Array subscription.
- ES_ files need Epidemic Sound.
- The TubeRipper iPhone notification and the Pokemon sound are YouTube rips. Don't use them in client work.

## Mix
- Sound effects sit just above the voice. The mix's mean loudness should be within 1 dB of the voice alone.
- Final loudness: −14 LUFS, true peak −1 dB. AAC 320 kbps.
- In Remotion, each sound is an `<Audio>` in a `<Sequence from={frame}>`. Place it at the exact frame of its visual (see `MotionReel.tsx`).

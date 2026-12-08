---
name: talking-head-motion-edit
description: Turn a talking-head Short/Reel (9:16) into a motion-graphics edit in the user's house style, with animated chest captions, see-through pop-up graphics, soft sound design, option rounds and a frame-accurate 1080x1920 render. Use when the user sends a talking-head clip and asks for captions, motion graphics, pop-ups, text animations, sound effects, "give me options", or a final render.
---

# Talking-head motion edit

The system behind the "credit limit" Reel (video 24). It goes from footage to locked options to a final render. Work like a strategist and business partner: give clear steps, be honest, avoid jargon, and **always give options**.

## 0. Before you start
- Read `references/house-style.md`, which holds the locked look, and `references/libraries.md`, which lists every library with its codes and links.
- Ask any question that would change the edit, such as the platform, a brand colour or the goal. Don't guess.
- **Never render the final video until the user says to render.**

## 1. Intake (about 10 min)
1. Probe the clip with `ffprobe`. Keep the source resolution, usually 720x1280 or 1080x1920 at 30 fps.
2. Extract the audio and transcribe it with word timings. Use this to time captions to the word.
3. Split the script into **beats**: hook, stakes, concept, proof stat, pivot, example setup, result 1, verdict, twist, result 2, ending. Each beat gets a start time `o` in the source and one line of script, with key words in `[brackets]`.

## 2. Options rounds
For each beat, build **2–4 options** that draw on the libraries: captions C1–C15, text animations A1–A12, motion templates T1–T50, sounds 01–23 plus the new kit, and font pairs F1–F8.

Each option states three things:
- **what you see**, in one plain sentence;
- **the sound**, timed to the beat;
- **my pick**, always marked.

Publish one private preview page, built from `scripts/preview_engine.html`. It shows every beat as a playable stage on top of the real clip, with sound. The page has these switches:
- font pair
- caption style
- caption animation
- caption depth (Gaussian blur)
- gradient
- glow
- colours
- glide sound
- a "copy my picks" button

When feedback comes in:
- Lock the beats the user picks.
- Rebuild only the beats they change.
- Republish the same artifact so the link never changes.
- Repeat until every beat is locked.

The user's own words count as the brief. When they quote an option number that is ambiguous or cut off, **ask; don't assume.**

## 3. Rules that always apply (from the user)
- **Captions:** sit on the chest. They're animated, never touch the frame edges, and keep key words on one line. Every caption gets a soft Gaussian shadow behind it for depth. The caption animation is **slide up**, never blur-in, because blur-in reads as unreadable when captions change fast. Check that every caption is fully sharp for most of its time on screen.
- **Graphics:** below the chest and see-through, using glass or frosted cards. Never cover the face. Pop-ups have a glow.
- **Text:** shiny two-colour gradients on key words and hero numbers.
- **Sounds:** soft, low and minimal. One sound per visual event, and never stack two whooshes.
- **Fonts:** exactly two per video, a main font plus a complementary font, from the font library. The complementary font is for key words and big numbers only, one or two moments per beat.
- **Safe zones** on the 360x640 design stage (×3 = 1080x1920):
  - 24px side margins
  - nothing in the top 64px
  - nothing in the bottom 120px
  - a right-side gutter for platform buttons
- **When a beat repeats a graphic idea, reuse its style.** For example, beat 10's score line went inside the same glass card as beat 7, so the story reads as one thread.

## Engine
Build every new edit in Remotion (`remotion/` in this repo): one continuous timeline, 8-frame cross-fades between scenes, and an exit for every graphic. Animate everything from the frame number. Previews go out as a Remotion Player artifact the user can scrub. The older HTML preview and frame-capture pipeline below is kept for reference only.

## 4. Final render (only after "render it")
The render is frame-accurate: the browser draws each frame at time t, so it matches the preview exactly.

```bash
mkdir -p src frames
ffmpeg -i source.mp4 -vsync 0 -q:v 1 src/%05d.jpg
ffmpeg -i source.mp4 -vn -ac 2 -ar 48000 voice.wav
```

Render frames in 4 parallel workers, split by frame range. Then **re-render any beat that a split cut through**, starting from the beat's first frame, so caption animations don't restart.

```bash
PAGE=$PWD/preview/index.html SRC=$PWD/src OUT=$PWD/frames node scripts/render_frames.js 0 400
```

```bash
python3 scripts/mix_audio.py beats.json voice.wav preview/sfx mix.wav swoosh-07 51.22
```

```bash
ffmpeg -framerate 30 -i frames/%05d.png -i mix.wav -af loudnorm=I=-14:TP=-1:LRA=11 -c:v libx264 -preset slow -crf 15 -profile:v high -pix_fmt yuv420p -c:a aac -b:a 320k -shortest -movflags +faststart final-1080x1920.mp4
```

How `render_frames.js` works:
- It swaps the `<video>` for an `<img>` of the source frame.
- It calls `preview(beat, 0, t)`.
- It pauses every CSS animation and seeks it to the right time.
- It screenshots the 360x640 stage at deviceScaleFactor 3.

Quality checks before delivering:
- Make a contact sheet with one frame every 2 s and check every beat against the locked picks.
- Make sure the sound effects only just sit above the voice. The mean loudness of the mix should be within 1 dB of the voice alone.
- Keep a master file at CRF 15. For the artifact player, encode a CRF 17 copy straight from the frames, since files over 32 MB won't upload. Never re-encode from the master.

## 5. Deliver
- Give the final MP4 as a file and on a private artifact page with a player.
- List every link: the video, the preview, each library and this skill.
- Keep client footage, transcripts and renders **out of the public repo**. Only the reusable system goes there.
- Update `references/house-style.md` if the user changes a default.

## Files
- `references/house-style.md`: the locked style: fonts, captions, colour, glow, gradient and sound.
- `references/keyframes.md`: keyframe and interpolation types plus the house smoothness rules. **Read it before animating anything.**
- `references/libraries.md`: every library, what's in it, its codes and its links.
- `references/case-study-credit-limit.md`: video 24's beat-by-beat decisions and lessons.
- `scripts/preview_engine.html`: the preview page and animation engine. The `data-*` attributes are time-driven.
- `scripts/render_frames.js`: the frame-accurate renderer (Playwright).
- `scripts/mix_audio.py`: places the sound effects on the voice at each beat's times.

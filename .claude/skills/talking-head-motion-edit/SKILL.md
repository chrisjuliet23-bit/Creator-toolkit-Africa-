---
name: talking-head-motion-edit
description: Turn a talking-head Short/Reel (9:16) into a motion-graphics edit in the user's house style, with animated chest captions, see-through pop-up graphics, soft sound design, option rounds and a frame-accurate 1080x1920 render. Use when the user sends a talking-head clip and asks for captions, motion graphics, pop-ups, text animations, sound effects, "give me options", or a final render.
---

# Talking-head motion edit

The system behind the "credit limit" Reel (video 24). It goes from footage to locked options to a final render. Work like a strategist and business partner: give clear steps, be honest, avoid jargon, and **always give options**.

## Rule zero: libraries first, always (the user's rule, 8 Dec 2026)
For **every** fresh task (a reel, a design, a caption, a title, an end card, anything), start from the user's own libraries. Don't invent or rebuild from scratch.
1. Open `references/libraries.md` and use what's there:
   - the motion graphics library and the **T1–T50 motion templates**;
   - captions C1–C15 and text animations A1–A12;
   - fonts (N1–N7, F1–F8);
   - the sound kit;
   - the house colours, gradients and glow (`house-style.md`);
   - everything done before (case studies, past edits, `user-directives.md`).
2. Build every option from those references, and **label each option with its library code** (for example "T45 Phone UI").
3. **Always give options to pick from** (4 per line or item, one marked as my pick). Never just implement one version.
4. Only go outside the libraries when something truly isn't there, such as extra images or footage. Then say so and sort it out with the user first.
5. If a new look gets made, add it to the matching library so it can be reused next time.

## 0. Before you start
Read these first. They hold every instruction the user has given.
- `references/user-directives.md`: every update the user gave, dated, plus the **standing rules**. These override anything else.
- `references/fonts.md`: the two-font rule and the current pair, **Poppins (main) + Playfair Display Italic (supporting)**.
- `references/keyframes.md`: keyframe types and the **quick, eased, continuous** motion rule.
- `references/sound.md`: sound direction, the kit and the mix levels.
- `references/house-style.md`: the locked look.
- `references/libraries.md`: every library with its codes and links.

Ask any question that would change the edit, such as the platform, a brand colour or the goal. Don't guess. **Never render the final video until the user says to render.**

## 1. Intake (about 10 min)
1. Probe the clip with `ffprobe`. Keep the source resolution, usually 720x1280 or 1080x1920 at 30 fps.
2. Extract the audio and transcribe it with word timings. Use this to time captions to the word.
3. **Understand the message.** Write down the speaker's one core point, who it's for and the turn in the story. Restructuring means changing the motion and emphasis. **Never change, add or reorder his words.**
4. Split the script into **beats**: hook, stakes, concept, proof stat, pivot, example setup, result 1, verdict, twist, result 2, ending. Each beat gets a start time `o` in the source and one line of script, with key words in `[brackets]`.

## 2. Options rounds
For each beat, build **2–4 options** that draw on the libraries: captions C1–C15, text animations A1–A12, motion templates T1–T50, sounds 01–23 plus the new kit, and font pairs N1–N7 (Font library v2; v1 F1–F8 is older).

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
The full list is in `references/user-directives.md`. The essentials:
- **Captions:** sit on the chest. They're animated, never touch the frame edges, and keep key words on one line. Every caption gets a soft Gaussian shadow behind it for depth. Captions **flow smoothly**: each word eases up as it's spoken, and each line lifts away exactly as the next one lands. **Never use blur on letters.** Check that every caption is fully sharp for most of its time on screen.
- **Motion:** quick, eased keyframes. Every move flows into the next, with no chunks, dead stops or overlaps into the next scene. See `references/keyframes.md`.
- **Graphics:** below the chest and see-through, using glass or frosted cards. Never cover the face. Pop-ups have a glow.
- **Text:** shiny two-colour gradients on key words and hero numbers.
- **Sounds:** soft, low and minimal. One sound per visual event, and never stack two whooshes.
- **Fonts:** exactly two per video, a main font plus a supporting font, from the font library (`references/fonts.md`). The current pair is Poppins with Playfair Display Italic. The complementary font is for key words and big numbers only, one or two moments per beat.
- **Safe zones** on the 360x640 design stage (×3 = 1080x1920):
  - 24px side margins
  - nothing in the top 64px
  - nothing in the bottom 120px
  - a right-side gutter for platform buttons
- **When a beat repeats a graphic idea, reuse its style.** For example, beat 10's score line went inside the same glass card as beat 7, so the story reads as one thread.

## 4. Build, preview and render in Remotion
Everything is built in Remotion, in `remotion/` in this repo. The setup is one continuous timeline:
- each beat is a `<Sequence>` that starts 8 frames early and cross-fades in;
- every graphic exits over the beat's last 10 frames;
- CSS animations are driven by the frame number (`--gt`), so preview and render match exactly.

1. **Shared engine:** `remotion/src/engine/`. It contains `Beat.tsx`, `Captions.tsx`, `MotionReel.tsx`, `engine.ts`, `engine.css` and `fonts.ts`.
2. **Client project:** this is gitignored and never pushed. It lives in `remotion/src/clients/<project>/`:
   - `beats.json` (beats, plus caption phrases built with `scripts/remotion/phrases.py`);
   - the composition;
   - `entry.ts`.

   Footage and sounds go in `remotion/public/clients/`.
3. **Studio:**

   ```bash
   cd remotion && npx remotion studio src/clients/entry.ts
   ```

4. **Preview for the user:** build a Player page with `scripts/remotion/build_player.sh`. Use `scripts/remotion/player_main.example.tsx` as the entry template. Publish the page as a private artifact and republish to the same link every round.
5. **Final render (only after "render it"):**

```bash
npx remotion render src/clients/entry.ts <Comp> out/raw.mp4 --scale=3 --audio-codec=aac --audio-bitrate=320k
```

```bash
ffmpeg -i out/raw.mp4 -c:v copy -af loudnorm=I=-14:TP=-1:LRA=11 -c:a aac -b:a 320k -movflags +faststart out/final-1080x1920.mp4
```

Quality checks before delivering:
- Make a contact sheet with one frame every 2 s.
- Check frames around every scene change for overlap.
- Step through caption handoffs frame by frame.
- Make sure the sound effects only just sit above the voice.
- Keep a master file at CRF 15. The artifact copy uses CRF 18, since files must stay under 32 MB.

### Legacy pipeline (reference only)
The original HTML preview (`scripts/preview_engine.html`) used a frame-capture renderer (`scripts/render_frames.js`) and sound mixer (`scripts/mix_audio.py`). They're kept to read from, not to build with.

## 5. Deliver
- Give the final MP4 as a file and on a private artifact page with a player.
- List every link: the video, the preview, each library and this skill.
- Keep client footage, transcripts and renders **out of the public repo**. Only the reusable system goes there.
- Update `references/house-style.md` if the user changes a default.

## Files
- `references/user-directives.md`: every update the user has given, plus the standing rules. **Read first.**
- `references/fonts.md`: the font rule, the chosen pair, Font library v2 (N1–N7) and licences.
- `references/keyframes.md`: the user's keyframe direction, the engine's timings and the interpolation types.
- `references/sound.md`: sound direction, the kit, licences and mix levels.
- `references/house-style.md`: the locked style: fonts, captions, colour, glow, gradient and sound.
- `references/libraries.md`: every library, its codes and its links.
- `references/case-study-credit-limit.md`: video 24's decisions and lessons.
- `scripts/remotion/`: the Player build script, the player entry template and the caption phrase builder.
- `scripts/preview_engine.html`, `render_frames.js`, `mix_audio.py`: the legacy pipeline.

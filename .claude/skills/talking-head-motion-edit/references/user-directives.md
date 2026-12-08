# Every update the user gave (log)

These are the user's own instructions, in order, recorded in their words or close to them. **Standing rules** at the bottom are the ones that apply to every future edit. When a later update contradicts an earlier one, the later one wins, and it's marked here.

## How to work with them (always)
- Act as a social media strategist, content coach and business partner.
- Give actionable advice, examples and ideas they can use right away.
- Be clear, step-by-step and easy to understand. No "guru" jargon.
- Be honest and transparent. They're open to all feedback.
- If something is vague, ask clarifying questions before answering. Always give options and variants.

## 7 Dec 2026: references, templates and libraries
1. Build templates from their 8 reference videos. Result: 50 motion templates (T1–T50).
2. Sounds (Sounds.zip): check which ones fit and say what's missing. "I actually thought you can get the sounds that you need yourself." So Claude may source or make missing sounds.
3. Text: **shiny two-colour gradient** text, like the references.
4. Pop-ups must **glow**.
5. Save the work as separate libraries next to their motion graphics library: a **caption library**, a **text animation library** and a **sound effects library**.

## 7 Dec 2026: video 24 (credit limit Reel), base rules
6. Captions sit **on his chest**, are **animated**, and never touch the frame edges.
7. Graphics sit **below the chest** and are **see-through** (glass or frosted).
8. Colours come **from his set**: charcoal wall, hat red, painting teal, chain gold.
9. Sounds are **soft, low and minimal**.
10. **No final render until the user approves.**
11. Give options per beat that use the library captions, text designs and text animations, with glowing pop-ups and shiny gradient text. "You can ask me questions."

## 7 Dec 2026: round 6 notes
12. Beat 1 (hook): add an intro (a flare, transition or light leak) "not to cover the clip, but just to make it sharper since it's a hook". **Picked: option 3, flash in + punch.**
13. All captions, including beat 3: add **Gaussian blur for depth and weight**. This became a soft dark Gaussian *shadow* behind the text. See update 22: the blur must never be on the letters themselves.
14. Beat 4: **no captions, graphics only.** Picked option 2 (counting "≈165 points").
15. Beat 5: option 4 (cream bokeh). Gaussian blur under the text for weight. "Let's break" in a gradient that is **not gold**. Picked option 1, charcoal ink.
16. Beat 6: option 3 (window light). "That soft glide whoosh is the wrong sound."
17. Beat 7: a **card showing 20%**, with a subtle glow and a Gaussian glow, and **the numbers count up**. Picked option 3 (dark glass card + ring).
18. Beats 8, 9 and 11: option 1. Beat 9 also had the wrong glide whoosh.
19. **Fonts were "scattered and confused".** Use **two fonts per edit: a main font and a complementary font**, chosen from a **font library**.

## 7 Dec 2026: round 7
20. Beat 10: the score line animation must use **the same glass card style as beat 7 option 3**.
21. Locked picks:
    - fonts: Poppins + DM Serif Display (F5), later replaced by update 27
    - captions: editorial italic stack (C1)
    - caption depth: soft dark blur
    - glide sound: Swoosh 07
    - gradient: chain gold
    - glow: soft
    - colours: charcoal + hat red

## 7 Dec 2026: first render and the skill
22. Render the final video "in high quality". Consolidate the work into a **skill**, store it, and give links to the video, the skill and **all the libraries**.
23. Captions: "the blur is so much that … someone can't even read the full text. Let's not use blur. Let's use **slide up**, so that the text can be read before it disappears." **No blur-in animations, ever.**

## 8 Dec 2026: smoothness and Remotion
24. After watching: "so many irregularities, some of the motion graphics overlapped with the next scene. Some places feel so chunky." They asked which motion platform is used, Remotion or HyperFrames. **Decision: build in Remotion.**
25. Install Remotion and anything else needed for "a smooth timeline, a smooth video, not a chunky and overlapping video". They also want a **preview player page** they can view and scrub. Rebuild the Reel in Remotion. Install Node.js if needed.
26. **Transcribe the audio and understand the message** the speaker is trying to pass across before structuring. **Understand keyframes**: "keyframes are what makes an animation smooth … I want my animation to be very smooth." Learn the kinds of keyframes and what each one does. See `keyframes.md`.
27. Font library v2:
    - Pairs from their screenshots: Archivo + Abril, Shadow Light + Balboa, Arial Bold + Sans Uber, ID Grotesk + Times, Athelas + Moara, Tempting + Inter.
    - Other fonts to use: SF Pro (sans), Playfair Display, Helvetica (sans), Poppins (sans), Tempting (script).
    - Every edit uses **two fonts: one main, one complementary (supporting)**.
    - See `fonts.md`.
28. **Chosen font: Poppins (main) + Playfair Display Italic (supporting).**
29. "You shouldn't put words in his mouth." Restructuring means the motion, not the script. "Make the motions **flow simultaneously, not to break or be in chunks**. Use **quick keyframes** to make the animation very smooth."
30. **Save every update and put it in the skill**, including the keyframes and the font. That's this file.

## 8 Dec 2026: voiceover reels (brand ad from a VO + logo)
- The user can send only a voiceover and a logo and ask for a reel. Listen to the VO (transcribe it) and understand the message first.
- Draw on every library (motion, fonts, captions, sound) to make it look professional. Ask for anything else you need.
- Give **4 options for every line** of the VO, with a pick marked. Use quick, smooth keyframes, and build in Remotion.
- For this kind of edit the user chose:
  - motion graphics mixed with free-licence stock clips (Mixkit);
  - fonts matched to the client's logo (for example, Montserrat main + Poppins Italic supporting);
  - voice plus sound effects only, with no music bed;
  - an end card with the contact details they provide.
- Engine: `remotion/src/engine/kit.tsx` (Words, Phr, Clip, Pop, Rise, Wipe, Badge, Arcs, Beat/Out).
- **Options page layout (the user's rule, 8 Dec):** every line gets its own row of 4 previews, one per option, each playing just that line with the voiceover. Not one shared player with switches.
  - Each card shows the option letter, my ★ pick, its **motion-library code** (T1–T50), a description and a "Choose" button.
  - Add a full-reel player that uses the chosen options, and a "Copy my picks" button.
  - Pass the tap into `player.play(e)` so phones allow the sound.
- **Use the motion graphics library visibly:** build options from the T1–T50 templates and label each with its code.

## 8 Dec 2026: libraries first, always
> "For every design … anything I tell you to come up with, you need to go to my reference … use the motion graphics library … give me options to pick from … I don't want you to always rebuild … always refer to all my libraries whenever I give you a fresh task … except when you need extra images, then we'll sort it out."

## Standing rules (apply to every edit)
- **Libraries first (rule zero):**
  - every fresh task starts from the user's libraries: motion graphics, T1–T50 templates, captions, text animations, fonts, colours, sounds and past work;
  - options are built from them and labelled with their codes;
  - always give options to pick from;
  - never rebuild from scratch unless something isn't in the libraries (for example, extra images). Agree that with the user first.
- **Process:** transcribe, then understand the message, then split into beats, then give options per beat (2–4, my pick marked), lock the picks, preview in the player, and render only on approval.
- **Never change his words.** Don't reorder or rewrite the speaker's script unless the user asks. "Restructure" means the motion and flow.
- **Captions:**
  - on the chest, away from the edges, key words on their own line;
  - short lines: a small lead-in line plus the key words in the supporting font;
  - words ease up as they're spoken, and the next line hands off smoothly;
  - soft dark shadow for depth;
  - **never blur the letters**.
- **Graphics:**
  - below the chest, see-through glass or frosted, never covering the face;
  - pop-ups glow;
  - numbers count up;
  - related numbers reuse the same card style.
- **Text:** shiny two-colour gradients on key words and hero numbers. A pivot beat may use a non-gold gradient.
- **Fonts:** exactly two. Main is Poppins and supporting is Playfair Display Italic, unless the user picks another pair from Font library v2.
- **Motion:**
  - quick, eased keyframes (see `keyframes.md`);
  - everything flows into the next;
  - every graphic exits before its scene ends;
  - scenes cross-fade;
  - no hard pops, no blur entrances, nothing spilling into the next scene;
  - all built on one Remotion timeline.
- **Sound:** soft, low and minimal, from their kit (see `sound.md`). The glide is Swoosh 07, alone. Never stack whooshes.
- **Colours:** from the speaker's set. Default is charcoal + hat red with a chain-gold gradient and soft glow.
- **Quality:**
  - 1080×1920 at 30 fps, CRF 15 master, −14 LUFS;
  - check every scene change frame by frame and at full speed;
  - give a scrubbable player link for review.
- **Privacy:** client footage, transcripts and renders never go in the public repo.

## 8 Dec 2026: animation over captions (voiceover reels)
The user's words: "I don't want captions. I want animations to pass the message across… use motion graphics to explain everything that is going on in this video. You can use caption where necessary, but so many captions that you added were not necessary."
- For voiceover reels and ads, act out each line with animated objects, icons, scenes, UI and diagrams. Don't repeat the voiceover as on-screen text.
- Text appears only where it is truly needed: logo or brand banner, contact details, CTA button.
- The animated object set lives in `remotion/src/engine/objects.tsx`: House, Office, Sofa, Tap, Socket, Washer, PaintWall, Calendar, Clock, Person, StressCloud, Toolbox, Shield, Gear, Sparkles, Heart, Bulb, Wrench, PhoneRing, Pin, Magnifier, Gauge, Link. Place them with `<Obj x y size at out>`.
- Layouts still come from the T-library, and options are still 4 per line.

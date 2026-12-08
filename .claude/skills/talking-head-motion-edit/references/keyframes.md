# Keyframes: how smooth motion is made

## The user's direction (8 Dec 2026)
> "Keyframes are what makes an animation smooth … I want my animation to be very smooth. Understand the different kinds of keyframes and their function."
> "Make the motions flow simultaneously, not to break or be in chunks. Use quick keyframes to make the animation very smooth."

What that means in practice:
- **Quick:** most moves take 6–12 frames.
- **Eased:** never linear on position or scale.
- **Continuous:** the next motion starts as the last one settles. No dead stops, no hard pops, no blur entrances, and nothing cut off by a scene change.

## Timings used in the engine (Remotion)
| Element | Keyframes |
|---|---|
| Caption word | Eases up 10 px with an ease-out cubic over 0.2 s, starting 1 frame before the word is spoken |
| Caption line handoff | The outgoing line lifts 12 px and fades with an ease-in cubic over 0.12 s, finishing as the next line's first word lands |
| Graphic entrances (`up`, `left`, `pop`, `fade`, `stamp`) | 0.3–0.45 s with an ease-out cubic. `pop` springs with a small overshoot (back 1.7). `blur` is now a soft 10 px rise with no blur |
| Graphic exit (`data-out`) | 0.25 s ease-in-out |
| Every beat's graphics leaving | The last 10 frames of the beat, ease-in cubic, sliding down 14 px and fading |
| Scene change | The incoming beat cross-fades over 8 frames, ease-in-out cubic |
| Zoom punches | At least 0.22 s, with an ease-out or ease-in-out |
| Counters, bars, rings | Ease-in-out between keyframes, so numbers speed up and settle |
| Gold shine and glow loops | Driven by the timeline clock (`--gt`), so they never stutter |

A **keyframe** fixes a value (position, scale, opacity, rotation, blur, a count) at a moment in time. The software fills in every frame between two keyframes. This in-between is called **interpolation**. How it fills them in decides whether motion looks smooth or chunky.

## The kinds of keyframe (interpolation types)
| Type | What the motion does | Use it for | In Remotion |
|---|---|---|---|
| **Linear** | Constant speed, with a hard start and stop. Looks robotic | Counters ticking, progress bars, a slow constant drift | `interpolate(f, [a, b], [x, y])` |
| **Ease in** | Starts slow, speeds up | Things **leaving** the screen (exits) | `easing: Easing.in(Easing.cubic)` |
| **Ease out** | Starts fast, slows into place | Things **arriving** (entrances, pop-ups landing). The most used | `easing: Easing.out(Easing.cubic)` |
| **Ease in-out** | Slow, fast, slow | Moves from A to B on screen, camera pushes, cross-fades | `easing: Easing.inOut(Easing.cubic)` |
| **Bezier (custom curve)** | Hand-shaped speed curve, like the graph editor in After Effects or CapCut | The house feel: a snappy start and a long soft landing `(.2,.8,.2,1)` | `easing: Easing.bezier(.2, .8, .2, 1)` |
| **Hold (step)** | Jumps to the next value with no in-between | Hard cuts, text swaps, glitch frames, stop-motion | `Easing.step0` / `Easing.step1` |
| **Spring (physics)** | Settles like a real object, with an optional small overshoot | Cards, chips and icons popping in. Feels alive | `spring({frame, fps, config: {damping: 200}})` (no bounce) or `{damping: 12}` (bounce) |
| **Overshoot / back** | Goes slightly past the target, then returns | Playful pops and stamps, used sparingly | `Easing.back(1.7)` |
| **Auto / continuous bezier** | Smooth speed *through* a middle keyframe, with no stop | Paths with several points, like a line graph drawing | Chain values: `interpolate(f, [a, b, c], [x, y, z], {easing: Easing.inOut(...)})` |

## Rules that make motion smooth (house rules)
1. **Never go linear on position or scale.** Ease out on the way in, ease in on the way out.
2. **Every element gets an exit keyframe** that finishes 2–4 frames before its scene ends. Nothing may be cut off mid-move.
3. **Timing:**
   - pop-ups and chips: 8–12 frames (0.27–0.4 s);
   - cards: 12–18 frames;
   - scene cross-fades: 8 frames;
   - captions: 8 frames, sliding up.
4. **Stagger, don't stack.** Items in a list start 3–5 frames apart, so the eye follows them one by one.
5. **Small distances.** Slide 10–30 px on the 360-wide stage. Big moves look cheap.
6. **Motion blur** on anything that moves fast (whips, zooms). Use `@remotion/motion-blur`.
7. **Animate from the clock, never from the browser.** Every value is a function of the frame number. This is why we moved to Remotion.
8. **Anticipation and follow-through.** A tiny pull-back before a big move, and a soft settle after it.
9. **Overlap actions.** The next element starts while the last one is still settling (2–4 frames). That keeps the flow continuous.
10. **Check at full speed and frame by frame**, especially around every scene change.

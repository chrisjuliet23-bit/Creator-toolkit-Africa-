# My libraries (saved 7 Dec 2026)

| Library | What's in it | Live page (private to me) |
|---|---|---|
| Caption library | 15 caption styles for words on the chest while he talks (C1–C15) | https://claude.ai/artifact/PfS9d2DCaH6R5yi9EoK1nA |
| Text animation library | 13 title, hook, name-tag and end-card animations (A1–A13) | https://claude.ai/artifact/GwGewUTuxfMEdoByHBJoDA |
| Sound effects library | 42 soft sounds grouped by job, with play and save buttons | https://claude.ai/artifact/9RY4ny16pjELUEhLuDQhGh |
| Motion templates (all 50) | Captions, titles, explainers, UI explainers, layouts (T1–T50) | https://claude.ai/artifact/P4RVyvBQqbQPi9BYLBWTLp |

All templates come from the 8 reference videos. Every page has a shiny two-colour gradient switch (Gold, Peach, Blue-violet, Lime-teal, Hat red, Off) and a pop-up glow switch (Soft, Breathing, Off).

## Source files
- `templates/gen.py`: the 50 templates (placement, motion, background, sound, use).
- `templates/tpl.html`: the page and animation engine.
- `templates/build.py`: builds the 50-template page plus the caption and text animation libraries.
- `templates/snd.py`: how the sounds from Sounds.zip were trimmed and softened, and how the 3 new sounds (rising tone, zip strike, digital ticks) were made.
- `sfx/`: the sound effects library page.

## Sound notes
- Sounds pack 2 (Sounds.zip, 16 files) has been added to the kit in `sfx-kit.md`.
- Still missing: a real keyboard typing sound.

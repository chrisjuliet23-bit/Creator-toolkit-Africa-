# Fonts

## The rule (from the user)
Every edit uses **exactly two fonts**:
- **Main font:** captions, labels, cards, lists and numbers. About 90% of the text. Always a clean, readable sans.
- **Complementary (supporting) font:** key words, titles and hero words only, one or two moments per scene. Script, serif or display.
- Never add a third font. To vary the look, change the weight or size instead.
- Script fonts never carry captions or numbers. Use them for one word at a time.

## Current choice (8 Dec 2026)
**N7 "Friendly premium": Poppins (main) + Playfair Display Italic (supporting).**

| Use | Font | Weight |
|---|---|---|
| Captions (lead-in line), labels, cards, numbers | Poppins | 500–800 (captions 600, numbers 700) |
| Key words in captions, titles such as "Let's break it down." | Playfair Display Italic | 700 |

In Remotion, the fonts are bundled in `remotion/public/fonts` and loaded in `remotion/src/fonts.ts`. The engine reads the CSS variables `--fm` (main), `--fc`/`--fcs`/`--fcw` (supporting) and `--fn`/`--fnw` (numbers) from `.root` in `remotion/src/engine/engine.css`.

## Font library v2: pairs from the user's screenshots
Link: https://claude.ai/artifact/D4MNKw4SDYHV8KSZNM3q9j

| Code | Screenshot pair | Main (renders with) | Supporting (renders with) | Mood and use |
|---|---|---|---|---|
| N1 | Archivo + Abril | Archivo | Abril Fatface | Editorial bold: finance, business, news |
| N2 | Shadow Light + Balboa | Oswald (stand-in for Balboa) | Shadows Into Light | Handwritten creator: lifestyle, travel, stories |
| N3 | Arial Bold + Sans Uber | Arimo (stand-in for Arial) | Archivo Black (stand-in for Sans Uber) | Loud and clean: hooks, results, tips |
| N4 | ID Grotesk + Times | Hanken Grotesk (stand-in for ID Grotesk) | Tinos (stand-in for Times) | Newsroom: money, law, health |
| N5 | Athelas + Moara | Anton (stand-in for Moara) | Crimson Pro Italic (stand-in for Athelas) | Bold storyteller: motivation, statements |
| N6 | Tempting + Inter | Inter | Great Vibes (stand-in for Tempting) | Elegant contrast: beauty, fashion, luxury |
| **N7** | **Poppins + Playfair Display** | **Poppins** | **Playfair Display Italic** | **Friendly premium: coaching, education, personal brand. CHOSEN** |
| F5 | (v1) | Poppins | DM Serif Display | The earlier pick for video 24, kept for comparison |

The older Font library (v1, F1–F8) is at https://claude.ai/artifact/NNUHjjh8BSfdmZL6vCYJ2i.

## Fonts the user named, and licences
| Font | Type | Licence | What to render with |
|---|---|---|---|
| SF Pro | Sans | Apple only: licensed for Apple app design, not client videos | Inter |
| Helvetica | Sans | Paid (Monotype) | Inter, or Helvetica if the user owns the licence |
| Arial | Sans | Licensed (Monotype) | Arimo (identical letter widths, free) |
| Poppins | Sans | Free (Google) | Poppins |
| Playfair Display | High-contrast **serif**. Its italic looks script-like, but it isn't a script | Free (Google) | Playfair Display |
| Tempting | Script | Commercial (free for personal use only) | Great Vibes, or Tempting if the user buys a licence |
| Balboa, Moara, ID Grotesk, Sans Uber | Display / grotesk | Commercial | Oswald, Anton, Hanken Grotesk, Archivo Black |
| Times, Athelas | Serif | Licensed / Apple system font | Tinos, Crimson Pro |

If the user sends licensed font files, put them in `remotion/public/fonts` (or `public/clients/fonts` if the licence is per-client) and register them in `fonts.ts`.

## The user's favourite single fonts (earlier notes)
Anton, Playfair Display (italic), Bodoni Moda (italic), Figtree, Archivo Black. For the Jayframes brand, Playfair Display for headlines.

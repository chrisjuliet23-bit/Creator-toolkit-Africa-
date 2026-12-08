# House style (locked 7 Dec 2026, credit-limit Reel)

These are the defaults. Start every new edit from them, and still offer 2–4 alternatives for the user to pick from.

## Fonts: N7 "Friendly premium" (chosen 8 Dec 2026; replaces F5)
- **Main font:** Poppins, used for captions, labels, cards and lists (about 90% of the text).
- **Complementary (supporting) font:** Playfair Display Italic 700, for key words only.
- Numbers use Poppins 700.
- Never add a third font. To vary the look, change the weight or size instead.
- Other pairs are in Font library v2 (N1–N7, see `fonts.md`); v1 (F1–F8) is older. The user's favourite single fonts are Anton, Playfair Display italic, Bodoni Moda italic, Figtree and Archivo Black.

## Captions
- **Style:** C1, the editorial italic stack. Key words are in the complementary font with the gradient; other words are smaller, in the main font.
- **Animation:** smooth flow. Each word eases up 10 px over 0.2 s at the moment it's spoken, the line builds in place with no reflow, and the outgoing line lifts away over 0.12 s, finishing exactly as the next line's first word lands. Lines are short: a small lead-in line plus the key words. **No blur-in animations on captions**: on 7 Dec 2026 the user found word-by-word blur unreadable, because captions change every ~0.5 s and the words never fully sharpen.
- **Depth:** a soft dark blur, which is a Gaussian drop shadow behind the text. The other options are frost, glow and none.
- **Placement:** on the chest (about y 300–340 on the 360x640 stage), centred, never touching the edges, with each key-word run kept on one line.
- **Sound:** no caption pop by default.

## Colour, gradient and glow
- **Palette:** "Charcoal + hat red": `#1c1b1d`, `#e0393e`, `#ffffff`. Semantic green for good numbers is `#47c28a`.
- **Gradient:** "Chain gold" `#b9832f → #f6d27a → #fff6d6`, with a slow shine. On light panels use the dark variant.
- **Pivot beats:** may use their own non-gold gradient. Video 24 beat 5 used charcoal ink.
- **Glow:** soft glow on pop-ups (box-shadow glow plus a Gaussian-blurred halo).

## Graphics
- See-through: dark glass or frosted cards that sit below the chest.
- Card recipe (from beat 7): a 286px wide card with an `rgba(26,26,30,.9)` to `rgba(60,62,70,.85)` gradient, a 1px white edge at 16% opacity, and a 22px radius. Behind it sits a radial halo blurred by 16px, plus a thin glow edge.
- Numbers count up: `data-count`. Bars and rings fill along with the count.

## Sound
- Sounds are soft, low and minimal. The kit is high-shelf cut and peaks at −20 to −13 dB.
- The glide sound is Swoosh 07, on its own. Never layer it with a whisper glide.
- Intro: a flash click under the "flash in and punch" opener.
- Still missing: a real keyboard typing sound. 12_Typing is a placeholder.

## Layout
- Design stage: 360x640, rendered ×3 to 1080x1920 at 30 fps.
- 24px side margins, nothing in the top 64px or bottom 120px, and keep the right-side platform buttons clear.

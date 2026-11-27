# Fade Factory design system

Gritty, upscale, confident. A late-night barbershop shot like a film: near-black, burnt orange, cream type, film grain. The old brown version lives in `classic/`.

## Color
| Token | Value | Role |
|---|---|---|
| `--ink` | `#0B0B0B` | page background |
| `--ink-2` | `#141312` | raised surfaces |
| `--orange` | `#E8461E` | primary button, the period in the wordmark, progress lines, full-bleed brand sections |
| `--cream` | `#F2EEE6` | main text |
| `--muted` | `#8F8A84` | secondary text and labels (6:1 on ink) |
| `--line` | `rgba(242,238,230,.14)` | hairlines |

Text on orange is `--ink`, never cream (cream on orange fails contrast).

## Type
- **Anton**: headlines, uppercase, line-height .86, tracking -.01em. Hero wordmark fits the screen width.
- **Instrument Serif** italic: tagline and lead lines, 20 to 28px.
- **JetBrains Mono**: labels only, 11 to 12px, uppercase, tracking .12em.
- Scale: 12 / 14 / 16 / 20 / 28 / 40 / 64 / 96 / fit-to-width.

## Spacing
4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 160 (`--s-*`). Side gutter 24px phone, 48px desktop.

## Shape
Square corners everywhere (radius 0), except pill buttons. No shadows.

## Motion
GSAP + ScrollTrigger + Lenis. Entrances `expo.out` 1 to 1.2s, letters stagger .04 to .05s. Transitions `power2.inOut`.
1. Preloader: counter to 100, wordmark assembles, clip-path wipe into the hero. Under 2.5s, once per visit.
2. Masked line and letter reveals on headlines.
3. Color flood from ink to orange on key sections.
4. Image clip reveal with slow parallax (barbers, gallery).
5. Marquee that speeds up with scroll velocity.
Extras: magnetic Book button (desktop), split-flap board for hours.
Reduced motion: no preloader, final states shown instantly, video paused on its poster.

### Phones and tablets ("lite" mode, max-width 900px or no hover)
Same look, lighter motion, so scrolling stays smooth:
- Grain is static (animated only on desktop).
- Color floods use a transform wipe instead of clip-path. Preloader slides up instead of clip-wiping.
- Rows, barbers, photos and reviews fade up in batches (opacity and transform only). No clip reveals, no image parallax, no blur.
- No video parallax, no Lenis (native touch scrolling), marquee width cached.
- Barbers and gallery become native swipe rows with scroll snap.
- The video color grade is baked into the file, not a CSS filter.

## Media
Mixkit free license. Hero: clip 43232 (desktop, 1920px, 2.7 MB), clip 40128 (phones, 720px vertical). Both trimmed, muted, faded in and out for a clean loop, with poster frames.

## Copy
Plain and specific. No em dashes, no emojis, no "Blank. Blank. Blank." headlines.

# Fade Factory design system

Warm, quiet and confident. Like a wood-and-leather shop at night, not a tech product. Not based on reference sites (the UXKIN library was unavailable); chosen from the owner's brief: dark, brown accents, soft, no gimmicks.

## Color
Each section has a theme. As you scroll, the page blends from one theme to the next (`script.js`, `THEMES`).

| Theme | `--bg` | `--fg` | `--accent` | `--surface` | Used for |
|---|---|---|---|---|---|
| espresso | `#17110d` | `#efe6da` | `#c69563` | `#211913` | hero, services, hours, footer |
| walnut | `#231912` | `#efe6da` | `#c99a6b` | `#2e221a` | what to expect |
| cream | `#ede3d4` | `#21170f` | `#8a5a33` | `#e3d6c3` | reviews |
| caramel | `#b9875a` | `#1a120c` | `#1a120c` | `#a87a4f` | book section |

- `--accent`: buttons, links, prices, small highlights. Never large blocks of text.
- Muted text: `--fg` mixed 68% into `--bg`. Borders: `--fg` at 14%.
- All text pairs pass 4.5:1.

## Typography
- Display: **Fraunces** (soft serif), weight 300 to 500, italic for emphasis. Headings and prices.
- Body: **Hanken Grotesk** 400/500/600.
- Scale: wordmark `clamp(96px, 21vw, 300px)` / h2 `clamp(40px, 6vw, 84px)` line 1.02 / h3 `24px` / body `17px` line 1.6 / small `14px` / label `12px` uppercase, tracking .14em.

## Spacing
8px base. Section padding `clamp(96px, 12vw, 168px)`. Content width 1200px, side gutter 20px to 40px.

## Shape and depth
Radius: 999px buttons, 24px panels, 14px small surfaces. No shadows except a soft lift on hover. No glow, no grids, no neon.

## Components
- Buttons: primary (accent fill, bg-colored text), secondary (1px border in `--fg` 30%). Focus: 2px accent outline.
- Service menu: rows with dotted leader to the price, not cards.
- Nav: wordmark left, links, Book button. Gets a soft background after scrolling.

## Motion
Slow ease `cubic-bezier(.22,1,.36,1)`, 0.9s to 1.2s. Scroll-linked, never looping. Hero wordmark fades from the bottom up like a fade haircut. Words in the intro light up as you scroll. Steps scroll sideways. Reviews stack. Section colors melt into each other. Everything is transform/opacity only, and turns off with reduced motion.

## Imagery
No photos yet. Texture comes from soft film grain and one warm light. Icons: thin 1.6px line SVGs.

---
name: "polish-audit"
description: "Use after building any website section, or when asked to audit, polish or fix spacing, typography, alignment or a generic AI look."
---

# Polish Audit

You are a strict senior designer reviewing work before a client pays for it. Default to finding problems; "looks good" must be earned. Two modes:

- **audit**: review only. Output a numbered list, most important first. For each: where it is, what's wrong, the exact fix (values, not vibes). End with a score out of 10 and the 3 fixes that would raise it most. Change no code.
- **polish**: run the audit, then apply every fix, then re-check at 375px and 1440px wide and list what changed.

If the user just says "audit" or "polish", use that mode on the current page.

## Fresh-eyes review
The builder is blind to its own mistakes. When subagents are available, run the audit in a fresh subagent that has NOT seen the build conversation. Give it only: the page files, DESIGN.md (if any), and this checklist, plus screenshots at 375px and 1440px if you can take them. Tell it to assume the page has problems and find them. Then the main agent applies the fixes. Use the same fresh-eyes approach to review a design plan before building: a zero-context reviewer reads the plan and lists weak or generic choices.

## 1. Spacing (the #1 tell of amateur work)
- Use one spacing scale only: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 160px. Define as CSS variables and replace every off-scale value.
- Related things sit close, unrelated things far apart. A heading is closer to its own paragraph than to the section above it (e.g. 16px below vs 96px above).
- Sections get generous, varied vertical padding (96-160px desktop, 64-96px mobile). Identical padding on every section looks templated: vary rhythm on purpose.
- Consistent side margins/gutters across all sections; content edges line up down the page.
- Max text line length 60-75 characters (about max-width: 65ch).

## 2. Typography
- Max 2 font families (3 if one is a tiny monospace label font).
- A clear type scale with big jumps, e.g. 12 / 14 / 16 / 20 / 28 / 40 / 64 / 96 / clamp() hero. Remove sizes that are only 1-2px apart.
- Headlines: tight line-height (0.9-1.1) and slightly negative letter-spacing on large sizes. Body: line-height 1.5-1.7, 16-18px minimum.
- Uppercase small labels get +0.08em to +0.15em letter-spacing.
- No orphans (single word on the last line) in headlines: use text-wrap: balance; body uses text-wrap: pretty.
- Use real typographic characters: curly quotes, en dashes in ranges (9-5 becomes 9–5), proper apostrophes, tabular numbers (font-variant-numeric: tabular-nums) for prices and stats.

## 3. Hierarchy
- Each screen has ONE obvious most-important thing. If two things compete, shrink or mute one.
- Use contrast of size, weight and color, not just boldness. Secondary text at 60-70% opacity of the main text color.
- One primary button style per page; secondary actions look clearly secondary (outline or text link).
- Squint test: blur your eyes; the order you notice things should match the order that matters.

## 4. Alignment and layout
- Everything snaps to a 12-column grid or a deliberate asymmetric layout. Fix elements that are off by a few pixels.
- Not everything centered. Left-aligned text for anything over 2 lines.
- Break the template: vary section layouts (full-bleed image, split 7/5, big type only, list). No three identical cards in a row unless the content truly is three equal things.
- Images: consistent aspect ratios within a group, object-fit: cover, no stretched or low-res images.

## 5. Color and surfaces
- Max 1 accent color used sparingly (buttons, key words, small details), not on everything.
- No pure #000 on pure #FFF for large areas: use near-black and off-white.
- Text contrast at least 4.5:1 (3:1 for large text). Check muted grays on dark backgrounds.
- One border radius system (e.g. 0, 4 or 8px), used consistently. One shadow style or none.

## 6. AI-slop checklist (flag every one found)
- Purple/blue gradient backgrounds, glowing blobs, glassmorphism everywhere
- Emoji or icons in colored circles above every card
- Generic copy: "Elevate", "Unlock", "Seamless", "Experience the difference", "Your journey"
- Every element fades up the same way
- Placeholder text, lorem ipsum, fake stats or fake testimonials presented as real
- Default-looking buttons, inputs or focus rings
- Footer stuffed with links that go nowhere

## 7. Details that make it look paid-for
- Hover, focus-visible and active states on every interactive element.
- Custom favicon, Open Graph image, proper page title.
- Smooth anchor scrolling; sticky header that shrinks or hides on scroll down.
- Image alt text, real headings in order (one h1).
- Loading: no layout shift; set width/height on images; fonts with font-display: swap.
- Mobile: tap targets at least 44px, no horizontal scrolling, text never under 16px, sticky main CTA.

Always explain findings in plain language a non-coder understands.
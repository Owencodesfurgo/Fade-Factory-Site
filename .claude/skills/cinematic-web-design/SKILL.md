---
name: "cinematic-web-design"
description: "Use when building or redesigning any website or landing page, so it looks like a paid designer made it, with bold type and cinematic GSAP scroll animations."
---

# Cinematic Web Design

Goal: every site should look like a motion designer built it and be worth $500+ to a small business. The look is bold, high-contrast and editorial, with motion that feels directed like a film, not random effects.

## Every site gets its own direction
The quality bar is fixed; the LOOK is not. Each client gets a different direction chosen from their business, customers and any references they share. Never reuse a previous client's palette, font pairing, hero layout or signature animation. Pick one direction below (or blend two), then customize it: new colors, new fonts, a different hero idea.

- **A. Gritty editorial** (barbershops, tattoo, streetwear, bars): near-black plus one loud color, huge condensed sans, mono labels. Motion: sharp, fast, punchy reveals and color floods. Full spec below.
- **B. Quiet luxury** (salons, spas, fine dining, real estate, boutiques): warm off-white or deep green/navy, elegant serif headlines (Cormorant, Fraunces, Playfair) with a light sans, thin lines, lots of white space, large photography. Motion: slow and soft. Long fades, gentle image zooms, slow parallax, no bounce, nothing loud.
- **C. Bold and playful** (cafes, ice cream, kids, events, food trucks): 2-3 bright colors that clash on purpose, chunky rounded or quirky display fonts (Bricolage Grotesque, Recoleta), stickers, tilted cards. Motion: bouncy springs, things pop and wiggle on hover, playful scroll-triggered stickers.
- **D. Sleek dark tech** (gyms, studios, auto shops, detailing, music): black with metallic or one electric color, wide geometric sans (Space Grotesk, Unbounded), grids, numbers. Motion: precise and mechanical. Counters, scanning lines, pinned scroll scenes, glow on hover.
- **E. Warm and natural** (bakeries, landscaping, florists, coffee roasters, farms): earthy tones (clay, olive, cream), friendly serif or hand-drawn accents, paper or grain texture, rounded photo shapes. Motion: organic. Drifting elements, soft reveals, slow marquees.

Write the chosen direction into the project's DESIGN.md before building, including why it fits this client. Everything in "Motion rules", "Never do" and "Quality bar" applies to every direction.

## Direction A in detail: gritty editorial ("motion designer" style)
- Mostly two colors plus one accent: a deep near-black (#0B0B0B) and one saturated brand color used as a FULL background on key sections (e.g. burnt orange #E8461E). Cream/white (#F2EEE6) for text. Switch whole-section backgrounds between black and the brand color as the user scrolls.
- Huge, heavy, condensed sans-serif headlines (Anton, Archivo Black, Bebas Neue, or Clash Display) at 12-20vw on hero words, tight letter-spacing, often ending with a period ("FADE FACTORY.").
- Pair the heavy sans with a small italic serif tagline (Instrument Serif or Playfair Display Italic), e.g. "est. 2019, Richmond".
- Tiny monospace labels in corners (JetBrains Mono, 10-12px, uppercase, letter-spaced): section numbers "01 / SERVICES", coordinates, timestamps. This detail is what makes it look designed.
- Big empty space. One idea per screen.

## Signature animations (use GSAP + ScrollTrigger + Lenis, all free, loaded from a CDN)
Pick 4-6 per site. Never all of them.
1. **Preloader to hero**: dark screen, small dot or counter 0-100, brand name assembles letter by letter, then the screen wipes away (clip-path) to the hero. Under 2.5 seconds. Skip on repeat visits (sessionStorage in try/catch).
2. **Masked line reveal**: headlines split into lines/letters, each slides up from behind an overflow:hidden mask with a stagger (y: 110% to 0, ease "expo.out", 1-1.2s).
3. **Kinetic word swap**: one huge word fills the screen and is replaced by the next ("SHARP." > "CLEAN." > "EVERY. SINGLE. TIME."), pinned while the user scrolls. Optionally the word repeats stacked/outlined behind itself.
4. **Color flood**: as a section enters, its background color expands from a circle or wipes across (clip-path), so the page changes from black to brand color.
5. **Counters and charts**: stats count up ("+312%", "4.9 rating", "12,000 cuts") with a ring or bars that grow in sync.
6. **Particles/dot field**: subtle canvas dot grid or particle burst behind the hero that reacts to the cursor. Keep it light: under 800 particles, pause when off-screen.
7. **Light streak**: a thin glowing line sweeps across a dark section as a transition.
8. **Morphing blob/shape**: an organic SVG shape slowly morphs as an accent, never the main content.
9. **Image clip reveal + parallax**: images wipe in with clip-path and drift slower than the page.
10. **Magnetic buttons + custom cursor**: on desktop only, the main CTA pulls toward the cursor; the cursor grows over links.
11. **Marquee strip**: infinite scrolling text band ("FADES • TAPERS • LINEUPS •") that speeds up with scroll velocity.

Motion rules:
- Eases: "expo.out" or "power4.out" for entrances, "power2.inOut" for transitions. Never linear except marquees.
- Durations 0.8-1.4s for reveals, staggers 0.04-0.08s per letter, 0.1-0.15s per item.
- Everything animates once on entry; nothing loops distractingly except the marquee and background particles.
- Smooth scroll with Lenis, synced to ScrollTrigger.

## Optional style flavors (only when they fit the business)
These are novelty looks. Use at most ONE as an accent section, and only if it matches the brand:
- Split-flap board (like an airport departures sign) for hours, menus or prices. Great for barbershops, restaurants, bars.
- Retro VHS / synthwave: music, nightlife, gaming.
- Halftone or comic-book: streetwear, youth brands.
- Blueprint: contractors, engineers, builders.
- Art deco: lounges, jewelry, events.
- Neo-brutalism: startups, creative agencies.
- Glassmorphism, holographic, liquid chrome, clay 3D, pixel art, ASCII: avoid for local businesses unless the client asks; they read as gimmicks.

## Never do (AI slop tells)
- Purple/blue gradients, glowing gradient blobs as the main background, glassmorphism cards everywhere
- Emoji or icons inside colored circles; three identical feature cards in a row
- Generic copy: "Elevate", "Unlock", "Experience the difference", "Your journey starts here"
- Everything centered; same padding on every section; rounded-2xl on everything
- Animations that fade-up every single element the same way
- Invented testimonials presented as real. Use clearly marked placeholders, then swap in the client's real Google reviews.

## Build process
1. Before coding, ask the user: business name, city, vibe in 3 words, brand color (or pick one), real photos/videos available, booking link, and whether they have a reference site or screen recording.
2. Pick a direction (see "Every site gets its own direction") and write a short design plan: direction and why, colors with hex, fonts, which 4-6 animations and the motion personality, section order. Show it before building. If the user has built other sites, make sure this plan doesn't repeat their look.
3. Build ONE section at a time, starting with preloader + hero. Stop after each and tell the user to open index.html and give feedback.
4. Plain HTML, CSS, JS in one folder unless told otherwise. Load GSAP, ScrollTrigger, SplitText and Lenis from a CDN.
5. Use real or high-quality free media (Pexels, Unsplash, Mixkit video). Dark, moody, high-contrast footage for cinematic heroes; add a subtle film-grain overlay.

## Quality bar (check before saying it's done)
- Mobile first: test at 375px wide. Simplify heavy effects on phones instead of removing motion entirely. Sticky CTA on mobile.
- Respect prefers-reduced-motion: show final states instantly.
- 60fps: animate only transform and opacity (plus clip-path); pause canvas when off-screen; lazy-load images; compress video (under 4MB, poster image set).
- SEO for local businesses: title and meta description with city, LocalBusiness schema (JSON-LD), real headings, alt text, Open Graph image.
- Contrast passes on text; buttons are at least 44px tall.
- Explain to the user, in plain words, how to open the site and what to check.
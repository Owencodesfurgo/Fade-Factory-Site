---
name: "interaction-feel"
description: "Use when adding or reviewing animations, hover effects, buttons, menus or any motion, so the site feels smooth, fast and expensive instead of janky."
---

# Interaction Feel

Great sites feel good to touch. This skill covers the small motion and interaction details people notice without knowing why. Apply these rules whenever writing or reviewing UI motion. When asked to review, list problems most important first with the exact fix.

## Should it animate at all?
- Animate to explain (where something came from or went), to give feedback (a press, a success), or for a deliberate cinematic moment (hero, section transitions).
- Do NOT animate things people use over and over (nav links, menu toggles opened 20 times, form typing). Frequent actions should feel instant.
- If removing an animation makes nothing worse, remove it.

## Easing
- Never use ease-in for things entering or responding to the user; it feels sluggish at the start.
- Entrances and responses: strong ease-out, e.g. cubic-bezier(0.22, 1, 0.36, 1) or cubic-bezier(0.16, 1, 0.3, 1).
- Things moving on screen from A to B: ease-in-out, e.g. cubic-bezier(0.65, 0, 0.35, 1).
- Default CSS "ease" is rarely the best choice; define custom curves as CSS variables.
- Drag, swipe and anything the finger controls: spring physics, and keep momentum when released.

## Duration
- UI feedback (hover, press, toggles, tooltips): 120-250ms.
- Menus, modals, drawers: 200-350ms.
- Exits faster than entrances (about 70-80% of the enter time).
- Cinematic scroll and hero reveals can be longer (0.8-1.4s), but nothing the user is waiting on should exceed 400ms.

## Buttons and touch
- Press feedback: scale to 0.97 on :active with a ~120ms transition. Never scale below 0.95.
- Hover effects only on devices that hover: wrap in @media (hover: hover) and (pointer: fine) so phones don't get stuck hover states.
- Every interactive element has a visible :focus-visible style (not the default blue glow).
- Tap targets at least 44x44px.

## Making motion look natural
- Nothing appears from scale(0). Start from scale(0.95) plus opacity 0 so it looks like it was already there.
- Popovers, dropdowns and tooltips grow from where they were triggered: set transform-origin to the trigger side.
- Stagger groups (lists, cards, letters) by 30-80ms; long staggers feel slow.
- Pair movement with a small opacity change; add a slight blur (filter: blur(4px) to 0) only for big hero reveals.
- Tooltips: delay the first one (~300ms), then show the next ones instantly while the user keeps hovering nearby.
- Interruptible: if a user reverses an action mid-animation, it reverses from where it is (CSS transitions or GSAP, not keyframe animations that restart).

## Performance (smooth = expensive)
- Animate only transform, opacity and clip-path. Never animate width, height, top, left, margin or box-shadow on large areas.
- Use will-change only on elements about to animate, then remove it.
- Pause canvas/WebGL and loops when off-screen (IntersectionObserver).
- Test on a real phone; if it stutters, simplify the effect on mobile rather than shipping jank.

## Accessibility
- Respect prefers-reduced-motion: replace movement with simple opacity fades or show the final state instantly. Keep essential feedback.
- Never flash more than 3 times per second.
- Autoplaying motion that lasts over 5 seconds (marquees, video) needs to be pausable or very subtle.

## Small details checklist
- Smooth scroll (Lenis) with native feel; anchor links offset for a sticky header.
- Cursor: pointer only on clickable things.
- Images fade in once loaded instead of popping.
- Number changes (prices, counters) use tabular-nums so digits don't jump.
- Success states (form sent, booking clicked) get a brief, satisfying confirmation, not just a page reload.
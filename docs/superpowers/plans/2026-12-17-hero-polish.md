# Home hero polish Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Polish the split home hero with teal and glass pills, a bring-to-front purifier cluster and a safe-area glass Enquire button, without a fixed model count.

**Architecture:** `HeroLineup` becomes a client component that keeps an order of the three hero models; a pure `rotateHero` helper decides the next order. Button styles are new `pill` size and `glass` variant in the shared `Button`. Glass is a CSS utility in `globals.css`.

**Tech Stack:** Next.js 16 (webpack dev), React 19, Tailwind 4, framer-motion 12, node:test.

**Spec:** `docs/superpowers/specs/2026-12-17-hero-polish-design.md`

## Global Constraints
- No count of models in hero copy ("Seven", "7")
- Subhead: "RO purifiers with up to 9 stages and Copper, Alkaline and Zinc, without the big-brand price. Buy, or rent from ₹499 a month, and we fit and service it."
- Secondary button text: "See the range"
- Motion: transform and opacity only, ~0.3s, `--ease`; reduced motion swaps without sliding
- No commits (owner commits by hand)

## Review Focus
- Hero copy renders before JS (no hidden-until-hydrated text; LCP image keeps `priority`)
- A vertical scroll on the purifiers must not trigger a swap (touch-action: pan-y, 48px threshold)
- A mouse drag on desktop does nothing; only touch and pen swipe
- Glass stays readable in both themes (text contrast on the glass fill)
- The floating Enquire clears the home indicator on iPhone (safe-area inset)

---

### Task 1: Rotation helper

**Files:** Modify `src/lib/ro.ts`, Test `src/lib/ro.test.ts`

**Interfaces:** Produces `rotateHero<T>(order: T[], front: T): T[]`: order is `[left, right, front]`; returns a new order with `front` last and the old front taking the picked one's place. Unknown or already-front item returns the order unchanged.

- [ ] Test `the picked hero model comes to the front and the old front takes its place`: `rotateHero(['a','b','c'],'a')` → `['c','b','a']`; `rotateHero(['a','b','c'],'b')` → `['a','c','b']`; `rotateHero(['a','b','c'],'c')` and `'x'` → `['a','b','c']`
- [ ] Run `node --test src/lib/ro.test.ts`, expect fail
- [ ] Implement, rerun, expect pass

### Task 2: Pill and glass buttons

**Files:** Modify `src/components/ui/button.tsx`, `src/app/globals.css`

- [ ] `size: 'pill'`: `h-12 rounded-full px-6 text-[15px]`
- [ ] `variant: 'glass'`: `glass-pill text-foreground`; `.glass-pill` utility: `color-mix(card 45%, transparent)` fill, `backdrop-filter: blur(16px) saturate(1.6)`, 1px `--glass-edge` border, inset top highlight `--glass-highlight`, soft neutral shadow; hover raises the fill to 60%

### Task 3: Hero

**Files:** Modify `src/app/page.tsx` (hero copy and buttons), `src/components/home/hero-lineup.tsx`

**Interfaces:** Consumes `rotateHero`, `heroModels()`.

- [ ] Copy and buttons per Global Constraints: `EnquireButton size="pill"`, `Button size="pill" variant="glass"` linking `#lineup`
- [ ] Hero lineup: client component; three slots (left, right, front) positioned as today; each model is a `motion.div` keyed by slug that animates to its slot's box (layout animation, 0.3s); back models are buttons `aria-label="Bring {name} to the front"`; touch/pen swipe ≥48px rotates (left swipe brings the right model forward, right swipe the left); soft light pool behind the cluster for the glass to blur; contact shadow kept; teal glow removed

### Task 4: Phones

**Files:** Modify `src/components/whatsapp/widget.tsx`, `src/app/layout.tsx`

- [ ] Viewport `viewportFit: 'cover'`
- [ ] Floating Enquire: teal glass pill (`bg-primary/80` + backdrop blur + glass edge and highlight), bottom `calc(1rem + env(safe-area-inset-bottom))`, right `calc(1rem + env(safe-area-inset-right))`

### Task 5: Verify
- [ ] `npx tsc --noEmit`, `npm run lint`, `npm test` all pass
- [ ] Screenshots: desktop and mobile, light and dark; tap a back purifier and confirm it comes to the front

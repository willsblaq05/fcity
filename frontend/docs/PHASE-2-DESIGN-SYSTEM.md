# Phase 2 — Design System & UI Foundation

**Status:** complete · **Date:** 2026-12-13
**Scope:** design tokens, typography, foundational primitives, media, responsive and
accessibility foundation. **No** homepage, catalogue, product detail, cart or wishlist
logic, and no backend.

Companion document: [`DESIGN-REFERENCES.md`](./DESIGN-REFERENCES.md) — which reference
sites informed the visual direction, what was taken from each, and what was rejected.

---

## 1. Files created

### Styles, config and entry

| File | Purpose |
|---|---|
| `src/styles/index.css` | Tailwind v4 `@theme` tokens, clamp type scale, base layer, `@utility wrap*` |
| `src/main.tsx` | Entry, font + style imports |
| `src/App.tsx` | HashRouter, routes, `MainLayout` |
| `src/vite-env.d.ts` | Vite client types |
| `public/favicon.svg` | Favicon |

### Utilities and hooks

| File | Purpose |
|---|---|
| `src/lib/cn.ts` | Class merge helper |
| `src/lib/naira.ts` | `₦` formatting with `tabular-nums` |
| `src/hooks/useMediaQuery.ts` | Breakpoint queries |
| `src/hooks/useLockBodyScroll.ts` | Scroll lock for overlays |
| `src/hooks/useFocusTrap.ts` | Focus trap + initial focus + restore |

### UI primitives — `src/components/ui/`

`Button` · `IconButton` · `Container` · `Section` · `Badge` · `Divider` · `Skeleton` ·
`Price` · `Input` · `Textarea` · `SearchInput` · `VisuallyHidden` · `Overlay` ·
`Drawer` · `Dialog` · `Toast` · `Reveal` · `index.ts` (barrel)

### Media — `src/components/media/`

`Media.tsx` (ratio-locked image, skeleton, lazy/priority, designed failure state) ·
`VideoMedia.tsx` (hero video, autoplay policy, reduced-motion fallback)

### Layout, data and routes

| File | Purpose |
|---|---|
| `src/layout/MainLayout.tsx` | Shell: skip link, header, main, footer |
| `src/layout/Header.tsx` | Announcement bar, wordmark, nav, icon actions |
| `src/layout/Footer.tsx` | Columns, **project disclaimer**, rebrand switch output |
| `src/layout/PageShell.tsx` | Reusable page header (eyebrow, h1, lead) |
| `src/data/site.ts` | Rebrand switch — every business string, `placeholder: true` |
| `src/routes/NotFound.tsx` | Designed 404 |
| `src/routes/preview/DesignSystem.tsx` | Phase 2 verification surface |

### Assets

- `src/assets/hero/hero.mp4` — 16 s, 1280×720, **audio stripped**
- `src/assets/hero/poster.webp`
- `src/assets/brand/wordmark.webp`, `wordmark-light.webp` — real alpha (`yuva420p`)
- `src/assets/products/` — 12 · `lifestyle/` — 5 · `categories/` — 3

### QA harnesses — `qa/` (never shipped; re-seeded into `dist/` after each build)

`__shot.html` (true-width viewport capture) · `__a11y.html` (behavioural a11y) ·
`__overflow.html` (9-width sweep) · `capture.ps1` · `preview/*.png`

---

## 2. Files modified

None pre-existed. This was a greenfield scaffold.

---

## 3. Design decisions

**Tailwind v4, CSS-first.** Tokens live in `@theme` inside `index.css` — no
`tailwind.config.js`. Classes reference tokens as `bg-surface`, `text-text-muted`,
`text-h1`.

**Type:** Fraunces (display) + Inter (body), **self-hosted** via
`@fontsource-variable/*` — Google Fonts is slow or blocked on Nigerian mobile
networks and the demo must render offline. Clamp-based scale, no hard breakpoints.

**Palette:** warm ladder `bone → ivory → sand → taupe`, espresso dark surfaces,
clay primary action, bronze reserved for focus/highlights. No gradients, neon,
glow or glassmorphism — photography is the focal point.

**Routing:** HashRouter — the demo may be opened from `file://`, a zip or a static
host with no rewrite rules. Swapping later is a one-line change.

**State:** Context + `useReducer` only. No Zustand/Redux — two persisted domains
do not justify it. Cart is split across three contexts so persistence is isolated.
Upgrade trigger: a third persisted domain.

**Enquiry, not checkout.** The cart terminates in a prefilled WhatsApp/Instagram
message. There is no fake checkout, payment or auth.

**Rebrand switch:** `src/data/site.ts` holds name, tagline, IG URL, WhatsApp number
and address in one place.

**Disclaimer:** `Footer.tsx` carries an explicit non-affiliation statement. This is
an independent design project, not an official Furniture City website.

---

## 4. Dependencies added

`react` · `react-dom` · `react-router-dom` · `lucide-react` ·
`@fontsource-variable/fraunces` · `@fontsource-variable/inter` ·
`tailwindcss` · `@tailwindcss/vite` · `vite` · `typescript`

Dev: `@vitejs/plugin-react`, `@types/react`, `@types/react-dom`.

89 packages installed, **0 vulnerabilities**. esbuild postinstall approved explicitly
and verified loading.

---

## 5. Verification results

| Check | Result |
|---|---|
| `npm.cmd run typecheck` | **clean** |
| `npm.cmd run build` | **clean** |
| JS budget | **96.8 KB gz** (budget 180 KB) |
| CSS | 46.5 KB raw → **9.2 KB gz** |
| `dist` total | 2.6 MB |
| Horizontal overflow — 9 widths (320 → 1440) | **ALL CLEAN** |
| Behavioural a11y — 40 checks | **40 / 40 PASS** |
| Visual capture — 10 shots | captured, reviewed |

**a11y covers what a screenshot cannot:** accessible names on all controls and
images, no duplicate ids, single `<h1>`, `<main>` present, `lang` set, all fields
labelled, no skipped heading levels — plus, for both Drawer and Dialog: role,
`aria-modal`, accessible name, focus moved in, focus trapped at both boundaries,
mid-panel Tab left alone, Escape closes, focus restored to trigger, scroll lock
acquired and released — and paint-order assertions (panel topmost, opaque
background, stacking above the header). Toast asserted in a polite live region.

### Defects found and fixed this phase

1. **65 invalid CSS declarations — the critical one.** Tailwind v4 does not
   resolve `bg-[--color-surface]`; it emits `background-color:--color-surface`
   with no `var()`, which the browser silently drops. **The entire token system
   — type scale, colours, durations, shadows — was failing silently.** Converted
   295 occurrences to the v4 theme-token form (`bg-surface`, `text-h1`). Now 0
   invalid declarations, all emitting real `var()`.
2. **Focus trap never engaged.** The effect ran before presence mounted the
   panel, then never re-ran. Gated on `open && mounted`.
3. **`offsetParent` skipped fixed-position children** inside overlays — switched
   to `getClientRects().length`.
4. **Initial focus depended solely on `requestAnimationFrame`** — throttled for
   off-screen content, flaky under headless virtual time. Focus now applied
   synchronously *and* re-asserted on the next frame.
5. **Baked-in Instagram text.** `sofa-detail` carried a "GENOVA SET" sticker,
   contradicting the Phase 1 claim that all stills were text-free. Audited all 21
   source stills via a contact sheet — only this one offender. Cropped below the
   sticker and re-encoded.
6. Earlier: PageShell double-render, dynamic classes invisible to Tailwind,
   `<button>` nested in `<a>`, `+234` prefix overlapping placeholder, logo white
   box (fixed via real alpha), shadow tiles invisible on bone.

---

## 6. Known limitations

- **Placeholder business data.** WhatsApp number `2348000000000`, address, prices
  and testimonials are invented and flagged `placeholder: true` in `site.ts`.
  **They must be replaced with real values before this is shown as anything but a
  concept.**
- **Open decisions still unanswered** (raised at end of Phase 1, never resolved):
  WhatsApp number · price data · category set · disclaimer prominence ·
  **WhatsApp vs Instagram as the primary enquiry channel**.
- **Category set constrained by imagery.** Strong coverage for Living Room,
  Bedroom, Dining, Lighting & Decor, Storage & Vanities. **No office or mattress
  imagery** — Phase 1's category list needs adjusting to match.
- **Design references were recorded retroactively** — see `DESIGN-REFERENCES.md`.
  The tokens were approved in Phase 1; the attribution to the six reference sites
  was not, and was assessed from general knowledge rather than live captures.
- **Phase 2 validates on an audit sheet.** Whether the system *reads* as this tier
  of design can only be judged once real pages exist (Phase 3).
- **Image generation unavailable** — all assets were extracted from the brand's own
  Instagram reels and stills instead.
- **Not a git repo** — nothing is committed.
- **QA harnesses must be re-seeded** into `dist/` after every build, since Vite
  empties `dist/`. They must never ship.

---

## 7. Next phase

**Phase 3 — Homepage.** Built entirely from Phase 2 primitives:

- Hero with `hero.mp4` (audio stripped) + poster fallback
- Category entry points from the five supported categories
- Featured product grid from mock data
- Editorial/lifestyle band
- Social proof + Instagram CTA
- Footer with disclaimer

Then Phase 4 (catalogue + filters in URL) and Phase 5 (product detail → enquiry
cart → WhatsApp handoff).

**Before Phase 3:** confirm the open decisions in §6, especially the primary
enquiry channel and the real WhatsApp number.

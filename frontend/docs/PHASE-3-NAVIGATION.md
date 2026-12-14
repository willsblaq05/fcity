# Phase 3 — Shared Layout & Navigation

Status: **complete**
Scope: announcement bar, desktop header, category menu, search surface, mobile
navigation, cart and wishlist drawer foundations.

This phase builds the chrome that every later page inherits. It deliberately
contains **no homepage sections, no catalogue and no product detail page** —
those are Phase 4 and Phase 5.

---

## 1. What shipped

| Surface | File | Behaviour |
| --- | --- | --- |
| Announcement bar | `src/layout/AnnouncementBar.tsx` | Configurable strip, versioned `localStorage` dismissal |
| Desktop header | `src/layout/Header.tsx` | Sticky, scroll-reactive, coordinator for all overlays |
| Category menu | `src/layout/CategoryMenu.tsx` | Anchored disclosure panel, not a full-bleed mega menu |
| Search surface | `src/components/search/SearchOverlay.tsx` | Top sheet on `Overlay`, query state, both empty states |
| Mobile navigation | `src/layout/MobileNav.tsx` | Left `Drawer`, primary links → categories → actions → social |
| Cart drawer | `src/components/cart/CartDrawer.tsx` | Shell + empty state, renders `lines` when handed some |
| Wishlist drawer | `src/components/wishlist/WishlistDrawer.tsx` | Shell + empty state, mirrors the cart exactly |
| Navigation model | `src/data/navigation.ts` | Single source for desktop nav, mobile drawer, category menu |

### Files created

```
src/data/navigation.ts
src/layout/AnnouncementBar.tsx
src/layout/CategoryMenu.tsx
src/layout/MobileNav.tsx
src/components/search/SearchOverlay.tsx
src/components/cart/CartDrawer.tsx
src/components/wishlist/WishlistDrawer.tsx
src/hooks/useCloseOnNavigate.ts
qa/__chrome.html                      (QA harness, never ships)
```

### Files modified

| File | Change |
| --- | --- |
| `src/layout/Header.tsx` | Rewritten as chrome coordinator |
| `src/layout/MainLayout.tsx` | Inline announcement bar extracted to its own component |
| `src/App.tsx` | Stub routes for `/shop`, `/inspiration`, `/about`, `/contact` |
| `src/data/site.ts` | Added the `announcement` block |
| `src/data/navigation.ts` | Dropped an unused `MobileNavExtra` type |
| `src/components/ui/Overlay.tsx` | Added the `layer` prop |
| `src/components/ui/Drawer.tsx` | Passes `layer="drawer"` |
| `src/hooks/useLockBodyScroll.ts` | Made ref-counted (see §3.4) |
| `qa/__shot.html` | `aria-label` matching, deterministic animation settle |
| `qa/capture.ps1` | Five chrome screenshot targets |

---

## 2. Decisions

### 2.1 The header owns the overlays, not the pages

`Header` holds `searchOpen`, `cartOpen`, `wishlistOpen` and `menuOpen`, and
opening one closes the others. Two backdrops, two focus traps and two scroll
locks stacked on top of each other read as a bug no matter how correct the
underlying code is.

The header contains **no route logic at all**. Each surface dismisses *itself*
when the location changes (§2.3).

### 2.2 The category menu is an anchored panel, not a mega menu

Five categories do not need a full-viewport overlay. A large panel that opens on
every click makes the header feel heavy, and it obstructs the page the visitor
was already reading. Two short groups — *Shop by room* and *Explore* — plus a
closing link row orient without obstructing.

It is a **disclosure, not a modal**: no scroll lock, no focus trap, no backdrop.
It therefore does not use `Overlay`. It implements disclosure semantics
properly — `aria-expanded`, `aria-controls`, Escape returning focus to the
trigger, and close-on-focus-out.

### 2.3 `useCloseOnNavigate` — a real bug found during verification

Each drawer originally ran its own route-close effect with `onClose` in the
dependency array. Callers pass an inline arrow (`onClose={() => setOpen(false)}`),
which is a fresh identity on **every** render — so the effect re-ran every time
the parent re-rendered.

Because the parent's state change is exactly what *opens* the drawer, the effect
fired on the render that opened it and immediately closed it again. The overlay
flashed and never settled, and focus jumped straight back to the trigger.

The fix reads `onClose` through a ref and keys the effect only on
`location.pathname` / `location.search`. Every caller gets correct behaviour
without having to memoise its handler. All four surfaces use it.

### 2.4 The search surface exposes `onQueryChange`, and performs no search

Phase 3 ships the *interface and its interaction contract*: query state, clear,
close, keyboard handling, and both empty states. **No matching runs.**

The idle state offers real starting points (popular terms + the five categories).
The queried state shows an honest empty state that says search is wired up and
that matching arrives with the product listing — rather than pretending a
zero-result search is a real result.

Matching against `data/products.ts` lands in Phase 4 without rewriting this
component.

### 2.5 Announcement copy — a delivery claim was removed

The bar previously rendered `site.deliveryNote`, which asserts a delivery policy.
The phase brief explicitly forbids inventing services, delivery policy or
promotions.

It now renders the **verifiable Instagram bio line** — *"Everything Home, under
one roof!"* — with a link to the collection. This is configurable in `site.ts`
alongside a `version` for the dismissal, so editing the copy re-prompts the
visitor rather than being swallowed by a stale dismissal.

> **Open decision:** the footer still renders `site.deliveryNote`. Neutralising
> it there too is a one-line change — see §5.

### 2.6 Categories are limited to what the photography supports

The brief listed *Office*, but the asset set contains no office or mattress
imagery, so an `office` entry would ship a category card with no honest image.
The five imagery-backed categories are used instead, and `navigation.ts`
documents that adding `office` is a single entry once imagery exists.

### 2.7 The rebrand switch still holds

`navigation.ts` is the single source for the desktop nav, the category menu, the
mobile drawer and the explore links. No layout file hardcodes a nav label.
`site.ts` remains the single rebrand switch.

---

## 3. Engineering notes

### 3.1 `Overlay` gained a `layer` prop

`--z-drawer: 300` was a dead token — every overlay rendered at `--z-dialog: 400`.
Drawers now declare `layer="drawer"`, so a dialog opened over a drawer stacks
above it correctly.

### 3.2 `useLockBodyScroll` is now ref-counted

The original saved and restored `body.style.overflow` per instance. With four
overlays in this phase, closing one while another was open would:

1. restore `overflow` **early** (the first release), and
2. have the last release write back the value it had captured — which was
   `'hidden'`.

The result: a page that **cannot be scrolled at all**, with nothing in the
console to explain it. The lock is now module-level and counted, so the original
value is saved exactly once on the first lock and restored exactly once on the
last release — in either order.

### 3.3 Wordmark uses its alpha channel, not a blend mode

The wordmark is cut from video footage whose "white" is not pure `#FFF`, so
`mix-blend-multiply` always left a visible box against the bone background. The
PNG-converted WebP keeps its alpha and composites cleanly at any background.

### 3.4 One surface at a time

`Header` serialises the four overlays. `useLockBodyScroll` being ref-counted
makes an overlap *safe*, but visually two stacked modals still read as a bug, so
they are prevented rather than merely tolerated.

---

## 4. Verification

| Check | Result |
| --- | --- |
| `npm run typecheck` | clean |
| `npm run build` | clean |
| JS budget | **102.6 KB gz** (82.8 + 17.9 + 1.9) — budget 180 KB |
| CSS | 50.6 KB raw → **9.9 KB gz** |
| `dist/` | 2.6 MB |
| `qa/__a11y.html` | **40 / 40** |
| `qa/__chrome.html` (new) | **44 / 44** |
| `qa/__overflow.html` | **9 / 9 widths clean** (320 → 1440) |

### New: `qa/__chrome.html`

Screenshots cannot verify any of this phase — the states are transient and the
assertions are about focus and ARIA, not appearance. The new harness covers:

**Desktop (1280px)** — primary nav renders; category disclosure starts
collapsed, reports `aria-expanded`/`aria-controls`, lists all five categories,
closes on Escape and returns focus to the trigger; search moves focus into the
field, is labelled, shows idle suggestions, responds to typing with the empty
state, **clears the query on the first Escape and closes on the second**, and
restores focus; cart and wishlist drawers show their empty states, close on
Escape and restore focus; opening one surface closes the other.

**Mobile (390px)** — desktop nav and category trigger hidden, menu trigger
visible; the drawer carries primary links, all five categories and three action
rows; opening search *from inside the menu* hands over rather than stacking;
Escape closes and restores focus.

### Screenshot fixes

Three captures were wrong for reasons that did **not** exist in the app:

- **Transparent search panel** — the overlay sets its `visible` flag inside a
  `requestAnimationFrame`, and headless only paints a frame when it must, so the
  fade began late and the capture landed mid-transition.
- **Cart drawer running off the right edge** — same cause, caught mid-slide.
  Tailwind v4 animates the `translate` property, so
  `getComputedStyle().transform` reports `none` even mid-slide and cannot be
  used to detect it. Measured geometry was correct all along
  (`x=1024..1440`, `right=0`, no overflowing descendant).

`qa/__shot.html` now snaps every running animation to its end state via
`getAnimations().finish()` before the screenshot, and matches `ui` triggers on
`aria-label` as well as text — icon-only `IconButton`s have no `textContent`, so
a text-only match silently skipped every header action.

---

## 5. Limitations and open decisions

### Flagged during this phase

1. **Section 10 of the brief is truncated** — it reads *"Implement the "*
   with nothing after it. Wishlist was implemented as a **drawer** mirroring the
   cart, on the assumption that it belongs with the other chrome surfaces. If a
   standalone `/wishlist` route was intended, the drawer's shell and empty state
   transfer directly and the change is local.

2. **The `Office` category is absent.** No office imagery exists in the asset
   set. Adding it later is one entry in `navigation.ts`.

3. **The footer still renders `site.deliveryNote`**, which asserts a delivery
   policy the brief says not to invent. The announcement bar no longer does —
   neutralising the footer is a one-line change and a decision for the client
   conversation.

4. **Nav links pointed at placeholder routes — since resolved.** `/shop`,
   `/inspiration`, `/about` and `/contact` rendered `PagePlaceholder`, which
   stated honestly which phase would fill them. All four now render real
   content, and `PagePlaceholder` has been removed from `layout/PageShell.tsx`.
   Catalogue and product detail were deliberately *not* stubbed while the
   others were, because their routes are filter/slug driven and a placeholder
   would have misrepresented them.

### Carried forward from Phase 1 — still unanswered

- WhatsApp number (placeholder `2348000000000`)
- Price data source and accuracy
- Disclaimer prominence
- **WhatsApp vs Instagram as the primary enquiry channel**

### Not built (by design)

Homepage sections, catalogue, product detail, real search matching, cart totals,
quantity controls, cart/wishlist persistence, and any backend.

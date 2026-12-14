# Phase 4 — Homepage

**Status:** complete and verified · **Date:** 2026-12-14
**Verification snapshot:** commit `1c75416` plus this session's uncommitted `qa/capture.ps1`
changes. A second session was concurrently developing Phase 5 (shop, product detail,
enquiry) — see §7.

---

## 1. Scope

The front door of the demo: seven briefed sections in a deliberate sequence, composed
from shared primitives rather than seven bespoke layouts.

| # | Section | Tone | Shape |
|---|---------|------|-------|
| 1 | Hero | dark | full-bleed video, copy overlaid |
| 2 | Shop by Category | light | five image panels, labels on the photo |
| 3 | Featured Collection | tinted band | three large cards, left-aligned header |
| 4 | Editorial Lifestyle | dark band | asymmetric split, text left, image right |
| 5 | Popular Picks | light band | four dense cards, bordered split header |
| 6 | Brand Story | light band | wide image with copy panel cut into it |
| 7 | Styled Spaces | tinted band | four numbered room cards |
| 8 | Enquiry CTA | dark, compact | closing conversion block |

Alternating tone and shape so no two adjacent blocks read the same. Sections 1–7 are the
brief; §8 was added later as the honest end of the page (see §6.3).

**Not built (per scope):** catalogue page, product detail page, backend, auth, checkout.

---

## 2. Files

### Created

| File | Purpose |
|------|---------|
| `src/types/index.ts` | `CategorySlug`, `Product` — the shared data contract |
| `src/data/images.ts` | Three `import.meta.glob` registries + `anyImage()` resolver |
| `src/data/products.ts` | 10 sample products, loudly marked SAMPLE CONTENT |
| `src/data/home.ts` | All homepage copy + `spaces`, marked PROVISIONAL DEMO COPY |
| `src/components/home/SectionHeader.tsx` | eyebrow → headline → supporting, one source of rhythm |
| `src/components/home/Hero.tsx` | grid-overlap video hero (no `absolute` on `VideoMedia`) |
| `src/components/home/CategoryGrid.tsx` | 5 tiles, last spans two columns below `lg` |
| `src/components/home/FeaturedCollection.tsx` | 3 cards, description shown |
| `src/components/home/EditorialFeature.tsx` | dark split, image leads in DOM on mobile |
| `src/components/home/PopularPicks.tsx` | 4 cards, description hidden, bordered header |
| `src/components/home/BrandStory.tsx` | wide image, copy panel overlapping its lower edge |
| `src/components/home/StyledSpaces.tsx` | four numbered mood cards |
| `src/components/home/EnquirySection.tsx` | closing CTA *(added by the parallel session)* |
| `src/routes/HomePage.tsx` | composes the sections in documented order |
| `qa/__home.html` | 31 structural checks (§5) |
| `qa/run-harness.ps1` | runs all four behavioural harnesses |

### Modified

| File | Change |
|------|--------|
| `src/components/ui/Button.tsx` | added `outline-inverse`; exported `buttonBase`/`buttonVariants`/`buttonSizes` |
| `src/components/ui/ButtonLink.tsx` | **new** — `<Link><Button>` is invalid HTML; two drawer CTAs converted |
| `src/components/media/Media.tsx` | added `imgClassName` (additive) for card hover-zoom |
| `src/components/cart/CartDrawer.tsx` | converted to `ButtonLink` |
| `src/components/wishlist/WishlistDrawer.tsx` | converted to `ButtonLink` |
| `src/layout/PageShell.tsx` | CTA → "Back to the homepage" |
| `src/data/navigation.ts` | lighting image key → `lamp-nightstand` |
| `src/App.tsx` | routes: `/` → HomePage, `/design-system` → DesignSystem |
| `qa/__a11y.html` | iframe → `./#/design-system` |
| `qa/__shot.html` | `route` + `sel` query params; fixed finish() sequencing (§6.4) |
| `qa/capture.ps1` | route/sel columns, 16 homepage shots, reduced-motion flag |

---

## 3. Decisions

**One `ProductCard`, two rhythms.** Featured and Popular differ by tone (muted/default),
grid (3 vs 4 columns), description shown/hidden, and header treatment (left-aligned vs
bordered split). Duplicating the card would have let the two sections drift.

**Image allocation — no photo appears twice on the page.** Verified against a contact
sheet of all 21 stills. Featured uses `sofa-detail`, `bed-close-c`, `mirror-round`;
Popular uses `armchair-pattern`, `bed-close-?`, `dining-chair-a`, `vanity-a`; category
tiles, editorial, brand and styled spaces consume the rest. Two collisions were found
and fixed in QA (§6.1, §6.2).

**`popular-pick` is an editorial tag, not a sales ranking.** No `compareAtPrice`
anywhere — invented promotions would be a lie in a pitch. The Popular header states
this in copy: *"An editorial pick rather than a sales ranking."*

**No Office/Decor categories.** There is no imagery for them, so the five imagery-backed
categories from `navigation.ts` are reused — homepage and mega menu therefore cannot
drift apart.

**Hero uses `VideoMedia`** with the extracted showroom reel and a poster fallback,
honouring the original instruction to use their video.

**`cn` is a plain joiner (no tailwind-merge).** Conflicting utilities cannot be relied
on, so the hero uses grid-cell overlap instead of `absolute` on `VideoMedia`, and
`Media`'s `ratio` cannot be overridden by `className` (use `ratio="auto"` + aspect
classes).

**Hash routing retained** — the demo must run from `file://`, a zip, or any static host
with no rewrite rules.

---

## 4. Data layer

- **`products.ts`** — 10 products, each carrying `featured` and/or `popular-pick` flags.
  `featuredProducts`, `popularProducts`, `getProductBySlug`. The file header states the
  content is sample data for a proposal, not live inventory.
- **`home.ts`** — every string on the page, plus `spaces`. Marked PROVISIONAL DEMO COPY.
  No founding story, awards, dates or mission were invented.
- **`images.ts`** — `import.meta.glob` registries over the three asset folders with
  `anyImage()` resolving any key regardless of folder, so a key can move between
  categories and products without breaking.

The homepage never invents a claim the client did not make: the footer disclaimer
(*"Not affiliated with, endorsed by, or operated by Furniture City Nigeria."*) and the
sample-content note beneath the Featured grid both ship.

---

## 5. QA harness work

The design system moved off `/` in Phase 4, which invalidated the harness routes:

- **`__a11y.html`** → iframe now targets `./#/design-system` explicitly.
- **`__shot.html`** → gained `route` (default `#/`) and `sel` (scroll a CSS selector to
  the top instead of a hardcoded pixel offset, so sections can be captured without
  magic numbers that shift on every copy change).
- **`capture.ps1`** → shot tuples carry route + selector; 16 new homepage shots
  (`h_*` at 1440, `hm_*` at 390) plus the existing design-system, shell and overlay shots.
- **`__home.html` (new)** → 31 structural checks: 8 sections, 5 category tiles,
  3 featured + 4 popular cards, the featured/popular rhythm difference, no photograph
  used twice, no `<button>` inside `<a>`, prices render, sample-content note present,
  footer disclaimer present, no internal link dead-ends, enquiry path offered, and a
  `/product/:slug` route that renders the product name.
- **`run-harness.ps1` (new)** → runs all four harnesses with per-harness time budgets.

`.gitignore` excludes `frontend/qa/__*.html` by design — the harness pages must never
ship, and `dist/` is emptied by every build, so they are re-seeded before each run.

---

## 6. Bugs found and fixed

### 6.1 The same sofa appeared in two grids

`bouclé-3-seat-sofa` carried both `featured: true` and `popular-pick`, so its card — and
its photograph — rendered twice on one page. It also contradicted the Popular heading,
which promises *"Four that hold a room together"* while five cards rendered.

**Fix:** dropped `popular-pick` from that product. Popular is now 4 cards, the heading
is true, and `sofa-detail` appears exactly once.

### 6.2 A photograph used by two sections

`dining-wide-a` was both the Dining category tile and the Brand Story band.

**Fix:** Brand Story now uses `living-wide-c` — an unused frame that happens to be a
showroom floor with dining and living zones, which is precisely what its alt text
(*"The Furniture City showroom floor, styled for browsing"*) describes.

### 6.3 Dead enquiry path

The closing CTA and Brand Story both point at `/contact`, and the hero and styled spaces
at `/inspiration`. Neither route existed at first, so the page's primary conversion
buttons landed on `NotFound`. Both are now `PagePlaceholder` routes, matching how
`/about` is stubbed — honest placeholders rather than fabricated pages.

The homepage carries **no `wa.me` link**. That is deliberate: the EnquirySection
documents *"no fabricated phone, WhatsApp or showroom details"*, and the number in the
footer is shown with a `PLACEHOLDER` badge. The WhatsApp requirement belongs to the cart
flow, where `ProductDetailPage` already gates the link behind
`!site.whatsapp.placeholder && /^\d{8,15}$/.test(...)` — so supplying the real number
switches it on with no code change.

### 6.4 Section headers invisible in screenshots (capture artifact, not an app bug)

Every scrolled-to section header captured at `opacity: 0`, leaving a convincing but fake
"missing heading". Diagnosis required two failed attempts:

1. `getAnimations().finish()` ran **before** the new transition had started — reordered
   the sequence. Did not fix it.
2. A probe then reported `opacity: 0` for **four seconds** after scrolling, including
   for the hero. That result was invalid: the probe's own iframe was parked off-screen at
   `left:-9999px`, and Chrome throttles rendering steps for off-screen content —
   `IntersectionObserver` is evaluated *during* those steps. (The same trap is already
   documented in `__a11y.html`.)

Root cause: `Reveal` fades sections in via `IntersectionObserver`, which only runs during
rendering steps. Headless paints while the page loads — which is why the hero looked
correct — but not after the harness's late programmatic scroll, so the observer never
re-evaluated.

**Fix:** `capture.ps1` passes `--force-prefers-reduced-motion`. `Reveal` checks
`prefers-reduced-motion` and renders visible on first paint, making shots deterministic
and stabilising the hero against whichever video frame happens to be showing.
`__shot.html`'s finish() sequencing was also corrected.

**The app itself is unaffected** — a real browser produces frames continuously while
scrolling, so the reveal fires immediately.

---

## 7. Concurrency note

A second session was working in this repository throughout Phase 5 preparation. It
introduced `ShopPage`, `ProductDetailPage`, `CommerceContext` (cart + wishlist), the
wishlist heart on product cards, and `EnquirySection`; it also swept this session's
`products.ts` / `home.ts` / `run-harness.ps1` changes into commit `1c75416`.

At the time of writing it had `EnquiryPage`, `src/lib/whatsapp.ts` and
`src/data/enquiry.ts` in progress (uncommitted). **None of those files were touched by
this phase.** Verification below was run against the tree as it stood; the concurrent
session owns re-verifying its own in-flight work.

---

## 8. Verification

| Check | Result |
|-------|--------|
| `npm run typecheck` | clean |
| `npm run build` | clean |
| JS budget | **120.8 KB gz** (index 100.07 + react 18.27 + icons 2.46) — budget 180 |
| CSS | 61.02 KB raw / **11.48 KB gz** |
| `dist` | 3.69 MB, 23 media assets (21 stills + hero.mp4 + poster.webp) |
| `__a11y.html` | **40/40** |
| `__chrome.html` | **44/44** |
| `__home.html` | **31/31** |
| `__overflow.html` | **9/9 widths clean** (320 → 1440) |
| Screenshots | **31 captured**, all sections at 1440 and 390, visually reviewed |

**124 behavioural checks green.**

Visual review confirmed: hero text legible over video at both widths; category labels
legible over their scrims; 5-tile grid collapses to 2 columns with the fifth spanning
full width; featured single-column vs popular dense 2-up on mobile; Brand Story's
negative-margin overlap holding at both widths; no horizontal overflow; footer
disclaimer and `PLACEHOLDER` badge rendering.

---

## 9. Flags and limitations

1. **Brief §7 was truncated.** Only the four concepts (Styling Tips, Room Guides,
   Trending Now, Instagram feed) were visible, with no requirements — it is built from
   those four and noted in the component JSDoc.
2. **Office and Decor categories omitted** — no imagery exists for them; the five
   imagery-backed categories are used instead (§3).
3. **Phase numbering shifted** when Phase 4 became the homepage. `/shop` is now
   implemented (parallel session); `/about`, `/contact` and `/inspiration` are
   `PagePlaceholder` surfaces labelled *Phase 5*.
4. **Product cards now carry a wishlist heart** — added by the parallel session on top
   of `CommerceContext`, and wired (toggle + toast). This supersedes this phase's earlier
   "no heart until wishlist state exists" decision, which no longer applies.
5. **WhatsApp vs Instagram as primary enquiry channel is still undecided.** The homepage
   offers neither directly; it routes to `/contact`. The cart flow is gated on the real
   number arriving.
6. **The footer's delivery claim** (*"Delivery available across Lagos and nationwide by
   arrangement"*) is unverified client copy and is still an open decision to neutralise.

## 10. Open decisions carried forward

- The real WhatsApp number (placeholder `2348000000000`, currently badged).
- Price data: whether sample naira prices are acceptable for the pitch.
- Disclaimer prominence — footer only, or also above the fold.
- Wishlist: drawer-only, or a `/wishlist` page.
- Whether to neutralise the footer delivery-policy claim (§9.6).

---

## 11. Reproducing the verification

```powershell
npm.cmd run build
Copy-Item qa\__a11y.html,qa\__chrome.html,qa\__home.html,qa\__shot.html,qa\__overflow.html dist\ -Force
npm.cmd run preview -- --port 4174 --strictPort     # separate shell

powershell -ExecutionPolicy Bypass -File qa\run-harness.ps1
powershell -ExecutionPolicy Bypass -File qa\capture.ps1 -BaseUrl http://localhost:4174
```

Screenshots land in `%TEMP%\opencode\shots`. Chrome's `--dump-dom` returns nothing when
invoked directly on this machine, which is why both runners use `Start-Process` with
redirected output — the pattern `capture.ps1` has always used.

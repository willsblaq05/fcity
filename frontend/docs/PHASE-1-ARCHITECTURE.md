# Phase 1 — Architecture & Project Planning

**Project:** Furniture City — premium frontend-only showroom demo
**Stack:** React 19 + Vite + TypeScript + Tailwind CSS v4
**Status:** Awaiting sign-off before scaffolding

> **Disclaimer:** This is an unsolicited concept demo. It is not affiliated with, endorsed by, or
> operated by Furniture City Nigeria. All product names, prices, copy and testimonials are
> illustrative placeholders. A visible disclaimer ships in the site footer.

---

## 1. Product Analysis

### 1.1 What the business actually is

Evidence gathered from `@furniturecity.ng` (2,944 followers, "Everything Home, under one roof!"):

| Signal | Implication for the design |
| --- | --- |
| Instagram-only presence, no website | The site is a credibility layer, not a replacement for their sales channel |
| Highlights: *Sofa Sets, Bed Sets, Dining Sets, Collections* | These are the canonical top-level categories |
| Reels show sofas, beds, mattresses, dining, office, lighting, rugs | Long-tail categories exist but are secondary |
| Reels show showroom signage/street frontage | There is a physical showroom to feature in About/Contact |
| Sales happen in DMs | **The conversion is a message, not a checkout** |
| High-ticket items, long consideration | Wishlist + cart-as-enquiry-list are justified, not decoration |

### 1.2 The core insight

A conventional e-commerce checkout would be **fiction that does not match the business**. They
take bank transfers confirmed over chat; there is no payment gateway to plug into, and faking one
in a pitch would be actively misleading to the client.

Therefore the funnel terminates in an **enquiry handoff**: the cart builds an itemised message and
opens WhatsApp/Instagram with that message pre-filled. The customer's next action is one they
already perform today, just with far less friction.

```
Browse → Shortlist → Cart → "Request a quote" → prefilled WhatsApp message → their existing DM workflow
```

This is the single most important architectural decision in the project. Everything downstream
(cart shape, CTA placement, product page buttons) follows from it.

### 1.3 MVP scope

**In scope**

| # | Area | Notes |
| --- | --- | --- |
| 1 | **Homepage** | Hero, category grid, featured products, value props, testimonials, Instagram strip, CTA band |
| 2 | **Shop / catalogue** | Grid, search, category + price + colour + availability filters, sort, result count |
| 3 | **Category browsing** | Same route component as Shop, scoped by slug |
| 4 | **Product detail** | Gallery, price, variants, features, dimensions, related products, sticky mobile CTA |
| 5 | **Cart / enquiry list** | Qty edit, remove, totals, prefilled-message handoff |
| 6 | **Wishlist** | Persisted, shareable shortlist — see rationale below |
| 7 | **About / story** | Showroom, craftsmanship, delivery coverage |
| 8 | **Contact** | Address, hours, WhatsApp, Instagram, embedded map link |
| 9 | **Mobile navigation** | Full-screen drawer; mobile is the dominant traffic source |
| 10 | **Persistent state** | Cart + wishlist survive refresh and return visits |

**Wishlist verdict: in MVP.** It is not scope creep here — it reuses the cart's exact persistence
mechanism (same reducer, same storage hook, same selector shape), so marginal cost is roughly 30
lines. Furniture has a long consideration cycle where customers browse, leave, and come back days
later; a wishlist serves a real behaviour rather than padding a feature list.

**Explicitly excluded**

| Excluded | Why |
| --- | --- |
| Checkout / payment | No backend, and the business does not take online payment. Cart ends at enquiry. |
| Accounts / auth | No orders to attach them to; would require a server |
| Live chat widget | WhatsApp *is* the live chat; a widget would double up |
| Blog / CMS | Classic scope creep; add later if the client asks |
| User-submitted reviews | Use static curated testimonials instead |
| Delivery fee calculator | Needs real logistics data; ship a static delivery note |
| Order history / tracking | Requires backend |
| Multi-currency, i18n | NGN only, English only |
| Server-side search | ~48 products; client-side filtering is instant and free |
| Related-product ML | Static "related by category" rule is sufficient |

**Anti-scope-creep rule:** any feature that requires a network request, a database, or a secret
key is out. If it can't run from `dist/` opened offline, it doesn't ship.

---

## 2. Architecture

### 2.1 Application structure

Feature-folder hybrid — flat where the domain is flat, grouped where it has real state.

```
fcity/
├─ docs/                          Phase documents
├─ index.html
├─ vite.config.ts
├─ tsconfig.json
├─ public/                        static, non-hashed (favicon, robots, og image)
└─ src/
   ├─ main.tsx                    entry, font + style imports
   ├─ App.tsx                     providers + router only
   │
   ├─ routes/                     one file per route component
   │   ├─ home/
   │   ├─ shop/                   Shop + Category share this route
   │   ├─ product/
   │   ├─ cart/
   │   ├─ wishlist/
   │   ├─ about/
   │   ├─ contact/
   │   └─ not-found/
   │
   ├─ layout/                     app chrome
   │   ├─ Header.tsx  Footer.tsx  MobileNav.tsx  AnnouncementBar.tsx
   │   └─ PageShell.tsx           page header + breadcrumb + container
   │
   ├─ components/
   │   ├─ ui/                     design-system primitives, no business logic
   │   │   Button  Badge  Input  Select  Checkbox  Drawer  Dialog
   │   │   Toast  Tabs  Skeleton  EmptyState  Breadcrumb  Price
   │   └─ product/                domain components
   │       ProductCard  ProductGrid  ProductGallery  ColourSwatches
   │       StockBadge  RelatedProducts
   │
   ├─ features/
   │   ├─ cart/                   CartProvider, reducer, selectors, useCart
   │   ├─ wishlist/               WishlistProvider, reducer, useWishlist
   │   └─ filters/                filter reducer + URL synchronisation
   │
   ├─ data/                       single source of truth for mock content
   │   ├─ products.ts  categories.ts  testimonials.ts  site.ts
   │   └─ images.ts               image registry (see §2.7)
   │
   ├─ lib/
   │   ├─ naira.ts                Intl-based NGN formatting
   │   ├─ enquiry.ts              builds the prefilled WhatsApp/Instagram message
   │   └─ cn.ts                   class-merge helper
   │
   ├─ hooks/                      useLocalStorage  useMediaQuery  useLockBodyScroll
   ├─ types/                      shared domain types
   └─ styles/
       ├─ index.css               Tailwind v4 @theme tokens
       └─ fonts/                  self-hosted variable fonts
```

**Why this shape:** `routes/` keeps route components thin and easy to lazy-load; `features/` holds
the only three pieces of genuinely stateful logic; `components/ui/` never imports from `data/`,
which prevents the design system from becoming entangled with mock content.

**Deliberately not done:** no `services/`, no `api/`, no `utils/` dumping ground, no
`constants.ts`. There is no service layer because there is no service.

### 2.2 Routing strategy

**`createHashRouter` from React Router v7.**

| Option | Verdict |
| --- | --- |
| **Hash routing** | ✅ **Chosen.** Works from `file://`, any static host, GitHub Pages, a zip emailed to the client — with zero server config. Removes the "page refresh = 404" failure mode during a live pitch. |
| Browser routing | Rejected for the demo: needs `_redirects` / `vercel.json`, and breaks if the build is opened directly from disk. |
| No router (state-based views) | Rejected: kills back/forward, deep links and shareable product URLs. |

Cost: slightly less tidy URLs (`/#/product/lagos-sofa-set`). When the project goes to production
hosting, swapping to `createBrowserRouter` is a one-line change — documented as a known trade-off,
not a shortcut.

**Route map**

```
/                      Home
/shop                  Catalogue (all products)
/c/:categorySlug       Category — same component, different params
/p/:productSlug        Product detail
/cart                  Enquiry list
/wishlist              Wishlist
/about                 Story
/contact               Contact
*                      NotFound
```

**Filters live in the URL, not in component state.** `useSearchParams` owns
`q`, `category`, `price`, `colour`, `stock`, `sort`.

Why: the back button undoes a filter change, a filtered view is shareable
(`/shop?category=sofas&sort=price-asc`), no `useEffect` sync loop is needed, and remounting the
route for a category change naturally resets state. This is the decision that keeps the catalogue
page from accumulating state bugs.

### 2.3 Component hierarchy

```
App
└─ <Providers>  CartProvider · WishlistProvider · ToastProvider
   └─ <RouterProvider>
      └─ MainLayout                        ← single layout for all routes
         ├─ AnnouncementBar                shipping / showroom notice
         ├─ Header                         logo · nav · search · wishlist · cart badge
         │   └─ MobileNav (Drawer)         ← rendered on < lg
         ├─ <Outlet />                     ← route component wrapped in PageShell
         └─ Footer                         nav · contact · Instagram · disclaimer
```

**Rules**
- `components/ui/*` are prop-driven and import nothing from `data/`.
- Route components fetch nothing — they read the static import directly.
- Only `Header` and `Footer` mount above the router outlet, so cart badge updates never
  remount the page.
- Product detail renders a **sticky mobile action bar** only under `lg`.

### 2.4 Layout architecture

- One `MainLayout`; no nested layouts (there is no authenticated area to warrant one).
- Container: `mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8`.
- `PageShell` standardises the page title block, breadcrumb and meta description so every page
  has identical vertical rhythm.
- Header is sticky, gains a solid background + hairline border after 24px of scroll
  (no layout shift — the border is pre-rendered transparent).
- Breakpoints: Tailwind defaults (`sm 640`, `md 768`, `lg 1024`, `xl 1280`).

### 2.5 State management strategy

Three tiers, each matched to the kind of state it holds. **No Redux, no Zustand.**

| Tier | What | Mechanism |
| --- | --- | --- |
| **URL** | filters, sort, search, category, active product | `useSearchParams` + route params |
| **Ephemeral UI** | drawer open, gallery index, toast, filter sheet | local `useState` |
| **Persisted client** | cart, wishlist | `Context` + `useReducer` + localStorage |

**Why Context over a state library:** there are exactly two persisted domains and ~48 products.
Zustand would add a dependency and a mental model to solve a problem this size does not have.
The upgrade trigger is explicit: if a third persisted domain appears (recently viewed, compare,
delivery quotes), revisit.

**Re-render trap, pre-empted:** naïve context makes all 48 `ProductCard`s re-render whenever a
qty changes, because they share the cart context. The cart is therefore split into three
contexts:

```
CartStateContext        → read by cart page, header CTA
CartDispatchContext     → add/remove/update, stable reference
CartCountContext        → header badge only
```

Selectors (`useCartCount`, `useCartLines`, `useCartTotal`) are memoised so the grid never
re-renders on a cart mutation. This is the one place where a little structure buys real
performance.

**Persistence:** `useLocalStorage(key, reducer)` writes on every dispatch and hydrates on first
render, guarded against JSON corruption and SSR-free `window` absence. Versioned key
(`fcity:cart:v1`) so stale shapes can't crash a returning visitor mid-pitch.

### 2.6 Mock-data architecture

- `data/products.ts` is the **single source of truth** — one typed array, exported directly.
- `data/categories.ts` is static; product counts are **derived** at render (`products.filter(...)`)
  so adding a product can never leave a stale count on a category card.
- `data/site.ts` holds every brand-specific string: name, tagline, Instagram URL, WhatsApp
  number, address, hours, delivery note. **This file is the rebrand switch** — one edit
  re-skins the whole site for the next client.
- `data/testimonials.ts` is static and clearly marked fictional.
- No `fetch`, no async loading, no artificial `setTimeout` skeletons for static data — a fake
  loading state would make the demo feel *worse*. Skeletons exist only for the image loading
  placeholder.

### 2.7 TypeScript type definitions

```ts
// types/index.ts

export type CategorySlug =
  | 'sofas' | 'beds' | 'dining' | 'office' | 'lighting' | 'rugs';

export interface Category {
  slug: CategorySlug;
  name: string;
  tagline: string;
  image: string;
  order: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  price: number;              // integer naira, never a string
  compareAtPrice?: number;    // struck-through original, present = on sale
  priceNote?: string;         // "from" | "per set"
  images: string[];           // registry keys, see §2.7.1
  shortDescription: string;   // card + meta
  description: string;        // detail page
  features: string[];
  materials: string[];
  colours: { name: string; hex: string }[];
  dimensions?: { w: number; d: number; h: number };  // cm
  inStock: boolean;
  featured?: boolean;
  tags: string[];
}

export interface CartLine {
  productId: string;
  quantity: number;
  colour?: string;
}

export interface Filters {
  q: string;
  category?: CategorySlug;
  price: [number, number];
  colours: string[];
  inStockOnly: boolean;
  sort: 'featured' | 'price-asc' | 'price-desc' | 'newest';
}

export type SortKey = Filters['sort'];
```

**Conventions**
- Prices are integer naira. Formatting happens once, in `lib/naira.ts`, via
  `Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 })`.
  Never concatenate `"₦" + price` in a component.
- Products are referenced by `slug` in URLs and by `id` in cart/wishlist lines, so slugs can be
  renamed without corrupting saved state.
- Missing product in cart hydration (data edited between visits) is handled by filtering dead
  lines on read rather than throwing.

#### 2.7.1 Asset organisation

```
src/assets/
├─ hero/          home hero, about banner
├─ categories/    one image per category
├─ products/      <slug>-<n>.webp
└─ ui/            logo, og-image, favicon source
```

Products are resolved through a **filename-keyed registry** rather than hardcoded paths:

```ts
// data/images.ts
const files = import.meta.glob('../assets/products/*.webp', {
  eager: true, import: 'default',
}) as Record<string, string>;

export const productImage = (key: string) => files[`../assets/products/${key}.webp`];
```

**Why:** content hashing, bundler-managed paths, no assumption about deploy subpath, and adding
a product is "drop a file, add a record" with no import list to maintain. Explicit imports were
rejected (48+ lines of boilerplate); `public/` was rejected (no hashing, breaks on subpath
deploys).

### 2.8 Styling & design-system strategy

**Tailwind CSS v4** via `@tailwindcss/vite`, configured CSS-first with `@theme` — no
`tailwind.config.js`, tokens are typed and discoverable in the stylesheet where they're used.

**Tokens**

```css
@theme {
  /* neutrals */
  --color-bone:    #FAF7F2;   /* page background */
  --color-sand:    #EFE8DE;   /* alternating bands */
  --color-taupe:   #D6CBBB;   /* borders, dividers */
  --color-espresso:#2E2620;   /* dark surfaces */

  /* ink */
  --color-ink:     #1B1714;   /* primary text */

  /* brand */
  --color-clay:    #9C5A37;   /* primary action */
  --color-brass:   #C8A15A;   /* accent, highlights */

  /* semantic */
  --color-success: #4C7A5A;   /* in stock */

  --font-display: 'Fraunces', Georgia, serif;
  --font-sans:    'Inter', system-ui, sans-serif;
}
```

Warm bone background with a clay primary reads premium and homely without the cold
grey-on-white that makes furniture sites feel like spreadsheets.

**Typography**
- Display: **Fraunces** — variable, optical sizing, characterful but readable at large sizes.
- Body: **Inter** — neutral, excellent at small sizes.
- **Self-hosted** via `@fontsource-variable/*`, not Google Fonts CDN. Google Fonts is frequently
  slow or blocked on Nigerian mobile networks, and a pitch demo must render correctly offline.
- Scale: `text-sm/base/lg/xl` body, clamp-based display sizes for hero
  (`clamp(2.5rem, 6vw, 5rem)`).

**Component rules**
- `components/ui/*` compose Tailwind classes; they accept `className` for extension but do not
  expose a `variant` prop explosion — variants are enumerated union types, not free strings.
- Dark surfaces use `bg-espresso text-bone`, not `opacity` tricks.
- Motion: `transition-[...]` on interactive elements, `duration-200 ease-out`;
  `motion-reduce:transition-none` on everything animated. A single `Reveal` component handles
  scroll-in with `IntersectionObserver`, used sparingly (hero, section headers, CTA band only).
  Animating every card would read as cheap, not premium.
- Icons: **`lucide-react`** — consistent stroke language across nav, cart, filters and social
  beats 40 hand-drawn SVGs. It tree-shakes to a few KB.

**Accessibility floor**
- All text ≥ 4.5:1 contrast (clay on bone is checked; white on clay is checked).
- Every interactive element has a visible `:focus-visible` ring in `brass`.
- Drawer/dialog: focus trap, `Escape` to close, `aria-modal`, body scroll lock.
- Gallery and filters fully keyboard operable; `aria-pressed` on toggle filters.
- Images carry meaningful `alt`; decorative ones are `alt=""`.
- Tested at 320px width and at 200% browser zoom.

---

## 3. User Experience

### 3.1 Primary journeys

#### Journey 1 — Discover → Evaluate → Enquire *(primary conversion)*

The path the site is built around.

| Step | Screen | Design intent |
| --- | --- | --- |
| 1. Land | Home hero | One line of value + "Shop the collection" + showroom proof |
| 2. Orient | Category grid | 6 categories, image-led, tap targets ≥ 44px |
| 3. Browse | Catalogue | Grid of cards: image, name, price, stock, wishlist heart |
| 4. Inspect | Product | Gallery, price, colours, features, dimensions, delivery note |
| 5. Commit | Product CTA | "Add to cart" + "Enquire now" (skips cart for decisive buyers) |
| 6. Review | Cart | Itemised, qty editable, running total, trust line |
| 7. Convert | Cart CTA | **"Request a quote on WhatsApp"** → prefilled itemised message |

**Exit metric:** message opened with the cart contents pre-filled.

#### Journey 2 — High-intent search *(fastest path to revenue)*

Landing → header search (debounced 200ms) → results with live count → product → enquire.
*Design:* search is always visible on desktop, one tap away in the mobile header; matches on
name, category, material and tags; empty state offers category shortcuts rather than a dead end.

#### Journey 3 — Browse, compare, return *(long consideration)*

Browse → wishlist heart → leave → return days later → wishlist page → move to cart → enquire.
*Design:* wishlist persists in `localStorage`; header shows both badges; wishlist page has
"Move all to cart" and a direct enquiry CTA. Empty wishlist suggests bestsellers.

#### Journey 4 — Trust verification *(the quiet journey that closes furniture sales)*

Home → About (showroom, craft, delivery coverage) → Contact (address, hours, map) → external
Instagram check → visit or message.
*Design:* real Instagram handle linked throughout, showroom photography, delivery zones stated
plainly, hours in `WAT`. Every page footer repeats contact + Instagram.

#### Journey 5 — Mobile quick-enquire *(shared-link traffic)*

Shared link → product → sticky bottom bar ("Add to cart" · "WhatsApp") → message.
*Design:* sticky bar on `lg` and below; WhatsApp is a first-class button, not buried in a menu.
Most Nigerian traffic is mobile over cellular — the path must be short and image-light.

#### Journey 6 — Bounce recovery

Leave with a full cart → return → cart intact + announcement bar with the current offer.
*Design:* versioned persistence; a quiet "You have 3 items saved" nudge rather than an
aggressive modal.

### 3.2 Interaction & micro-interaction notes

- **Add to cart:** button → check state, header badge increments with a subtle scale pulse,
  toast confirms with an "Undo" action. No page navigation.
- **Filters:** applied instantly; result count animates; active filters appear as dismissible
  chips above the grid with a "Clear all".
- **Gallery:** thumbnails swap main image with a 150ms crossfade; keyboard ←/→; pinch-zoom on
  touch (images served at 2×).
- **Drawer/sheet:** slide from right, 250ms, backdrop fade, focus trapped.
- **Price display:** `₦485,000` with the naira glyph; sale prices show `compareAtPrice` struck
  through in taupe, discount badge in clay.
- **Empty states** are designed, not defaulted: illustration/icon + one sentence + a real next
  action. Four exist — no results, empty cart, empty wishlist, 404.

### 3.3 Responsive behaviour

| Range | Layout |
| --- | --- |
| < 640px | Single-column grid, bottom sticky product bar, filter **sheet**, hamburger drawer, hero image below copy |
| 640–1023px | 2-column grid, filter sheet, hero still stacked |
| ≥ 1024px | 3-column grid, **persistent filter sidebar**, full nav bar, hero split 50/50 |
| ≥ 1280px | 4-column grid, capped at `max-w-7xl` |

Grids are 1 / 2 / 3 / 4 columns via `grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4`.
Filter UI is one component tree rendered into either the sidebar or the sheet depending on
breakpoint — not two implementations.

### 3.4 States & resilience

- **Loading:** not simulated for static data. Skeletons only for images (`bg-sand` shimmer).
- **Error:** missing product slug → designed 404 with search + category links. Corrupt
  `localStorage` → caught, reset silently, site still renders.
- **Offline:** entire `dist/` works with no network. Fonts self-hosted, images bundled, no
  third-party scripts. This is a hard requirement — the demo may be shown with poor venue wifi.
- **No-JS:** not a target; React SPA.

---

## 4. Performance Budget

| Metric | Target |
| --- | --- |
| First Load JS | < 180 KB gzipped (router + react + lucide, no UI kit) |
| LCP | < 2.0s on simulated 4G |
| CLS | < 0.05 — explicit `width`/`height` on all images |
| Routes | `React.lazy` for shop, product, about, contact; home + chrome eager |
| Images | WebP, `loading="lazy"` below fold, hero `fetchpriority="high"`, `sizes`/`srcset` |
| Filtering | `useMemo` over the product array; no re-render on cart mutation (§2.5) |

---

## 5. Dependency List

**Runtime:** `react`, `react-dom`, `react-router`, `lucide-react`,
`@fontsource-variable/fraunces`, `@fontsource-variable/inter`

**Dev:** `vite`, `typescript`, `@vitejs/plugin-react`, `tailwindcss`, `@tailwindcss/vite`,
`@types/react`, `@types/react-dom`

**Deliberately absent:** UI component library (shadcn/MUI/Chakra), state library, CSS-in-JS,
animation library, icon set beyond lucide, mock-API server, PWA tooling.

---

## 6. Open Decisions — need your input before Phase 2

| # | Decision | Options | Recommendation |
| --- | --- | --- | --- |
| 1 | **Enquiry channel** | Earlier you chose Instagram as the contact; this spec lists a WhatsApp flow. | **WhatsApp primary** (matches the spec and how Nigerian buyers actually order) **+ Instagram secondary** (we have a real, verified handle). Both driven from `site.ts`. |
| 2 | **WhatsApp number** | None found publicly. | Give me the number, or I use `2348000000000` clearly marked as a placeholder in `site.ts`. |
| 3 | **Imagery** | ⚠️ Image generation failed — OpenCode balance is empty. | Either top up the balance, supply your own product photos, or I build with styled CSS/SVG placeholders you can swap later. |
| 4 | **Prices** | Not published anywhere I can reach. | Invented NGN figures, all centralised in `products.ts` for one-pass replacement. |
| 5 | **Category set** | 6 proposed: Sofas, Beds & Mattresses, Dining, Office, Lighting & Décor, Rugs | Confirm or adjust — cheap now, expensive later. |
| 6 | **Disclaimer** | Required to avoid implying affiliation. | Small footer line + `README` note. Tell me if you'd rather it be more prominent. |

---

## 7. Phase 2 checklist (on approval)

1. Scaffold Vite + React + TS + Tailwind v4, verify `npm.cmd run build` is clean
2. `@theme` tokens, self-hosted fonts, `cn.ts`
3. Types + `site.ts` + `categories.ts` + `products.ts` (~48 items)
4. `MainLayout` → Header, MobileNav, Footer, AnnouncementBar
5. Design-system primitives (`components/ui`)
6. Cart + wishlist providers with versioned persistence
7. Routes: Home → Shop → Product → Cart → Wishlist → About → Contact → 404
8. Filter/search/sort with URL sync
9. Enquiry handoff builder + WhatsApp/Instagram integration
10. Responsive pass at 320 / 768 / 1024 / 1280, keyboard + contrast audit
11. Lazy routes, image audit, Lighthouse run
12. README with run instructions, rebrand guide, and the affiliation disclaimer

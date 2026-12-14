/**
 * Navigation model — the single source of truth for every nav surface.
 *
 * The desktop mega menu, the mobile drawer and the footer all read from here,
 * so a category added or renamed in one place changes all three. Nothing in
 * `layout/*` hardcodes a nav label.
 *
 * Categories are restricted to the five the available photography actually
 * supports. There is no office or mattress imagery in the asset set, so an
 * `office` entry would ship a category card with no honest image — see
 * `docs/PHASE-2-DESIGN-SYSTEM.md` §6.
 */
export interface NavLinkItem {
  label: string;
  /** Hash-router path. Category links carry their filter in the query string. */
  to: string;
}

export interface CategoryLinkItem extends NavLinkItem {
  slug: string;
  /** One line under the label in the mega menu. */
  blurb: string;
  /** Lead image for the category card, keyed into the asset registry. */
  image: string;
}

export const categories: readonly CategoryLinkItem[] = [
  {
    slug: 'living',
    label: 'Living Room',
    blurb: 'Sofas, armchairs and media consoles',
    image: 'living-wide-a',
    to: '/shop?category=living',
  },
  {
    slug: 'bedroom',
    label: 'Bedroom',
    blurb: 'Beds, nightstands and wardrobes',
    image: 'bed-wide-a',
    to: '/shop?category=bedroom',
  },
  {
    slug: 'dining',
    label: 'Dining',
    blurb: 'Tables, chairs and sideboards',
    image: 'dining-wide-a',
    to: '/shop?category=dining',
  },
  {
    slug: 'lighting',
    label: 'Lighting & Decor',
    blurb: 'Lamps, mirrors and finishing pieces',
    // `lamp-nightstand` rather than a lifestyle frame: the only decor-scale
    // room shot in the set is a fabric close-up, which reads as nothing in a
    // category card. Borrowed from `products/` — `anyImage()` resolves all
    // three asset folders.
    image: 'lamp-nightstand',
    to: '/shop?category=lighting',
  },
  {
    slug: 'storage',
    label: 'Storage & Vanities',
    blurb: 'Consoles, dressers and vanities',
    image: 'storage-a',
    to: '/shop?category=storage',
  },
];

/** Top-level items rendered as plain links in the desktop header. */
export const primaryNav: readonly NavLinkItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'Inspiration', to: '/inspiration' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

/**
 * Secondary links shown inside the category menu, so a visitor who opens it
 * looking for "shop" can get there without reopening the menu.
 */
export const exploreNav: readonly NavLinkItem[] = [
  { label: 'All furniture', to: '/shop' },
  { label: 'Inspiration', to: '/inspiration' },
  { label: 'About us', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

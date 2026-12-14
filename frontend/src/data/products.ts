import type { Product } from '../types';

/**
 * ─────────────────────────────────────────────────────────────────────────
 * ⚠ SAMPLE CONTENT — NOT FURNITURE CITY INVENTORY.
 *
 * Every name, price, material and description below was written for this
 * proposal. Nothing here was supplied by the business, and none of it should
 * be presented as a real SKU, price or specification.
 *
 * What *is* real: the photography, which was extracted from the brand's own
 * Instagram. Product names were written to match what each photograph shows.
 *
 * Replace this file with verified catalogue data before the demo is shown as
 * anything more than a concept.
 * ─────────────────────────────────────────────────────────────────────────
 *
 * Single source of truth for products (Phase 1 §2.6). Prices are integer
 * naira and are formatted *only* by `lib/naira.ts` — never concatenated.
 *
 * Two selection flags drive the homepage:
 *   • `featured`    → Featured Collection
 *   • `popular-pick`→ Popular Picks
 *
 * `popular-pick` is an **editorial** tag applied by hand. It does not, and
 * must not, imply a sales ranking — there is no sales data in this project.
 */
export const products: readonly Product[] = [
  /* ── Living room ─────────────────────────────────────────────────────── */
  {
    id: 'p-sofa-boucle-3',
    slug: 'boucle-3-seat-sofa',
    name: 'Bouclé 3-Seat Sofa',
    category: 'living',
    price: 685_000,
    images: ['sofa-detail'],
    shortDescription: 'Deep-seated three seater in a soft cream bouclé.',
    description:
      'A low, generous three-seater upholstered in cream bouclé, with wide track arms and a feather-blend seat cushion. Built to anchor a living room without dominating it.',
    materials: ['Bouclé upholstery', 'Kiln-dried hardwood frame', 'High-resilience foam'],
    inStock: true,
    featured: true,
    /* No `popular-pick`: the Featured section already shows this sofa, and a
       card that appears in two grids on one page repeats its photograph. The
       Popular Picks copy promises "Four", so four tags it is. */
    tags: ['sofa', 'living'],
  },
  {
    id: 'p-chair-accent-pattern',
    slug: 'patterned-accent-chair',
    name: 'Patterned Accent Chair',
    category: 'living',
    price: 245_000,
    images: ['armchair-pattern'],
    shortDescription: 'Statement accent chair in a woven geometric pattern.',
    description:
      'An occasional chair with a compact footprint and a confident woven pattern — the piece that gives a neutral room something to look at.',
    materials: ['Woven patterned upholstery', 'Solid wood legs'],
    inStock: true,
    tags: ['popular-pick', 'chair', 'living'],
  },
  {
    id: 'p-console-sable',
    slug: 'sable-console-table',
    name: 'Sable Console Table',
    category: 'living',
    price: 195_000,
    images: ['console-art'],
    shortDescription: 'Low console in a deep sable finish with an open shelf.',
    description:
      'A long, low console with a dark sable finish and an open lower shelf — proportioned for a media wall or an entry.',
    materials: ['Engineered wood', 'Matte lacquer finish'],
    inStock: true,
    tags: ['console', 'living'],
  },

  /* ── Bedroom ─────────────────────────────────────────────────────────── */
  {
    id: 'p-bed-channel-king',
    slug: 'channel-tufted-king-bed',
    name: 'Channel-Tufted King Bed',
    category: 'bedroom',
    price: 720_000,
    // Three angles of the same bed — the source set only shot it this way.
    images: ['bed-close-c', 'bed-close-a', 'bed-close-b'],
    shortDescription: 'Upholstered king bed with a channel-tufted headboard.',
    description:
      'A fully upholstered king bed with a tall channel-tufted headboard and a slim brass-tone inlay. The bedding shown is styling, not included.',
    materials: ['Velvet-touch upholstery', 'Brass-tone trim', 'Solid wood slats'],
    inStock: true,
    featured: true,
    tags: ['bed', 'bedroom'],
  },
  {
    id: 'p-bed-upholstered-queen',
    slug: 'upholstered-queen-bed',
    name: 'Upholstered Queen Bed',
    category: 'bedroom',
    price: 545_000,
    images: ['nightstand-b'],
    shortDescription: 'Softly rounded upholstered bed with a low profile.',
    description:
      'A quietly rounded upholstered bed in a light neutral, shown with its matching nightstand. Designed to sit low and keep a small room feeling open.',
    materials: ['Performance upholstery', 'Padded side rails'],
    inStock: true,
    tags: ['popular-pick', 'bed', 'bedroom'],
  },

  /* ── Dining ──────────────────────────────────────────────────────────── */
  {
    id: 'p-dining-marble-set',
    slug: 'marble-dining-table-set',
    name: 'Marble Dining Table Set',
    category: 'dining',
    price: 815_000,
    priceNote: 'per set',
    images: ['dining-chair-a'],
    shortDescription: 'Rectangular dining table with upholstered dining chairs.',
    description:
      'A rectangular dining table paired with upholstered dining chairs, dressed here with decorative pieces from the showroom floor.',
    materials: ['Stone-effect top', 'Upholstered seating', 'Metal chair legs'],
    inStock: true,
    tags: ['popular-pick', 'dining', 'set'],
  },

  /* ── Lighting & decor ────────────────────────────────────────────────── */
  {
    id: 'p-lamp-ceramic-table',
    slug: 'ceramic-table-lamp',
    name: 'Ceramic Table Lamp',
    category: 'lighting',
    price: 98_000,
    images: ['lamp-nightstand'],
    shortDescription: 'Table lamp with a ceramic base and a drum shade.',
    description:
      'A table lamp with a pale ceramic base and a clean drum shade, shown on the matching nightstand.',
    materials: ['Ceramic base', 'Fabric drum shade'],
    inStock: true,
    tags: ['lighting', 'decor'],
  },
  {
    id: 'p-cabinet-mirrored',
    slug: 'mirrored-accent-cabinet',
    name: 'Mirrored Accent Cabinet',
    category: 'lighting',
    price: 325_000,
    images: ['mirror-round'],
    shortDescription: 'Compact cabinet with mirrored doors and brass-tone trim.',
    description:
      'A compact accent cabinet with mirrored door panels and a slim brass-tone frame — reflective enough to lift a dark corner.',
    materials: ['Mirrored glass', 'Brass-tone metal frame'],
    inStock: true,
    featured: true,
    tags: ['decor', 'storage'],
  },

  /* ── Storage & vanities ──────────────────────────────────────────────── */
  {
    id: 'p-ottoman-lift-top',
    slug: 'lift-top-storage-ottoman',
    name: 'Lift-Top Storage Ottoman',
    category: 'storage',
    price: 148_000,
    images: ['storage-a'],
    shortDescription: 'Tufted ottoman with a lift-up storage compartment.',
    description:
      'A button-tufted ottoman on a slim metal frame with a lift-up lid — a seat, a footrest and a place to put things out of sight.',
    materials: ['Tufted upholstery', 'Metal frame', 'Lift-up lid'],
    inStock: true,
    tags: ['storage', 'living'],
  },
  {
    id: 'p-stool-vanity-tufted',
    slug: 'tufted-vanity-stool',
    name: 'Tufted Vanity Stool',
    category: 'storage',
    price: 125_000,
    images: ['vanity-a'],
    shortDescription: 'Button-tufted stool in a deep grey velvet.',
    description:
      'A compact button-tufted stool in grey velvet, sized for a dressing table or tucked at the foot of a bed.',
    materials: ['Velvet upholstery', 'Solid wood legs'],
    inStock: true,
    tags: ['popular-pick', 'vanity', 'bedroom'],
  },
];

/* ── Selection helpers ────────────────────────────────────────────────────
   Deriving at read time means adding a product can never leave a stale
   count or an out-of-date "featured" list behind (Phase 1 §2.6). */

/** Products marked for the Featured Collection. */
export const featuredProducts = products.filter((product) => product.featured === true);

/**
 * Products marked `popular-pick`.
 *
 * An editorial tag, hand-applied — **not** a sales ranking. There is no
 * transaction data in this project, so nothing here may be presented as
 * evidence of popularity.
 */
export const popularProducts = products.filter((product) => product.tags.includes('popular-pick'));

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

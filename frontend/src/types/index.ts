/**
 * Domain types — Phase 1 §2.7.
 *
 * Kept deliberately small: only what the current phases actually consume.
 * `CartLine`, `Filters` and `Category` are specified in the architecture doc
 * but are added when their feature lands, not before — an unused type is a
 * type that drifts.
 */

/**
 * Category identifiers used in URLs (`/shop?category=living`) and product
 * records.
 *
 * These are the five the available photography supports — see
 * `data/navigation.ts`, which is the single source for how they are presented.
 * The Phase 1 draft listed `office` and `rugs`; neither has imagery, so neither
 * is shipped. Adding one later is a union member plus a `navigation.ts` entry.
 */
export type CategorySlug = 'living' | 'bedroom' | 'dining' | 'lighting' | 'storage';

export interface Product {
  id: string;
  /** Used in URLs — renameable without corrupting saved state. */
  slug: string;
  name: string;
  category: CategorySlug;
  /** Integer naira, never a string. Formatted only by `lib/naira.ts`. */
  price: number;
  /** Struck-through original. Present means the item is shown as reduced. */
  compareAtPrice?: number;
  /** e.g. "from" | "per set" — rendered after the amount. */
  priceNote?: string;
  /** Keys into the asset registry (`data/images.ts`), not file paths. */
  images: string[];
  shortDescription: string;
  /** Card + search copy used by catalogue and product detail views. */
  description: string;
  materials: string[];
  inStock: boolean;
  /** Drives the Featured Collection section. */
  featured?: boolean;
  /** Free-form merchandising labels — "new", "living", "small-space". */
  tags: string[];
}

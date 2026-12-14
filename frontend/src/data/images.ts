/**
 * Asset registry — Phase 1 §2.7.1.
 *
 * Products and editorial images are referenced by **filename key**, never by
 * path. `import.meta.glob` resolves every WebP at build time, so:
 *
 *   • content hashes are handled by the bundler (no assumption about the
 *     deploy subpath — this demo must run from `file://` or a zip);
 *   • adding an image is "drop a file in `src/assets/...`" with no import list
 *     to maintain;
 *   • a typo'd key returns `undefined` and the caller's `Media` fallback shows
 *     rather than a broken `<img>`.
 *
 * Explicit imports were rejected as 48+ lines of boilerplate; `public/` was
 * rejected because it has no hashing and breaks on subpath deploys.
 */

const productFiles = import.meta.glob('../assets/products/*.webp', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

const lifestyleFiles = import.meta.glob('../assets/lifestyle/*.webp', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

const categoryFiles = import.meta.glob('../assets/categories/*.webp', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

function resolve(files: Record<string, string>, dir: string, key: string): string | undefined {
  // Keys are stored as `'../assets/products/sofa-detail.webp'`.
  return files[`../assets/${dir}/${key}.webp`];
}

/** `sofa-detail` → its hashed bundle URL. */
export function productImage(key: string): string | undefined {
  return resolve(productFiles, 'products', key);
}

/** Room-scale imagery used by editorial and brand-story sections. */
export function lifestyleImage(key: string): string | undefined {
  return resolve(lifestyleFiles, 'lifestyle', key);
}

/** One image per category, keyed off `navigation.ts`. */
export function categoryImage(key: string): string | undefined {
  return resolve(categoryFiles, 'categories', key);
}

/**
 * Category images may also be product or lifestyle stills — the asset set has
 * three purpose-shot category frames but five categories, so `navigation.ts`
 * borrows from the other folders. This lookup tries all three rather than
 * forcing a duplicate file.
 */
export function anyImage(key: string): string | undefined {
  return (
    categoryImage(key) ?? productImage(key) ?? lifestyleImage(key)
  );
}

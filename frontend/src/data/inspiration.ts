/**
 * Inspiration page copy — the four styled spaces, and the pieces each one is
 * built from.
 *
 * The four moods are the concept list from the brief. This file is their
 * **single source**: `home.spaces` (the homepage teaser) derives from it, so
 * the two surfaces can never drift apart. The detail below — section
 * paragraph, alt text, product picks — exists only on this page.
 *
 * Picks are stored as product **slugs** and resolved against `products.ts` at
 * read time, so a renamed or removed product drops out of the look rather than
 * rendering a dead link.
 *
 * ─────────────────────────────────────────────────────────────────────────
 * ⚠ PROVISIONAL DEMO COPY.
 *   The four moods come from the brief. The wording, the alt text and the
 *   product pairings were written for this proposal and must be replaced with
 *   approved content before the site is presented as the business's own.
 * ─────────────────────────────────────────────────────────────────────────
 */
import type { CategorySlug } from '../types';

export interface StyledSpaceDetail {
  slug: string;
  name: string;
  /** One line — shared with the homepage card. */
  blurb: string;
  /** Section paragraph: one step longer than the card blurb. */
  note: string;
  /** Key into the asset registry. */
  image: string;
  imageAlt: string;
  /** Product slugs — resolved by the route, unknown slugs are dropped. */
  picks: string[];
  /** Where "shop this look" lands. */
  shopCategory: CategorySlug;
  /** Deep link back to this section — also used by the homepage teaser. */
  to: string;
}

export const inspiration = {
  eyebrow: 'Inspiration',
  title: 'Styled spaces to borrow from.',
  supporting:
    'Four ways to put the collection together, depending on the mood you are after — each one shown with the pieces it is built from.',
  /**
   * Sits directly under the header. The looks are concept styling, so the
   * caveat belongs next to the first image, not in the footer.
   */
  note:
    'The rooms below are styled from the sample catalogue for this proposal. They are arrangements to borrow, not delivered sets.',

  spaces: [
    {
      slug: 'modern-living',
      name: 'Modern Living',
      blurb: 'Clean lines, dark accents, one confident pattern.',
      note:
        'Start with the console — a long, low line gives the wall something to settle against. Keep everything else quiet, then let one patterned chair carry the room.',
      image: 'console-art',
      imageAlt: 'A low console in a deep sable finish, styled with artwork above it',
      picks: ['sable-console-table', 'patterned-accent-chair', 'boucle-3-seat-sofa'],
      shopCategory: 'living',
      to: '/inspiration?space=modern-living',
    },
    {
      slug: 'warm-minimalism',
      name: 'Warm Minimalism',
      blurb: 'Few pieces, soft neutrals, nothing shouting.',
      note:
        'A low bed, one lamp and somewhere to put things down. The room works because nothing in it is competing for attention — warmth comes from the materials, not the count.',
      image: 'bedroom-wide-a',
      imageAlt: 'A calm bedroom in soft neutrals, sparsely furnished',
      picks: ['upholstered-queen-bed', 'ceramic-table-lamp', 'lift-top-storage-ottoman'],
      shopCategory: 'bedroom',
      to: '/inspiration?space=warm-minimalism',
    },
    {
      slug: 'contemporary-dining',
      name: 'Contemporary Dining',
      blurb: 'A table that works for weeknights and for company.',
      note:
        'One table that earns its space: upholstered seats for the long dinners, a sideboard for the things you do not want on the table, and light low enough to sit under.',
      image: 'dining-wide-b',
      imageAlt: 'A dining table dressed with decorative pieces from the showroom floor',
      picks: ['marble-dining-table-set', 'mirrored-accent-cabinet', 'ceramic-table-lamp'],
      shopCategory: 'dining',
      to: '/inspiration?space=contemporary-dining',
    },
    {
      slug: 'relaxed-bedroom',
      name: 'Relaxed Bedroom',
      blurb: 'Low profiles, layered bedding, warm light.',
      note:
        'Build it from the bed out: a tall headboard to lean against, a stool at the foot of it, and one lamp that makes the room usable after dark.',
      image: 'bedroom-wide-b',
      imageAlt: 'A bedroom with a low bed, layered bedding and warm lamplight',
      picks: ['channel-tufted-king-bed', 'tufted-vanity-stool', 'ceramic-table-lamp'],
      shopCategory: 'bedroom',
      to: '/inspiration?space=relaxed-bedroom',
    },
  ] satisfies StyledSpaceDetail[],

  cta: {
    eyebrow: 'From look to living room',
    title: 'Borrow the arrangement, choose your own pieces.',
    supporting:
      'Every look above is built from the sample catalogue — open it, compare pieces, and see what each one costs.',
    primary: { label: 'Browse the collection', to: '/shop' },
    secondary: { label: 'Talk to the showroom', to: '/contact' },
  },
} as const;

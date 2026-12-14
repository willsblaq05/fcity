/**
 * Homepage copy — all of it, in one file.
 *
 * Kept apart from `site.ts` (brand facts) because this is *page content*, not
 * brand identity: it is the text most likely to be rewritten once the client
 * supplies approved wording. Having it in one place means a copy pass is a
 * single-file edit rather than a search across seven components.
 *
 * ─────────────────────────────────────────────────────────────────────────
 * ⚠ PROVISIONAL DEMO COPY.
 *   Nothing below is an official Furniture City slogan, claim or promise.
 *   It was written for this proposal and must be replaced with approved
 *   wording before the site is presented as the business's own.
 * ─────────────────────────────────────────────────────────────────────────
 */

export interface StyledSpace {
  slug: string;
  name: string;
  blurb: string;
  /** Key into the asset registry. */
  image: string;
  to: string;
}

export const home = {
  hero: {
    eyebrow: 'Contemporary furniture · Lagos',
    title: 'Furniture that makes a house feel like home.',
    supporting:
      'Discover thoughtfully styled furniture for contemporary living — pieces chosen for how they hold a room together.',
    primaryCta: { label: 'Explore Collection', to: '/shop' },
    secondaryCta: { label: 'Discover Our Spaces', to: '/inspiration' },
  },

  categories: {
    eyebrow: 'Shop by room',
    title: 'Start with the space you are furnishing.',
    supporting:
      'Five rooms, each edited down to the pieces that actually belong in them.',
  },

  featured: {
    eyebrow: 'Featured collection',
    title: 'The pieces we would build a room around.',
    supporting:
      'A short edit of anchors — a sofa, a bed, a cabinet — chosen because everything else is easier once they are in place.',
    cta: { label: 'View collection', to: '/shop' },
    /**
     * The sample-content disclaimer sits directly under the first product
     * section, where a visitor first sees a price. Disclaimers belong next to
     * the claim, not buried in the footer.
     */
    sampleNote:
      'Sample collection — product names, prices and specifications are illustrative content for this proposal, not live inventory.',
  },

  editorial: {
    eyebrow: 'The showroom floor',
    title: 'Room to run your hand along the fabric.',
    supporting:
      'Every piece is chosen in person, under real light, at real scale. What you see in the showroom is what arrives in your home.',
    cta: { label: 'Read our approach', to: '/about' },
    /** Asset-registry key. A texture close-up — the one non-room shot in the set. */
    image: 'living-wide-b',
    imageAlt: 'A hand resting on deeply textured upholstery',
  },

  popular: {
    eyebrow: 'Popular picks',
    title: 'Four that hold a room together.',
    supporting:
      'An editorial pick rather than a sales ranking — pieces that layer easily with the rest of the collection.',
    cta: { label: 'Browse all furniture', to: '/shop' },
  },

  brand: {
    eyebrow: 'About Furniture City',
    // Deliberately NOT `site.tagline` — that line already sits in the
    // announcement bar at the top of every page, and repeating it verbatim
    // here would read as a lack of copy rather than emphasis.
    title: 'A showroom for the whole home.',
    supporting:
      'A contemporary furniture showroom built around one idea: a home should be easy to put together. Browse the collection here, then come and see it in person.',
    cta: { label: 'Visit us', to: '/contact' },
    secondaryCta: { label: 'About the showroom', to: '/about' },
    /** Asset-registry key — the showroom-floor frame with a person in it. */
    image: 'dining-wide-a',
    imageAlt: 'The Furniture City showroom floor, styled for browsing',
  },

  styled: {
    eyebrow: 'Inspiration',
    title: 'Styled spaces to borrow from.',
    supporting: 'Four ways to put the collection together, depending on the mood you are after.',
    cta: { label: 'See all inspiration', to: '/inspiration' },
  },

  enquiry: {
    eyebrow: 'Personal assistance',
    title: "Let's find the right pieces for your space.",
    supporting:
      'Get in touch to discuss a room, compare pieces or confirm next steps with the showroom.',
    cta: { label: 'Start an enquiry', to: '/contact' },
  },

  /** Four room moods — concept list from the brief. */
  spaces: [
    {
      slug: 'modern-living',
      name: 'Modern Living',
      blurb: 'Clean lines, dark accents, one confident pattern.',
      image: 'console-art',
      to: '/inspiration?space=modern-living',
    },
    {
      slug: 'warm-minimalism',
      name: 'Warm Minimalism',
      blurb: 'Few pieces, soft neutrals, nothing shouting.',
      image: 'bedroom-wide-a',
      to: '/inspiration?space=warm-minimalism',
    },
    {
      slug: 'contemporary-dining',
      name: 'Contemporary Dining',
      blurb: 'A table that works for weeknights and for company.',
      image: 'dining-wide-b',
      to: '/inspiration?space=contemporary-dining',
    },
    {
      slug: 'relaxed-bedroom',
      name: 'Relaxed Bedroom',
      blurb: 'Low profiles, layered bedding, warm light.',
      image: 'bedroom-wide-b',
      to: '/inspiration?space=relaxed-bedroom',
    },
  ] satisfies StyledSpace[],
} as const;

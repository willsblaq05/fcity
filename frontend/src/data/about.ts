/**
 * About page copy.
 *
 * Two jobs: say what the showroom is, and be explicit about which facts on
 * this site came from the business and which were written for the proposal.
 * The second job exists because the first one cannot be done honestly
 * otherwise — no founding date, history, awards or mission were supplied, so
 * none appear here.
 *
 * ─────────────────────────────────────────────────────────────────────────
 * ⚠ PROVISIONAL DEMO COPY.
 *   Written for this proposal. The "real / placeholder / sample" lists below
 *   must stay accurate — they are the page's whole reason to exist.
 * ─────────────────────────────────────────────────────────────────────────
 */

/** One principle on the About page: a short claim plus its explanation. */
export interface Principle {
  title: string;
  body: string;
}

export const about = {
  eyebrow: 'About the showroom',
  title: 'A showroom for the whole home.',
  intro:
    'A contemporary furniture showroom in Lagos — browse the collection here, then come and see it in person. This page says what the showroom is, and what this proposal has and has not been told.',

  story: {
    eyebrow: 'The idea',
    title: 'A home should be easy to put together.',
    body: [
      'One roof, five rooms, and a collection edited so the pieces work with each other rather than merely beside each other. You start with the room you are furnishing, not with a product code.',
      'Everything here is chosen the way the showroom floor is — in person, under real light, at real scale. What you see on this site is what you can run your hand along when you visit.',
    ],
    image: 'dining-wide-a',
    imageAlt: 'The showroom floor, styled so the pieces can be seen together',
  },

  principles: {
    eyebrow: 'How we work',
    title: 'Three things the collection is built on.',
    items: [
      {
        title: 'Chosen in person',
        body: 'Pieces are selected under real light at real scale, so the photograph and the showroom floor agree with each other.',
      },
      {
        title: 'Edited, not endless',
        body: 'Five rooms, a short list in each. The catalogue stays small enough that everything in it can be seen together in one visit.',
      },
      {
        title: 'Nothing oversold',
        body: 'Where a price, a specification or an address is not yet verified, the site says so next to it rather than around it.',
      },
    ] satisfies Principle[],
  },

  /**
   * The honesty block. `site.ts` flags every unverified value with
   * `placeholder: true`; this section states the same distinction in prose,
   * so a visitor does not have to infer it from a badge.
   */
  transparency: {
    eyebrow: 'Straight answers',
    title: 'What is real on this site, and what is not.',
    intro:
      'This is a design proposal, not the business’s own website. Where a fact came from Furniture City, it is used as it was given. Where it did not, it is marked rather than invented.',
    groups: [
      {
        label: 'Taken from the business',
        items: [
          'The photography, extracted from the brand’s own Instagram',
          '“Everything Home, under one roof!” — the Instagram bio line',
          '“Comfort for every residence” — from the brand’s own end card',
          'The Instagram profile, @furniturecity.ng',
        ] satisfies string[],
      },
      {
        label: 'Placeholder — to be confirmed',
        items: [
          'The showroom address',
          'Opening hours',
          'The WhatsApp number',
        ] satisfies string[],
      },
      {
        label: 'Sample content written for this proposal',
        items: [
          'Product names, prices and specifications',
          'The four styled spaces and how they are arranged',
          'The wording of this page',
        ] satisfies string[],
      },
    ],
  },

  cta: {
    eyebrow: 'Next step',
    title: 'Come and see it in person.',
    supporting: 'Bring measurements, or just a room you are stuck on — both are a good reason to visit.',
    primary: { label: 'Visit & contact', to: '/contact' },
    secondary: { label: 'Browse the collection', to: '/shop' },
  },
} as const;

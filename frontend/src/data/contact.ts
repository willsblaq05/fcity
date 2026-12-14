/**
 * Contact page copy.
 *
 * The channel cards themselves read from `site.ts` — this file only holds the
 * page's own wording, so a verified address or WhatsApp number supplied later
 * is a `site.ts` edit and updates the footer and this page together.
 *
 * The page has no enquiry form by design: there is no backend to post to, and
 * the only confirmed channel is the Instagram profile. Presenting a form that
 * cannot send would be the same class of mistake as inventing a phone number.
 *
 * ─────────────────────────────────────────────────────────────────────────
 * ⚠ PROVISIONAL DEMO COPY.
 *   Written for this proposal. The list of what to include in an enquiry is
 *   guidance written here, not a stated business policy.
 * ─────────────────────────────────────────────────────────────────────────
 */
export const contact = {
  eyebrow: 'Visit & contact',
  title: 'Talk to the showroom.',
  intro:
    'Questions about a piece, a room, or whether something is in stock — the showroom answers those. One channel below is confirmed; the rest are marked until they are verified.',

  /** Rendered as a highlighted note directly under the header. */
  channelNote:
    'The Instagram profile is the one channel confirmed from the brand’s own bio. The address, opening hours and WhatsApp number are placeholders until verified details are supplied, and are labelled as such.',

  channels: {
    heading: 'Ways to reach us',
    /** Explains why the WhatsApp card is not a link. */
    unverifiedHint: 'Placeholder — not yet a working link',
  },

  enquiry: {
    eyebrow: 'Before you message',
    title: 'What to include.',
    supporting: 'Three things make an answer possible on the first reply.',
    items: [
      'The room you are furnishing, and its measurements if you have them',
      'The pieces you are comparing — a link to them from this site is enough',
      'Your timeline, and whether you need delivery outside the showroom visit',
    ],
    deliveryNote: 'Delivery is arranged case by case — see the note in the footer for the current position.',
  },

  cta: {
    eyebrow: 'Not ready to talk?',
    title: 'Browse first, decide later.',
    supporting: 'The collection and the four styled spaces are both open without contacting anyone.',
    primary: { label: 'Browse the collection', to: '/shop' },
    secondary: { label: 'See the inspiration', to: '/inspiration' },
  },
} as const;

/**
 * Every brand-specific string on the site lives here.
 *
 * This is the rebrand switch: changing this one file re-skins the header,
 * footer, contact page and enquiry messages for a different client without
 * touching a component.
 *
 * ─────────────────────────────────────────────────────────────────────────
 * ⚠ PLACEHOLDER VALUES — clearly marked so they cannot ship by accident.
 *   WhatsApp number, address and opening hours were not publicly available.
 *   Replace all `placeholder: true` entries with verified details before
 *   this demo is shown as anything more than a concept.
 * ─────────────────────────────────────────────────────────────────────────
 */
export const site = {
  name: 'Furniture City',
  legalName: 'Furniture City Nigeria',

  /** From the Instagram bio. */
  tagline: 'Everything Home, under one roof!',
  /** From their own end-card — used as the quiet brand line in the footer. */
  brandLine: 'Comfort for every residence',

  instagram: {
    handle: '@furniturecity.ng',
    url: 'https://www.instagram.com/furniturecity.ng/',
    followers: '2,944',
  },

  whatsapp: {
    /** International format, digits only — used to build wa.me links. */
    number: '2348000000000',
    display: '+234 800 000 0000',
    placeholder: true as const,
  },

  address: {
    line1: 'Showroom address to be confirmed',
    city: 'Lagos',
    country: 'Nigeria',
    placeholder: true as const,
    /** Google Maps query — empty until a verified address exists. */
    mapsUrl: '',
  },

  hours: {
    weekday: 'Mon – Sat: 9:00 – 18:00',
    sunday: 'Sun: Closed',
    timezone: 'WAT (UTC+1)',
    placeholder: true as const,
  },

  /** Static delivery note — no calculator, because there is no logistics data. */
  deliveryNote: 'Delivery available across Lagos and nationwide by arrangement.',

  /**
   * Announcement bar copy.
   *
   * Deliberately makes no claim about services, delivery policy or promotions
   * — the bar sits at the very top of every page, so anything written here is
   * read as a commitment from the business. The line is the Instagram bio,
   * which is verifiable, rather than an offer we invented.
   *
   * `linkTo` points at a route whose content lands in a later phase; the
   * destination is a placeholder until then.
   */
  announcement: {
    text: 'Everything Home, under one roof!',
    linkLabel: 'Explore the collection',
    linkTo: '/shop',
    /** Bump to re-show the bar for anyone who dismissed the previous version. */
    version: 1,
  },

  /** Concept demo. Not affiliated with, endorsed by, or operated by Furniture City. */
  disclaimer:
    'Concept demo built as a design proposal. Not affiliated with, endorsed by, or operated by Furniture City Nigeria.',
} as const;

export type Site = typeof site;

/**
 * Enquiry page copy — the destination the cart drawer's "Continue to enquiry"
 * button points at.
 *
 * The page exists to hand the visitor something they can actually send. There
 * is no backend behind this demo, so the page never claims to transmit
 * anything: it composes a summary, and the visitor sends it themselves over
 * WhatsApp or Instagram. Copying the message is therefore the primary action
 * and the WhatsApp button is secondary — and disabled until a verified number
 * exists (`lib/whatsapp.ts` owns that guard).
 *
 * ─────────────────────────────────────────────────────────────────────────
 * ⚠ PROVISIONAL DEMO COPY.
 *   Written for this proposal. Nothing here states a business policy.
 * ─────────────────────────────────────────────────────────────────────────
 */
export const enquiry = {
  eyebrow: 'Your enquiry list',
  title: 'Review your enquiry.',
  intro:
    'Everything you added while browsing, in one place. Check the quantities, add a note, then send it to the showroom yourself.',

  empty: {
    title: 'Your enquiry list is empty',
    body: 'Add pieces as you browse to keep the items you may want to enquire about together.',
    cta: { label: 'Browse the collection', to: '/shop' },
    secondaryCta: { label: 'See how to reach us', to: '/contact' },
    note: 'No payment is taken online — every order starts with a conversation.',
  },

  list: {
    heading: 'On your list',
    /** Under the subtotal, matching the drawer's wording exactly. */
    subtotalNote:
      'Product subtotal only. No delivery fees, taxes or payment are included.',
    clearLabel: 'Clear list',
    clearConfirm: 'Clear the whole enquiry list?',
  },

  note: {
    label: 'Anything we should know?',
    description:
      'Room, measurements, timeline — whatever lets the showroom answer in one reply.',
    placeholder:
      'e.g. Living room is 4 × 5 m, after a sofa and a console, ready within two weeks.',
    maxLength: 400,
  },

  send: {
    eyebrow: 'Send it',
    title: 'Nothing is sent from this site.',
    supporting:
      'This is a design proposal with no backend, so no message leaves your browser from here. Copy the summary below and send it yourself — the WhatsApp button opens with the message ready as soon as a verified number exists.',
    previewLabel: 'Message preview',
    copyLabel: 'Copy enquiry summary',
    copySuccess: {
      title: 'Enquiry summary copied',
      description: 'Paste it into WhatsApp or Instagram to send it to the showroom.',
    },
    copyError: {
      title: 'Could not copy the summary',
      description: 'The preview is selected — copy it with Ctrl/Cmd + C.',
    },
    whatsappLabel: 'Continue to WhatsApp',
    whatsappNote:
      'The showroom’s WhatsApp number is still to be confirmed, so this stays disabled. Instagram is the working channel until then.',
    instagramLabel: 'Message on Instagram',
    browseLabel: 'Keep browsing',
  },
} as const;

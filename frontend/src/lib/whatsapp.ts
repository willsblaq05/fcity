import { site } from '../data/site';

/**
 * WhatsApp deep links, in one place.
 *
 * The product page and the enquiry page must agree on whether a number is
 * usable: a `wa.me` link built from the placeholder number would open a chat
 * with a stranger, so the guard is shared rather than copy-pasted. Supplying
 * a verified number in `site.ts` (and clearing its `placeholder` flag)
 * switches every caller on at once.
 */
export const whatsappConfigured =
  !site.whatsapp.placeholder && /^\d{8,15}$/.test(site.whatsapp.number);

/** `wa.me` URL for `text`, or `undefined` while the number is a placeholder. */
export function whatsappHref(text: string): string | undefined {
  if (!whatsappConfigured) return undefined;
  return `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(text)}`;
}

import { Instagram, MapPin, Clock, MessageCircle } from 'lucide-react';
import { Container } from '../components/ui/Container';
import { site } from '../data/site';

/**
 * Site footer.
 *
 * Carries the affiliation disclaimer, which is a hard requirement for this
 * demo — it must never read as an official Furniture City property. Contact
 * details are repeated here because every page should end within one glance
 * of a way to reach the business.
 */
export function Footer() {
  return (
    <footer className="border-t border-border bg-surface-muted">
      <Container className="py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-3 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <p className="font-display text-xl leading-none font-medium text-text">{site.name}</p>
            <p className="mt-2 max-w-[24ch] text-sm leading-relaxed text-text-muted">
              {site.tagline}
            </p>
            <p className="mt-4 text-[0.6875rem] tracking-[0.16em] text-text-subtle uppercase">
              {site.brandLine}
            </p>
          </div>

          {/* Contact */}
          <div>
            <h2 className="text-[0.6875rem] tracking-[0.16em] text-text-subtle uppercase">
              Visit &amp; contact
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-text-muted">
              <li className="flex gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-stone" aria-hidden="true" />
                <span>
                  {site.address.line1}
                  <br />
                  {site.address.city}, {site.address.country}
                  {site.address.placeholder && (
                    <span className="mt-0.5 block text-xs text-text-subtle">
                      Placeholder — to be confirmed
                    </span>
                  )}
                </span>
              </li>
              <li className="flex gap-2.5">
                <Clock className="mt-0.5 size-4 shrink-0 text-stone" aria-hidden="true" />
                <span>
                  {site.hours.weekday}
                  <br />
                  {site.hours.sunday}
                </span>
              </li>
            </ul>
          </div>

          {/* Channels */}
          <div>
            <h2 className="text-[0.6875rem] tracking-[0.16em] text-text-subtle uppercase">
              Order &amp; enquiries
            </h2>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href={site.instagram.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2.5 rounded-sm text-sm text-text underline-offset-4 transition-colors hover:text-clay hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                >
                  <Instagram className="size-4 text-stone" aria-hidden="true" />
                  {site.instagram.handle}
                </a>
              </li>
              <li>
                <span className="inline-flex items-center gap-2.5 rounded-sm text-sm text-text-muted">
                  <MessageCircle className="size-4 text-stone" aria-hidden="true" />
                  {site.whatsapp.display}
                  {site.whatsapp.placeholder && (
                    <span className="rounded-sm bg-surface-sunken px-1.5 py-0.5 text-[0.625rem] tracking-wide uppercase">
                      placeholder
                    </span>
                  )}
                </span>
              </li>
            </ul>

            <p className="mt-5 max-w-[34ch] text-xs leading-relaxed text-text-subtle">
              {site.deliveryNote}
            </p>
          </div>
        </div>

        {/* Disclaimer — required, and deliberately not buried. */}
        <div className="mt-10 border-t border-border pt-6">
          <p className="max-w-[80ch] text-xs leading-relaxed text-text-subtle">
            {site.disclaimer}
          </p>
        </div>
      </Container>
    </footer>
  );
}

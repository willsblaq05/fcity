import { Compass } from 'lucide-react';
import { PageShell } from '../layout/PageShell';
import { ButtonLink } from '../components/ui/ButtonLink';
import { Badge } from '../components/ui/Badge';

/**
 * 404.
 *
 * Designed rather than defaulted: it states what happened, and offers two real
 * next actions instead of a dead end. Product deep links will land here whenever
 * a slug changes, so it needs to feel intentional.
 */
export function NotFound() {
  return (
    <PageShell eyebrow="Error 404" title="This page has been moved">
      <div className="rounded-lg border border-border bg-surface px-6 py-12 text-center shadow-card">
        <span className="mx-auto flex size-12 items-center justify-center rounded-pill bg-surface-sunken">
          <Compass className="size-5 text-stone" aria-hidden="true" />
        </span>

        <p className="mx-auto mt-5 max-w-[46ch] text-lead text-text-muted">
          The link you followed does not point at anything on this site. The showroom is still
          exactly where you left it.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <ButtonLink to="/">Back to the homepage</ButtonLink>
          <ButtonLink
            to="https://www.instagram.com/furniturecity.ng/"
            target="_blank"
            rel="noreferrer noopener"
            variant="outline"
          >
            Visit us on Instagram
          </ButtonLink>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          <Badge tone="neutral">Browse next</Badge>
          <ButtonLink to="/shop" variant="ghost" size="sm">
            Explore the collection
          </ButtonLink>
        </div>
      </div>
    </PageShell>
  );
}

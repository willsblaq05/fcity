import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { X } from 'lucide-react';
import { Container } from '../components/ui/Container';
import { IconButton } from '../components/ui/IconButton';
import { site } from '../data/site';

/**
 * Key is versioned so bumping `site.announcement.version` re-shows the bar for
 * anyone who dismissed the old copy — a dismissal should not silently hide a
 * message the business has since changed.
 */
const storageKey = (version: number) => `fc:announcement-dismissed:v${version}`;

function readDismissed(version: number): boolean {
  try {
    return window.localStorage.getItem(storageKey(version)) === '1';
  } catch {
    // Private mode or blocked storage — treat as not dismissed rather than
    // throwing, so the bar still renders.
    return false;
  }
}

function writeDismissed(version: number): void {
  try {
    window.localStorage.setItem(storageKey(version), '1');
  } catch {
    /* non-fatal: the bar simply reappears next visit */
  }
}

export interface AnnouncementBarProps {
  /** Set false to render the bar without a dismiss control. */
  dismissible?: boolean;
}

/**
 * Thin strip above the header.
 *
 * Extracted from `MainLayout` so the header's sticky offset stays independent
 * of whether a banner is showing, and so copy lives in `site.ts` rather than
 * being hardcoded here.
 *
 * Dismissal is opt-out rather than opt-in: a permanently pinned strip costs
 * vertical space on every mobile visit, and the content is not urgent enough
 * to justify that.
 */
export function AnnouncementBar({ dismissible = true }: AnnouncementBarProps) {
  const { text, linkLabel, linkTo, version } = site.announcement;
  const [dismissed, setDismissed] = useState(false);

  // Read once on mount: doing it during render would differ between the
  // server/first paint and subsequent renders, and this is a client-only demo.
  useEffect(() => {
    setDismissed(readDismissed(version));
  }, [version]);

  if (dismissed) return null;

  return (
    <div
      role="region"
      aria-label="Announcement"
      className="relative bg-espresso text-text-inverse"
    >
      <Container
        className={
          dismissible
            ? 'flex min-h-9 items-center justify-center gap-2 py-1.5 pr-10 text-center'
            : 'flex min-h-9 items-center justify-center gap-2 py-1.5 text-center'
        }
      >
        <p className="text-[0.6875rem] leading-snug tracking-[0.1em] uppercase sm:text-xs">
          {text}
        </p>
        <Link
          to={linkTo}
          className="hidden shrink-0 text-[0.6875rem] tracking-[0.1em] uppercase underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze sm:inline"
        >
          {linkLabel}
        </Link>
      </Container>

      {dismissible && (
        <IconButton
          label="Dismiss announcement"
          size="sm"
          onClick={() => {
            setDismissed(true);
            writeDismissed(version);
          }}
          className="absolute top-1/2 right-1.5 -translate-y-1/2 text-text-inverse hover:bg-white/10"
        >
          <X className="size-3.5" aria-hidden="true" />
        </IconButton>
      )}
    </div>
  );
}

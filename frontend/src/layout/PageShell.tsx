import { Container } from '../components/ui/Container';
import { Section } from '../components/ui/Section';
import { ButtonLink } from '../components/ui/ButtonLink';

export interface PageShellProps {
  title: string;
  eyebrow?: string;
  intro?: string;
  children?: React.ReactNode;
}

/**
 * Standard page header block.
 *
 * Gives every page identical vertical rhythm and breadcrumb placement without
 * each route re-declaring it — the consistency is what makes a multi-page site
 * feel like one product rather than a stack of templates.
 */
export function PageShell({ title, eyebrow, intro, children }: PageShellProps) {
  return (
    <>
      <Section density="compact" className="border-b border-border">
        <Container>
          {eyebrow && (
            <p className="mb-3 text-[0.6875rem] tracking-[0.16em] text-text-subtle uppercase">
              {eyebrow}
            </p>
          )}
          <h1 className="max-w-[18ch] font-display text-h1 leading-[var(--text-h1--line-height)] font-normal tracking-[var(--text-h1--letter-spacing)]">
            {title}
          </h1>
          {intro && (
            <p className="mt-4 max-w-[var(--wrap-prose)] text-lead text-text-muted">
              {intro}
            </p>
          )}
        </Container>
      </Section>

      {children && (
        <Section>
          <Container>{children}</Container>
        </Section>
      )}
    </>
  );
}

/**
 * Honest placeholder for routes whose real content arrives in a later phase.
 *
 * Deliberately not a fake page: it says exactly what is missing and offers a
 * working route back, so the demo never looks broken during a walkthrough.
 */
export function PagePlaceholder({ title, phase }: { title: string; phase: string }) {
  return (
    <PageShell
      eyebrow={`Scheduled for ${phase}`}
      title={title}
      intro="This route is wired into the layout and navigation already. The content is built in a later phase of this proposal."
    >
      <div className="rounded-lg border border-dashed border-border-strong bg-surface-muted px-6 py-10 text-center">
        <p className="text-sm text-text-muted">Nothing to show here yet.</p>
        <ButtonLink to="/" className="mt-5" variant="outline" size="sm">
          Back to the homepage
        </ButtonLink>
      </div>
    </PageShell>
  );
}

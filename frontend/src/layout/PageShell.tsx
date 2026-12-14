import { Container } from '../components/ui/Container';
import { Section } from '../components/ui/Section';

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

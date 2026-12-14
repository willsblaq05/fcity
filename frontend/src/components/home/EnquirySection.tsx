import { home } from '../../data/home';
import { Container } from '../ui/Container';
import { Section } from '../ui/Section';
import { ButtonLink } from '../ui/ButtonLink';
import { Reveal } from '../ui/Reveal';

/**
 * Final homepage conversion block.
 *
 * Kept separate from the footer and deliberately restrained: it offers one
 * verified in-app destination (the contact page), with no fabricated phone,
 * WhatsApp or showroom details.
 */
export function EnquirySection() {
  const { enquiry } = home;

  return (
    <Section tone="dark" density="compact" aria-labelledby="enquiry-heading">
      <Container>
        <Reveal className="flex flex-col gap-6 py-2 md:flex-row md:items-end md:justify-between md:gap-10">
          <div className="max-w-[40rem]">
            <p className="text-overline uppercase text-text-inverse/65">
              {enquiry.eyebrow}
            </p>
            <h2
              id="enquiry-heading"
              className="mt-3 font-display text-h2 leading-[var(--text-h2--line-height)] font-normal tracking-[var(--text-h2--letter-spacing)] text-text-inverse"
            >
              {enquiry.title}
            </h2>
            <p className="mt-4 max-w-[52ch] text-lead text-text-inverse/75">
              {enquiry.supporting}
            </p>
          </div>

          <ButtonLink
            to={enquiry.cta.to}
            variant="outline-inverse"
            size="lg"
            className="shrink-0"
          >
            {enquiry.cta.label}
          </ButtonLink>
        </Reveal>
      </Container>
    </Section>
  );
}

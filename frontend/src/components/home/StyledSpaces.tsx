import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { home } from '../../data/home';
import { anyImage } from '../../data/images';
import { Container } from '../ui/Container';
import { Section } from '../ui/Section';
import { ButtonLink } from '../ui/ButtonLink';
import { Media } from '../media/Media';
import { SectionHeader } from './SectionHeader';

/**
 * Inspiration / Styled Spaces.
 *
 * > **Note:** the brief for this section was truncated part-way through the
 * > concept list ("Modern Living / Warm Minimalism / Contemporary Dining /
 * > Relaxed Bedroom") with no requirements following it. It is built from
 * > those four visible concepts; if the intended spec differed, the section is
 * > self-contained and easy to re-cut.
 *
 * Numbered rather than labelled: the four cards are moods to browse, not
 * destinations to navigate to, so the index reads as an editorial list rather
 * than a category tile — which is what the Shop by Category section already
 * does directly above the fold.
 */
export function StyledSpaces() {
  const { styled, spaces } = home;

  return (
    <Section tone="muted">
      <Container>
        <SectionHeader
          eyebrow={styled.eyebrow}
          title={styled.title}
          supporting={styled.supporting}
          action={
            <ButtonLink to={styled.cta.to} variant="outline">
              {styled.cta.label}
            </ButtonLink>
          }
        />

        <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
          {spaces.map((space, index) => (
            <Link
              key={space.slug}
              to={space.to}
              className="group block rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              <Media
                src={anyImage(space.image) ?? ''}
                alt={space.name}
                ratio="landscape"
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                imgClassName="group-hover:scale-[1.04] motion-reduce:group-hover:scale-100"
              />

              <div className="mt-4">
                <span className="text-overline text-clay tabular-nums">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <h3 className="mt-1.5 font-display text-h4 leading-[var(--text-h4--line-height)] font-normal tracking-[var(--text-h4--letter-spacing)] transition-colors duration-fast group-hover:text-clay">
                  {space.name}
                </h3>

                <p className="mt-1.5 text-sm text-text-muted">{space.blurb}</p>

                <span className="mt-3 inline-flex items-center gap-1.5 text-[0.6875rem] tracking-[0.16em] text-text-subtle uppercase transition-colors duration-fast group-hover:text-clay">
                  Open the look
                  <ArrowRight
                    aria-hidden="true"
                    className="size-3 transition-transform duration-fast group-hover:translate-x-0.5"
                  />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </Section>
  );
}

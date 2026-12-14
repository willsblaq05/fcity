import { Check, FileText, HelpCircle } from 'lucide-react';
import { about } from '../data/about';
import { anyImage } from '../data/images';
import { PageShell } from '../layout/PageShell';
import { Container } from '../components/ui/Container';
import { Section } from '../components/ui/Section';
import { ButtonLink } from '../components/ui/ButtonLink';
import { Reveal } from '../components/ui/Reveal';
import { Media } from '../components/media/Media';

/**
 * About — what the showroom is, and which facts on this site are verified.
 *
 * The transparency block is the reason this page exists rather than a
 * mission statement: no founding date, history, awards or staff were supplied
 * for this proposal, so none are written here. Saying so plainly is more
 * useful to the client than filling the gap with plausible prose.
 */
export function AboutPage() {
  const storyImage = anyImage(about.story.image);

  const groupIcons = [Check, HelpCircle, FileText];
  const groupIconTones = ['text-success', 'text-clay', 'text-stone'];

  return (
    <>
      <PageShell eyebrow={about.eyebrow} title={about.title} intro={about.intro} />

      {/* The idea — image leads so mobile opens on the showroom floor. */}
      <Section tone="muted" aria-labelledby="about-story-heading">
        <Container>
          <div className="grid gap-8 md:grid-cols-12 md:items-center md:gap-12">
            <div className="md:col-span-7">
              <Media
                src={storyImage ?? ''}
                alt={about.story.imageAlt}
                ratio="landscape"
                priority
                sizes="(min-width: 768px) 58vw, 100vw"
                className="rounded-sm"
              />
            </div>

            <div className="md:col-span-5">
              <Reveal>
                <p className="text-overline uppercase text-text-subtle">{about.story.eyebrow}</p>

                <h2
                  id="about-story-heading"
                  className="mt-3 font-display text-h2 leading-[var(--text-h2--line-height)] font-normal tracking-[var(--text-h2--letter-spacing)]"
                >
                  {about.story.title}
                </h2>

                {about.story.body.map((paragraph) => (
                  <p key={paragraph} className="mt-4 text-lead text-text-muted">
                    {paragraph}
                  </p>
                ))}
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      {/* Principles. */}
      <Section aria-labelledby="about-principles-heading">
        <Container>
          <Reveal className="max-w-[36rem]">
            <p className="text-overline uppercase text-text-subtle">{about.principles.eyebrow}</p>

            <h2
              id="about-principles-heading"
              className="mt-3 font-display text-h2 leading-[var(--text-h2--line-height)] font-normal tracking-[var(--text-h2--letter-spacing)]"
            >
              {about.principles.title}
            </h2>
          </Reveal>

          <ul className="mt-10 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {about.principles.items.map((principle, index) => (
              <li key={principle.title} className="border-t border-border-strong pt-5">
                <span className="text-overline text-clay tabular-nums">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <h3 className="mt-2 font-display text-h4 leading-[var(--text-h4--line-height)] font-normal tracking-[var(--text-h4--letter-spacing)]">
                  {principle.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-text-muted">{principle.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* What is real / placeholder / sample. */}
      <Section tone="sunken" aria-labelledby="about-transparency-heading">
        <Container>
          <Reveal className="max-w-[46rem]">
            <p className="text-overline uppercase text-text-subtle">{about.transparency.eyebrow}</p>

            <h2
              id="about-transparency-heading"
              className="mt-3 font-display text-h2 leading-[var(--text-h2--line-height)] font-normal tracking-[var(--text-h2--letter-spacing)]"
            >
              {about.transparency.title}
            </h2>

            <p className="mt-4 max-w-[var(--wrap-prose)] text-lead text-text-muted">
              {about.transparency.intro}
            </p>
          </Reveal>

          <ul className="mt-10 grid gap-8 md:grid-cols-3">
            {about.transparency.groups.map((group, groupIndex) => {
              const Icon = groupIcons[groupIndex] ?? Check;
              const tone = groupIconTones[groupIndex] ?? 'text-stone';

              return (
                <li key={group.label} className="border-t border-border-strong pt-5">
                  <h3 className="flex items-start gap-2 text-[0.6875rem] leading-[var(--text-overline--line-height)] font-medium tracking-[var(--text-overline--letter-spacing)] text-text uppercase">
                    <Icon className={tone} aria-hidden="true" />
                    {group.label}
                  </h3>

                  <ul className="mt-4 space-y-2.5">
                    {group.items.map((item) => (
                      <li key={item} className="text-sm leading-relaxed text-text-muted">
                        {item}
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ul>
        </Container>
      </Section>

      {/* Close. */}
      <Section tone="dark" aria-labelledby="about-cta-heading">
        <Container>
          <Reveal className="flex flex-col gap-6 py-2 md:flex-row md:items-end md:justify-between md:gap-10">
            <div className="max-w-[40rem]">
              <p className="text-overline uppercase text-text-inverse/65">{about.cta.eyebrow}</p>

              <h2
                id="about-cta-heading"
                className="mt-3 font-display text-h2 leading-[var(--text-h2--line-height)] font-normal tracking-[var(--text-h2--letter-spacing)] text-text-inverse"
              >
                {about.cta.title}
              </h2>

              <p className="mt-4 max-w-[52ch] text-lead text-text-inverse/75">
                {about.cta.supporting}
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap gap-3">
              <ButtonLink to={about.cta.primary.to} variant="outline-inverse" size="lg">
                {about.cta.primary.label}
              </ButtonLink>
              <ButtonLink to={about.cta.secondary.to} variant="outline-inverse" size="lg">
                {about.cta.secondary.label}
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}

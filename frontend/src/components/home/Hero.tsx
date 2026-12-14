import heroVideo from '../../assets/hero/hero.mp4';
import heroPoster from '../../assets/hero/poster.webp';
import { home } from '../../data/home';
import { Container } from '../ui/Container';
import { ButtonLink } from '../ui/ButtonLink';
import { Reveal } from '../ui/Reveal';
import { VideoMedia } from '../media/VideoMedia';
import { useMediaQuery } from '../../hooks/useMediaQuery';

/**
 * Hero.
 *
 * Built as a two-item grid where both children occupy the same cell, rather
 * than absolutely positioning the video: `cn` here is a plain joiner with no
 * Tailwind-aware merge, so passing `absolute` to `VideoMedia` — whose base
 * already includes `relative` — would emit both utilities and leave the winner
 * to stylesheet order. Grid overlap sidesteps that entirely and keeps the
 * video in normal flow for sizing.
 *
 * The footage is the showroom reel extracted from the brand's own page, which
 * is why it leads rather than a still. `VideoMedia` supplies the poster for
 * reduced-motion users and for autoplay rejection, so the section is complete
 * even when nothing plays.
 */
export function Hero() {
  const { hero } = home;
  const allowVideo = useMediaQuery('(min-width: 768px)');

  return (
    <section className="grid overflow-hidden bg-espresso" aria-labelledby="hero-heading">
      <VideoMedia
        src={heroVideo}
        poster={heroPoster}
        decorative
        enabled={allowVideo}
        ratio="auto"
        className="col-start-1 row-start-1 h-[72svh] max-h-[760px] min-h-[520px] w-full md:h-[78svh]"
      />

      {/* z-10 so the copy paints above the footage and its scrim. */}
      <div className="relative z-10 col-start-1 row-start-1 flex items-end pb-14 md:pb-20">
        <Container>
          <Reveal>
            <p className="text-overline uppercase text-text-inverse/70">{hero.eyebrow}</p>

            <h1
              id="hero-heading"
              className="mt-4 max-w-[15ch] font-display text-display leading-[var(--text-display--line-height)] font-normal tracking-[var(--text-display--letter-spacing)] text-text-inverse"
            >
              {hero.title}
            </h1>

            <p className="mt-5 max-w-[44ch] text-lead text-text-inverse/85">
              {hero.supporting}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink to={hero.primaryCta.to} size="lg">
                {hero.primaryCta.label}
              </ButtonLink>
              <ButtonLink to={hero.secondaryCta.to} variant="outline-inverse" size="lg">
                {hero.secondaryCta.label}
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </div>
    </section>
  );
}

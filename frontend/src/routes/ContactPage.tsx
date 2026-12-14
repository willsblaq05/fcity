import type { ReactNode } from 'react';
import { Clock, ExternalLink, Instagram, MapPin, MessageCircle, Info } from 'lucide-react';
import { contact } from '../data/contact';
import { site } from '../data/site';
import { PageShell } from '../layout/PageShell';
import { Container } from '../components/ui/Container';
import { Section } from '../components/ui/Section';
import { ButtonLink } from '../components/ui/ButtonLink';
import { Badge } from '../components/ui/Badge';
import { Reveal } from '../components/ui/Reveal';

interface ChannelCard {
  key: string;
  icon: typeof MapPin;
  label: string;
  body: ReactNode;
  /** Unverified details are labelled, exactly as the footer labels them. */
  badge?: { text: string; tone: 'neutral' | 'success' };
}

/**
 * Contact — the channels, honestly labelled, plus what to include in an
 * enquiry. No form: there is no backend to post to, and the only channel
 * confirmed from the brand's own material is the Instagram profile. A form
 * that could not send would be the same mistake as an invented phone number.
 *
 * Every value below is read from `site.ts`, so supplying a verified address
 * or WhatsApp number updates this page and the footer together.
 */
export function ContactPage() {
  const channels: ChannelCard[] = [
    {
      key: 'address',
      icon: MapPin,
      label: 'Showroom address',
      body: (
        <>
          {site.address.line1}
          <br />
          {site.address.city}, {site.address.country}
        </>
      ),
      badge: site.address.placeholder ? { text: 'placeholder', tone: 'neutral' } : undefined,
    },
    {
      key: 'hours',
      icon: Clock,
      label: 'Opening hours',
      body: (
        <>
          {site.hours.weekday}
          <br />
          {site.hours.sunday}
          <br />
          <span className="text-xs text-text-subtle">{site.hours.timezone}</span>
        </>
      ),
      badge: site.hours.placeholder ? { text: 'placeholder', tone: 'neutral' } : undefined,
    },
    {
      key: 'whatsapp',
      icon: MessageCircle,
      label: 'WhatsApp',
      body: (
        <>
          {site.whatsapp.display}
          {site.whatsapp.placeholder && (
            <span className="mt-1 block text-xs text-text-subtle">
              {contact.channels.unverifiedHint}
            </span>
          )}
        </>
      ),
      badge: site.whatsapp.placeholder ? { text: 'placeholder', tone: 'neutral' } : undefined,
    },
    {
      key: 'instagram',
      icon: Instagram,
      label: 'Instagram',
      body: (
        <>
          {site.instagram.handle}
          <br />
          <span className="text-xs text-text-subtle">{site.instagram.followers} followers</span>
        </>
      ),
      badge: { text: 'confirmed', tone: 'success' },
    },
  ];

  return (
    <>
      <PageShell
        eyebrow={contact.eyebrow}
        title={contact.title}
        intro={contact.intro}
      >
        {/* The one channel that is verified, stated before the cards. */}
        <div className="flex gap-3 rounded-lg border border-border bg-surface-muted px-5 py-4">
          <Info className="mt-0.5 size-4 shrink-0 text-clay" aria-hidden="true" />
          <p className="text-sm leading-relaxed text-text-muted">{contact.channelNote}</p>
        </div>
      </PageShell>

      <Section aria-labelledby="contact-channels-heading">
        <Container>
          <h2
            id="contact-channels-heading"
            className="text-overline uppercase text-text-subtle"
          >
            {contact.channels.heading}
          </h2>

          <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {channels.map((channel) => {
              const Icon = channel.icon;
              const isInstagram = channel.key === 'instagram';

              return (
                <li
                  key={channel.key}
                  className="flex flex-col rounded-lg border border-border bg-surface p-6 shadow-card"
                >
                  <span className="flex size-10 items-center justify-center rounded-pill bg-surface-sunken">
                    <Icon className="size-5 text-stone" aria-hidden="true" />
                  </span>

                  <h3 className="mt-4 text-[0.6875rem] leading-[var(--text-overline--line-height)] font-medium tracking-[var(--text-overline--letter-spacing)] text-text uppercase">
                    {channel.label}
                  </h3>

                  <div className="mt-2 text-sm leading-relaxed text-text-muted">{channel.body}</div>

                  <div className="mt-auto flex items-center justify-between gap-2 pt-5">
                    {channel.badge ? (
                      <Badge tone={channel.badge.tone} uppercase>
                        {channel.badge.text}
                      </Badge>
                    ) : (
                      <span />
                    )}

                    {isInstagram && (
                      <a
                        href={site.instagram.url}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-1.5 rounded-sm text-sm text-text underline-offset-4 transition-colors hover:text-clay hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                      >
                        Open profile
                        <ExternalLink className="size-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </Container>
      </Section>

      {/* What to include — guidance, not a stated business policy. */}
      <Section tone="muted" aria-labelledby="contact-enquiry-heading">
        <Container>
          <div className="grid gap-8 md:grid-cols-12 md:gap-12">
            <div className="md:col-span-5">
              <Reveal>
                <p className="text-overline uppercase text-text-subtle">
                  {contact.enquiry.eyebrow}
                </p>

                <h2
                  id="contact-enquiry-heading"
                  className="mt-3 font-display text-h2 leading-[var(--text-h2--line-height)] font-normal tracking-[var(--text-h2--letter-spacing)]"
                >
                  {contact.enquiry.title}
                </h2>

                <p className="mt-4 max-w-[42ch] text-lead text-text-muted">
                  {contact.enquiry.supporting}
                </p>
              </Reveal>
            </div>

            <div className="md:col-span-7">
              <ol className="space-y-5">
                {contact.enquiry.items.map((item, index) => (
                  <li key={item} className="flex gap-4 border-t border-border pt-5">
                    <span className="text-overline text-clay tabular-nums">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <p className="text-sm leading-relaxed text-text-muted sm:text-body">{item}</p>
                  </li>
                ))}
              </ol>

              <p className="mt-6 text-xs leading-relaxed text-text-subtle">
                {contact.enquiry.deliveryNote}
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="dark" aria-labelledby="contact-cta-heading">
        <Container>
          <Reveal className="flex flex-col gap-6 py-2 md:flex-row md:items-end md:justify-between md:gap-10">
            <div className="max-w-[40rem]">
              <p className="text-overline uppercase text-text-inverse/65">{contact.cta.eyebrow}</p>

              <h2
                id="contact-cta-heading"
                className="mt-3 font-display text-h2 leading-[var(--text-h2--line-height)] font-normal tracking-[var(--text-h2--letter-spacing)] text-text-inverse"
              >
                {contact.cta.title}
              </h2>

              <p className="mt-4 max-w-[52ch] text-lead text-text-inverse/75">
                {contact.cta.supporting}
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap gap-3">
              <ButtonLink to={contact.cta.primary.to} variant="outline-inverse" size="lg">
                {contact.cta.primary.label}
              </ButtonLink>
              <ButtonLink to={contact.cta.secondary.to} variant="outline-inverse" size="lg">
                {contact.cta.secondary.label}
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}

import { useState, type ReactNode } from 'react';
import {
  Button,
  IconButton,
  Badge,
  Divider,
  Skeleton,
  Price,
  Input,
  Textarea,
  SearchInput,
  Drawer,
  Dialog,
  Reveal,
  useToast,
} from '../../components/ui';
import { Container } from '../../components/ui/Container';
import { Media } from '../../components/media/Media';
import { VideoMedia } from '../../components/media/VideoMedia';
import { PageShell } from '../../layout/PageShell';

import sofaDetail from '../../assets/products/sofa-detail.webp';
import diningWide from '../../assets/categories/dining-wide-a.webp';
import bedClose from '../../assets/products/bed-close-a.webp';
import lampStill from '../../assets/products/lamp-nightstand.webp';
import heroVideo from '../../assets/hero/hero.mp4';
import heroPoster from '../../assets/hero/poster.webp';

/* ── Token reference data ─────────────────────────────────────────────── */

const COLOR_GROUPS: { title: string; note: string; swatches: [string, string][] }[] = [
  {
    title: 'Neutral',
    note: 'Warm base. Never competes with photography.',
    swatches: [
      ['bone', '#FAF7F2'],
      ['ivory', '#F4EFE7'],
      ['sand', '#ECE4D8'],
      ['taupe', '#D3C7B6'],
      ['stone', '#8B8073'],
      ['espresso', '#2E2620'],
      ['ink', '#1B1714'],
    ],
  },
  {
    title: 'Action & accent',
    note: 'One primary action colour. Bronze is reserved for focus and highlights.',
    swatches: [
      ['clay', '#9C5A37'],
      ['clay-dark', '#7F472B'],
      ['bronze', '#C8A15A'],
      ['olive', '#6B7256'],
      ['success', '#4C7A5A'],
      ['danger', '#A4442F'],
    ],
  },
];

type TypeRow = { token: string; sample: string; cls: string; meta: string; family: 'display' | 'sans' };

const TYPE_SCALE: TypeRow[] = [
  { token: 'display', sample: 'Everything home', cls: 'text-display', meta: 'clamp 2.75 → 5.5rem · 1.02 · -0.028em', family: 'display' },
  { token: 'h1', sample: 'The showroom, reimagined', cls: 'text-h1', meta: 'clamp 2.25 → 3.75rem · 1.06 · -0.024em', family: 'display' },
  { token: 'h2', sample: 'Curated for the way you live', cls: 'text-h2', meta: 'clamp 1.75 → 2.75rem · 1.14 · -0.02em', family: 'display' },
  { token: 'h3', sample: 'Living room collections', cls: 'text-h3', meta: 'clamp 1.375 → 1.875rem · 1.24', family: 'display' },
  { token: 'h4', sample: 'Marlow three-seater sofa', cls: 'text-h4', meta: 'clamp 1.125 → 1.3125rem · 1.35', family: 'display' },
  { token: 'lead', sample: 'Hand-finished pieces, delivered across Lagos and beyond.', cls: 'text-lead', meta: 'clamp 1.0625 → 1.25rem · 1.6', family: 'sans' },
  { token: 'body', sample: 'Body copy carries the detail. It should disappear while you read it.', cls: 'text-body', meta: '1rem · 1.65', family: 'sans' },
  { token: 'sm', sample: 'Secondary information, specs and helper text.', cls: 'text-sm', meta: '0.875rem · 1.55', family: 'sans' },
  { token: 'xs', sample: 'Captions and fine print.', cls: 'text-xs', meta: '0.8125rem · 1.5', family: 'sans' },
];

/** Class names are written out in full — `rounded-${r}` would be invisible to Tailwind's scanner. */
const RADII: [string, string][] = [
  ['xs', 'rounded-xs'],
  ['sm', 'rounded-sm'],
  ['md', 'rounded-md'],
  ['lg', 'rounded-lg'],
  ['xl', 'rounded-xl'],
  ['2xl', 'rounded-2xl'],
  ['pill', 'rounded-pill'],
];
const SHADOWS: [string, string][] = [
  ['hairline', 'shadow-hairline'],
  ['card', 'shadow-card'],
  ['raised', 'shadow-raised'],
  ['overlay', 'shadow-overlay'],
];

/* ── Small presentational helpers ─────────────────────────────────────── */

function Block({ id, title, note, children }: { id: string; title: string; note?: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-28 py-10 first:pt-0">
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2 className="font-display text-h3 leading-[var(--text-h3--line-height)] font-normal tracking-[var(--text-h3--letter-spacing)]">
          {title}
        </h2>
        {note && <p className="text-xs text-text-subtle">{note}</p>}
      </div>
      {children}
      <Divider className="mt-10" />
    </section>
  );
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-5">
      <span className="w-28 shrink-0 text-[0.6875rem] tracking-[0.1em] text-text-subtle uppercase sm:text-right">
        {label}
      </span>
      <div className="flex min-w-0 flex-1 flex-wrap items-center gap-3">{children}</div>
    </div>
  );
}

/* ── Page ─────────────────────────────────────────────────────────────── */

/**
 * Phase 2 verification surface.
 *
 * This is not a marketing page — it exists so every token, variant and state
 * can be inspected in one place, at every breakpoint, before Phase 3 builds
 * real routes on top of them. It is replaced by the homepage in Phase 3.
 */
export function DesignSystem() {
  const [query, setQuery] = useState('');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const { toast } = useToast();

  return (
    <>
      <PageShell
        eyebrow="Phase 2 · Design system & UI foundation"
        title="Foundations"
        intro="Design tokens, typography, layout primitives and the reusable components every later phase is built from. Open this page at any breakpoint to audit spacing, contrast and touch targets."
      />

      <Container className="pb-16">
        {/* ── Colour ─────────────────────────────────────────────────── */}
        <Block id="colour" title="Colour" note="Tailwind v4 @theme — no config file">
          <div className="grid gap-8 md:grid-cols-2">
            {COLOR_GROUPS.map((group) => (
              <div key={group.title}>
                <p className="text-sm font-medium text-text">{group.title}</p>
                <p className="mb-4 mt-1 text-xs text-text-muted">{group.note}</p>
                <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
                  {group.swatches.map(([name, hex]) => (
                    <li key={name}>
                      <div
                        className="h-14 w-full rounded-md border border-border"
                        style={{ backgroundColor: hex }}
                      />
                      <p className="mt-1.5 truncate text-xs font-medium text-text">{name}</p>
                      <p className="text-[0.6875rem] text-text-subtle tabular-nums">{hex}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['Background', 'bg-bg'],
              ['Surface', 'bg-surface border border-border'],
              ['Primary text', 'text-text'],
              ['Secondary text', 'text-text-muted'],
            ].map(([label, cls]) => (
              <div key={label} className={`rounded-md px-4 py-5 ${cls}`}>
                <p className="text-sm font-medium">{label}</p>
                <p className="mt-0.5 text-xs opacity-70">Semantic role token</p>
              </div>
            ))}
          </div>
        </Block>

        {/* ── Typography ─────────────────────────────────────────────── */}
        <Block id="type" title="Typography" note="Fraunces display · Inter body · self-hosted">
          <div className="space-y-6">
            {TYPE_SCALE.map((row) => (
              <div key={row.token} className="grid gap-1.5 border-b border-border pb-5 last:border-0">
                <p className="text-[0.6875rem] tracking-[0.1em] text-text-subtle uppercase">
                  {row.token} <span className="ml-2 normal-case tracking-normal opacity-70">{row.meta}</span>
                </p>
                <p className={`${row.cls} ${row.family === 'display' ? 'font-display' : 'font-sans'}`}>
                  {row.sample}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-md border border-border bg-surface p-4">
              <p className="text-[0.6875rem] tracking-[0.1em] text-text-subtle uppercase">
                label · 0.75rem / 0.1em / uppercase
              </p>
              <p className="mt-2 text-xs font-medium tracking-[0.04em] text-text uppercase">
                In stock — showroom exclusive
              </p>
            </div>
            <div className="rounded-md border border-border bg-surface p-4">
              <p className="text-[0.6875rem] tracking-[0.1em] text-text-subtle uppercase">
                overline · 0.6875rem / 0.16em
              </p>
              <p className="mt-2 text-[0.6875rem] tracking-[0.16em] text-text-muted uppercase">
                Living room collections
              </p>
            </div>
          </div>
        </Block>

        {/* ── Spacing, shape, depth ──────────────────────────────────── */}
        <Block id="shape" title="Spacing, shape & depth" note="Section rhythm scales with the viewport">
          <div className="grid gap-8 lg:grid-cols-3">
            <div>
              <p className="mb-3 text-sm font-medium text-text">Radii — restrained</p>
              <ul className="flex flex-wrap gap-3">
                {RADII.map(([name, cls]) => (
                  <li key={name} className="text-center">
                    <div className={`size-14 border border-border-strong bg-surface-sunken ${cls}`} />
                    <p className="mt-1.5 text-[0.6875rem] text-text-subtle">{name}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="mb-3 text-sm font-medium text-text">Shadow — four levels only</p>
              <ul className="grid grid-cols-2 gap-3">
                {SHADOWS.map(([name, cls]) => (
                  <li key={name}>
                    {/* Border because a white tile on a bone page is otherwise
                        indistinguishable — the demo has to show the tile for
                        the shadow around it to mean anything. */}
                    <div
                      className={`h-16 rounded-lg border border-border bg-surface ${cls}`}
                    />
                    <p className="mt-1.5 text-[0.6875rem] text-text-subtle">{name}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="mb-3 text-sm font-medium text-text">Section rhythm</p>
              <div className="space-y-2">
                {[
                  ['-gutter', '1 → 1.5 → 2rem'],
                  ['-section-y', '4.5 → 6 → 7.5rem'],
                  ['-header-h', '4 → 4.5rem'],
                  ['-wrap-max', '80rem'],
                ].map(([token, value]) => (
                  <div
                    key={token}
                    className="flex items-baseline justify-between gap-3 rounded-md border border-border bg-surface px-3.5 py-2.5"
                  >
                    <code className="text-xs text-clay">{token}</code>
                    <span className="text-xs text-text-muted tabular-nums">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Block>

        {/* ── Buttons ────────────────────────────────────────────────── */}
        <Block id="buttons" title="Button" note="One primitive · five variants · three sizes">
          <div className="space-y-4">
            <Row label="Primary">
              <Button>Request a quote</Button>
              <Button variant="secondary">View collection</Button>
              <Button variant="outline">Learn more</Button>
              <Button variant="ghost">Skip</Button>
              <Button variant="danger">Remove</Button>
            </Row>

            <Row label="Sizes">
              <Button size="sm">Small</Button>
              <Button size="md">Medium</Button>
              <Button size="lg">Large</Button>
            </Row>

            <Row label="Loading">
              <Button loading>Sending</Button>
              <Button variant="outline" loading>
                Loading
              </Button>
              <Button variant="secondary" size="lg" loading>
                Please wait
              </Button>
            </Row>

            <Row label="Disabled">
              <Button disabled>Primary</Button>
              <Button variant="outline" disabled>
                Outline
              </Button>
              <Button variant="ghost" disabled>
                Ghost
              </Button>
            </Row>

            <Row label="Full width">
              <div className="w-full max-w-sm">
                <Button fullWidth iconEnd={<span aria-hidden="true">→</span>}>
                  Add to cart
                </Button>
              </div>
            </Row>

            <Row label="Icon button">
              <IconButton label="Add to wishlist">
                <HeartIcon />
              </IconButton>
              <IconButton label="Filter" variant="outline">
                <FilterIcon />
              </IconButton>
              <IconButton label="Share" variant="filled">
                <ShareIcon />
              </IconButton>
              <IconButton label="Disabled action" disabled>
                <ShareIcon />
              </IconButton>
            </Row>
          </div>
        </Block>

        {/* ── Badges & price ─────────────────────────────────────────── */}
        <Block id="badge" title="Badge & price" note="Status never relies on colour alone">
          <div className="space-y-5">
            <Row label="Tone">
              <Badge tone="neutral">Neutral</Badge>
              <Badge tone="accent">Bestseller</Badge>
              <Badge tone="success">In stock</Badge>
              <Badge tone="danger">Low stock</Badge>
              <Badge tone="dark">New</Badge>
              <Badge tone="accent" uppercase>
                End of year
              </Badge>
            </Row>

            <Row label="Price">
              <Price value={485000} />
              <Price value={560000} size="lg" />
              <Price value={420000} note="per set" />
              <Price value={375000} compareAt={495000} showDiscount />
              <Price value={165000} compareAt={198000} size="sm" showDiscount />
            </Row>
          </div>
        </Block>

        {/* ── Form controls ──────────────────────────────────────────── */}
        <Block id="forms" title="Form controls" note="Label, description and error are wired automatically">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-5">
              <Input
                label="Full name"
                placeholder="Ada Okonkwo"
                description="So we know who to address the quote to."
              />
              <Input
                label="Phone / WhatsApp"
                placeholder="+234 800 000 0000"
                prefix="+234"
                description="Used only to reply to your enquiry."
              />
              <Input
                label="Email"
                type="email"
                value="not-an-email"
                readOnly
                error="Enter a valid email address."
              />
              <Input label="Disabled field" placeholder="Unavailable" disabled />
            </div>

            <div className="space-y-5">
              <label className="block">
                <span className="mb-1.5 block text-xs leading-tight font-medium tracking-[0.04em] text-text uppercase">
                  Search the catalogue
                </span>
                <SearchInput
                  value={query}
                  onValueChange={setQuery}
                  onDebouncedChange={() => undefined}
                  placeholder="Sofa, bed, dining set…"
                  aria-label="Search the catalogue"
                />
              </label>

              <Textarea
                label="Your message"
                description="Tell us which pieces you are interested in."
                placeholder="I would like a quote for the Marlow sofa set…"
                maxLength={400}
                showCount
                value={query}
                onChange={() => undefined}
              />
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Button variant="outline" onClick={() => setDrawerOpen(true)}>
              Open drawer
            </Button>
            <Button variant="outline" onClick={() => setDialogOpen(true)}>
              Open dialog
            </Button>
            <Button
              variant="outline"
              onClick={() =>
                toast({
                  title: 'Added to your enquiry list',
                  description: 'Marlow three-seater sofa',
                  tone: 'success',
                  action: { label: 'Undo', onClick: () => undefined },
                })
              }
            >
              Fire a toast
            </Button>
            <Button
              variant="ghost"
              onClick={() => toast({ title: 'Something went wrong', description: 'Please try again.', tone: 'error' })}
            >
              Error toast
            </Button>
          </div>
        </Block>

        {/* ── Media ──────────────────────────────────────────────────── */}
        <Block id="media" title="Media" note="9:16 source · cropped, never distorted">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {(
              [
                ['portrait', '4:5 · product card', sofaDetail, 'center'],
                ['tall', '3:4 · category card', diningWide, 'center'],
                ['square', '1:1 · thumbnail', bedClose, 'center'],
                ['landscape', '3:2 · editorial', lampStill, 'center 60%'],
                ['wide', '16:9 · banner', diningWide, 'center 60%'],
                ['video', '9:16 · source ratio', sofaDetail, 'center'],
              ] as const
            ).map(([ratio, label, src, position]) => (
              <figure key={ratio}>
                <Media src={src} alt={`${ratio} framing example`} ratio={ratio} position={position} />
                <figcaption className="mt-2 text-[0.6875rem] leading-snug text-text-subtle">
                  <span className="block font-medium text-text">{ratio}</span>
                  {label}
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div>
              <p className="mb-2 text-xs font-medium text-text">Loading — skeleton</p>
              <div className="space-y-2 rounded-md border border-border p-3">
                <Skeleton shape="rect" className="aspect-[4/5] w-full" />
                <Skeleton shape="text" width="80%" />
                <Skeleton shape="text" width="50%" />
              </div>
            </div>
            <div>
              <p className="mb-2 text-xs font-medium text-text">Failed source — designed fallback</p>
              <Media src="/definitely-missing.webp" alt="Showroom interior" ratio="portrait" className="border border-border" />
            </div>
            <div>
              <p className="mb-2 text-xs font-medium text-text">Priority — eager, no skeleton flash</p>
              <Media src={sofaDetail} alt="Sofa detail" ratio="portrait" priority className="border border-border" />
            </div>
          </div>

          {/* Hero footage: showroom reel, re-encoded to 16:9 with audio stripped. */}
          <div className="mt-8">
            <p className="mb-2 text-xs font-medium text-text">
              Video — muted loop, poster fallback, honours reduced motion
            </p>
            <VideoMedia
              src={heroVideo}
              poster={heroPoster}
              label="Showroom footage: living and dining room collections"
              ratio="wide"
              className="rounded-lg border border-border"
            />
            <p className="mt-2 text-[0.6875rem] text-text-subtle">
              16s · 1280×720 · no audio track · 1.6 MB · sourced from the client&rsquo;s own Instagram reel
            </p>
          </div>
        </Block>

        {/* ── Layout & motion ────────────────────────────────────────── */}
        <Block id="layout" title="Layout & motion" note="Mobile-first · reduced-motion respected">
          <div className="grid gap-6 lg:grid-cols-2">
            <div>
              <p className="mb-3 text-sm font-medium text-text">Container widths</p>
              <div className="space-y-2">
                {[
                  ['wrap', '80rem'],
                  ['wrap-content', '72rem'],
                  ['wrap-narrow', '56rem'],
                  ['wrap-prose', '42rem'],
                ].map(([name, w]) => (
                  <div key={name} className="flex items-center gap-3">
                    <code className="w-36 shrink-0 text-xs text-clay">{name}</code>
                    <div
                      className="h-7 rounded-xs border border-border-strong bg-surface-sunken"
                      style={{ width: `calc(${w} / 80 * 100%)` }}
                    />
                    <span className="text-[0.6875rem] text-text-subtle tabular-nums">{w}</span>
                  </div>
                ))}
              </div>

              <p className="mt-6 mb-3 text-sm font-medium text-text">Product grid — 1 / 2 / 3 / 4</p>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
                {Array.from({ length: 8 }, (_, i) => (
                  <div
                    key={i}
                    className="flex aspect-square items-center justify-center rounded-md border border-border bg-surface-sunken text-[0.6875rem] text-text-subtle"
                  >
                    {i + 1}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-3 text-sm font-medium text-text">Scroll reveal — hero & section headers only</p>
              <div className="space-y-3">
                <Reveal>
                  <div className="rounded-md border border-border bg-surface px-4 py-5">
                    <p className="font-display text-lg text-text">Reveals on scroll</p>
                    <p className="mt-1 text-sm text-text-muted">
                      Uses IntersectionObserver; skipped entirely under reduced motion.
                    </p>
                  </div>
                </Reveal>
                <Reveal delay={120}>
                  <div className="rounded-md border border-border bg-surface px-4 py-5">
                    <p className="font-display text-lg text-text">Staggered by 120ms</p>
                  </div>
                </Reveal>
              </div>

              <p className="mt-6 mb-3 text-sm font-medium text-text">Surface tones</p>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                <div className="rounded-md bg-bg px-3 py-5 text-center text-xs border border-border">default</div>
                <div className="rounded-md bg-surface-muted px-3 py-5 text-center text-xs">muted</div>
                <div className="rounded-md bg-surface-sunken px-3 py-5 text-center text-xs">sunken</div>
                <div className="rounded-md bg-espresso px-3 py-5 text-center text-xs text-text-inverse">dark</div>
              </div>
            </div>
          </div>
        </Block>
      </Container>

      {/* ── Overlay demos ────────────────────────────────────────────── */}
      <Drawer open={drawerOpen} onClose={() => setDrawerOpen(false)} label="Filters">
        <div className="space-y-5 p-5">
          <p className="text-sm text-text-muted">
            Same focus trap, Escape handling and scroll lock as the dialog — only the placement differs.
          </p>
          <fieldset>
            <legend className="mb-2 text-xs font-medium tracking-[0.04em] text-text uppercase">Category</legend>
            <div className="space-y-2">
              {['Sofa sets', 'Bed sets', 'Dining sets', 'Lighting & decor'].map((label, i) => (
                <label key={label} className="flex items-center gap-2.5 text-sm text-text">
                  <input type="checkbox" defaultChecked={i === 0} className="size-4 accent-action" />
                  {label}
                </label>
              ))}
            </div>
          </fieldset>
          <Divider />
          <Button fullWidth onClick={() => setDrawerOpen(false)}>
            Show 24 results
          </Button>
        </div>
      </Drawer>

      <Dialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        label="Request a quote"
        title="Request a quote"
        description="Nothing is sent — this demonstrates the enquiry composer foundation."
      >
        <div className="space-y-4">
          <Input label="Name" placeholder="Ada Okonkwo" />
          <Textarea label="Message" rows={4} defaultValue="I would like a quote for the Marlow sofa set." />
          <div className="flex justify-end gap-2">
            <Button variant="ghost" onClick={() => setDialogOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                setDialogOpen(false);
                toast({ title: 'Quote request ready', description: 'Opens WhatsApp in Phase 4.', tone: 'success' });
              }}
            >
              Continue to WhatsApp
            </Button>
          </div>
        </div>
      </Dialog>
    </>
  );
}

/* Local icon wrappers keep the showcase markup readable. */
function HeartIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="size-[1.15rem]" aria-hidden="true">
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8Z" />
    </svg>
  );
}
function FilterIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="size-[1.15rem]" aria-hidden="true">
      <path d="M3 6h18M7 12h10M11 18h2" />
    </svg>
  );
}
function ShareIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="size-[1.15rem]" aria-hidden="true">
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4" />
    </svg>
  );
}

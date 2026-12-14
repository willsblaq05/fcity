import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router';
import { Copy, Instagram, MessageCircle, Package, Trash2 } from 'lucide-react';
import { enquiry } from '../data/enquiry';
import { site } from '../data/site';
import { anyImage } from '../data/images';
import { categories } from '../data/navigation';
import { formatNaira } from '../lib/naira';
import { whatsappHref } from '../lib/whatsapp';
import { useCommerce } from '../state/CommerceContext';
import { useToast } from '../components/ui/Toast';
import { PageShell } from '../layout/PageShell';
import { Container } from '../components/ui/Container';
import { Section } from '../components/ui/Section';
import { Button } from '../components/ui/Button';
import { ButtonLink } from '../components/ui/ButtonLink';
import { IconButton } from '../components/ui/IconButton';
import { Textarea } from '../components/ui/Textarea';
import { Price } from '../components/ui/Price';
import { Media } from '../components/media/Media';
import { QuantitySelector } from '../components/product/QuantitySelector';
import { Reveal } from '../components/ui/Reveal';

/**
 * Enquiry destination — the page "Continue to enquiry" opens.
 *
 * The list itself is the visitor's; this page only formats it. Since the demo
 * has no backend, the honest maximum is a message the visitor sends
 * themselves: a copyable summary, a WhatsApp deep link that activates the
 * moment `site.ts` holds a verified number, and the Instagram profile as the
 * confirmed fallback. No field here pretends to submit anything.
 *
 * The note field is local component state on purpose — it is part of the
 * composed message, not data worth persisting to `localStorage`.
 */
export function EnquiryPage() {
  const { cartLines, cartSubtotal, setCartQuantity, removeFromCart, clearCart } = useCommerce();
  const { toast } = useToast();
  const [note, setNote] = useState('');
  const previewRef = useRef<HTMLTextAreaElement | null>(null);

  const pieceCount = cartLines.reduce((count, line) => count + line.quantity, 0);
  const empty = cartLines.length === 0;

  const summary = useMemo(() => {
    const items = cartLines.map(
      (line, index) =>
        `${index + 1}. ${line.product.name} × ${line.quantity} — ${formatNaira(
          line.product.price * line.quantity,
        )}`,
    );

    const parts = [
      `Hello ${site.name}, I would like to enquire about the following:`,
      '',
      ...items,
      '',
      `Subtotal (products only): ${formatNaira(cartSubtotal)}`,
    ];

    const trimmedNote = note.trim();
    if (trimmedNote) parts.push('', `Note: ${trimmedNote}`);

    parts.push('', `Listed at ${window.location.origin}${window.location.pathname}`);
    return parts.join('\n');
  }, [cartLines, cartSubtotal, note]);

  const whatsappTarget = empty ? undefined : whatsappHref(summary);

  async function copySummary() {
    try {
      await navigator.clipboard.writeText(summary);
      toast({ ...enquiry.send.copySuccess, tone: 'success' });
    } catch {
      // Clipboard access can be denied or unavailable — fall back to
      // selecting the preview so the message is still one keystroke away.
      previewRef.current?.select();
      toast({ ...enquiry.send.copyError, tone: 'error' });
    }
  }

  return (
    <>
      <PageShell eyebrow={enquiry.eyebrow} title={enquiry.title} intro={enquiry.intro} />

      {empty ? (
        <Section aria-labelledby="enquiry-empty-heading">
          <Container width="prose">
            <div className="rounded-lg border border-border bg-surface px-6 py-12 text-center shadow-card">
              <span className="mx-auto flex size-14 items-center justify-center rounded-pill bg-surface-sunken">
                <Package className="size-6 text-stone" aria-hidden="true" />
              </span>

              <h2
                id="enquiry-empty-heading"
                className="mt-5 font-display text-lg leading-snug font-medium text-text"
              >
                {enquiry.empty.title}
              </h2>

              <p className="mx-auto mt-2 max-w-[38ch] text-sm leading-relaxed text-text-muted">
                {enquiry.empty.body}
              </p>

              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <ButtonLink to={enquiry.empty.cta.to} variant="secondary">
                  {enquiry.empty.cta.label}
                </ButtonLink>
                <ButtonLink to={enquiry.empty.secondaryCta.to} variant="outline">
                  {enquiry.empty.secondaryCta.label}
                </ButtonLink>
              </div>

              <p className="mx-auto mt-5 max-w-[38ch] text-xs leading-relaxed text-text-subtle">
                {enquiry.empty.note}
              </p>
            </div>
          </Container>
        </Section>
      ) : (
        <>
          {/* The list — editable here, exactly as in the drawer. */}
          <Section aria-labelledby="enquiry-list-heading">
            <Container>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2 border-b border-border pb-4">
                <h2 id="enquiry-list-heading" className="text-overline uppercase text-text-subtle">
                  {enquiry.list.heading}
                </h2>

                <p className="text-sm text-text-muted" aria-live="polite">
                  <span className="font-medium text-text">{cartLines.length}</span>{' '}
                  {cartLines.length === 1 ? 'piece' : 'pieces'} ·{' '}
                  <span className="font-medium text-text">{pieceCount}</span>{' '}
                  {pieceCount === 1 ? 'item' : 'items'}
                </p>
              </div>

              <ul className="divide-y divide-border">
                {cartLines.map((line) => {
                  const { product, quantity } = line;
                  const category = categories.find((entry) => entry.slug === product.category);
                  const image = product.images[0] ? anyImage(product.images[0]) : undefined;

                  return (
                    <li key={product.id} className="flex gap-4 py-5">
                      <Link
                        to={`/product/${product.slug}`}
                        aria-label={`View ${product.name}`}
                        className="w-24 shrink-0 self-start rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus sm:w-28"
                      >
                        <Media src={image ?? ''} alt="" ratio="square" sizes="112px" />
                      </Link>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <Link
                              to={`/product/${product.slug}`}
                              className="line-clamp-2-safe text-sm font-medium text-text hover:text-clay"
                            >
                              {product.name}
                            </Link>

                            <p className="mt-1 text-xs text-text-subtle">
                              {category ? category.label : 'Sample catalogue'} ·{' '}
                              <Price value={product.price} size="sm" />
                            </p>
                          </div>

                          <IconButton
                            label={`Remove ${product.name} from enquiry list`}
                            size="sm"
                            onClick={() => removeFromCart(product.id)}
                          >
                            <Trash2 className="size-4" aria-hidden="true" />
                          </IconButton>
                        </div>

                        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                          <QuantitySelector
                            value={quantity}
                            onChange={(next) => setCartQuantity(product.id, next)}
                            label={`Quantity for ${product.name}`}
                          />

                          <Price value={product.price * quantity} size="md" />
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-6 flex flex-wrap items-end justify-between gap-4 border-t border-border pt-6">
                <div>
                  <p className="text-sm font-medium text-text">Subtotal</p>
                  <p className="mt-1 max-w-[46ch] text-xs leading-relaxed text-text-subtle">
                    {enquiry.list.subtotalNote}
                  </p>
                </div>

                <Price value={cartSubtotal} size="lg" />
              </div>

              <div className="mt-5">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    if (window.confirm(enquiry.list.clearConfirm)) clearCart();
                  }}
                >
                  {enquiry.list.clearLabel}
                </Button>
              </div>
            </Container>
          </Section>

          {/* Compose + send. */}
          <Section tone="muted" aria-labelledby="enquiry-send-heading">
            <Container>
              <div className="grid gap-10 md:grid-cols-12 md:gap-12">
                <div className="md:col-span-5">
                  <Reveal>
                    <p className="text-overline uppercase text-text-subtle">
                      {enquiry.send.eyebrow}
                    </p>

                    <h2
                      id="enquiry-send-heading"
                      className="mt-3 font-display text-h2 leading-[var(--text-h2--line-height)] font-normal tracking-[var(--text-h2--letter-spacing)]"
                    >
                      {enquiry.send.title}
                    </h2>

                    <p className="mt-4 max-w-[46ch] text-lead text-text-muted">
                      {enquiry.send.supporting}
                    </p>

                    <div className="mt-7">
                      <Textarea
                        label={enquiry.note.label}
                        description={enquiry.note.description}
                        placeholder={enquiry.note.placeholder}
                        rows={4}
                        maxLength={enquiry.note.maxLength}
                        showCount
                        value={note}
                        onChange={(event) => setNote(event.target.value)}
                      />
                    </div>
                  </Reveal>
                </div>

                <div className="md:col-span-7">
                  <Textarea
                    ref={previewRef}
                    label={enquiry.send.previewLabel}
                    value={summary}
                    readOnly
                    rows={9}
                    className="font-mono text-xs leading-relaxed"
                  />

                  <div className="mt-5 flex flex-wrap gap-3">
                    <Button
                      size="lg"
                      iconStart={<Copy className="size-4" aria-hidden="true" />}
                      onClick={copySummary}
                    >
                      {enquiry.send.copyLabel}
                    </Button>

                    {whatsappTarget ? (
                      <ButtonLink
                        to={whatsappTarget}
                        target="_blank"
                        rel="noreferrer noopener"
                        size="lg"
                        iconStart={<MessageCircle className="size-4" aria-hidden="true" />}
                      >
                        {enquiry.send.whatsappLabel}
                      </ButtonLink>
                    ) : (
                      <Button
                        size="lg"
                        variant="outline"
                        disabled
                        iconStart={<MessageCircle className="size-4" aria-hidden="true" />}
                      >
                        {enquiry.send.whatsappLabel}
                      </Button>
                    )}

                    <ButtonLink
                      to={site.instagram.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      variant="outline"
                      size="lg"
                      iconStart={<Instagram className="size-4" aria-hidden="true" />}
                    >
                      {enquiry.send.instagramLabel}
                    </ButtonLink>
                  </div>

                  {!whatsappTarget && (
                    <p className="mt-4 max-w-[54ch] text-xs leading-relaxed text-text-subtle">
                      {enquiry.send.whatsappNote}
                    </p>
                  )}

                  <div className="mt-6">
                    <ButtonLink to="/shop" variant="ghost">
                      {enquiry.send.browseLabel}
                    </ButtonLink>
                  </div>
                </div>
              </div>
            </Container>
          </Section>
        </>
      )}
    </>
  );
}

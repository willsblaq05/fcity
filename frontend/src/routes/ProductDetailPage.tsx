import { useState } from 'react';
import { Link, useParams } from 'react-router';
import { Heart, ImageOff, MessageCircle } from 'lucide-react';
import { ProductCard } from '../components/product/ProductCard';
import { QuantitySelector } from '../components/product/QuantitySelector';
import { Media } from '../components/media/Media';
import { Button } from '../components/ui/Button';
import { ButtonLink } from '../components/ui/ButtonLink';
import { Container } from '../components/ui/Container';
import { Price } from '../components/ui/Price';
import { Section } from '../components/ui/Section';
import { categories } from '../data/navigation';
import { anyImage } from '../data/images';
import { getProductBySlug, products } from '../data/products';
import { site } from '../data/site';
import { useCommerce } from '../state/CommerceContext';
import { useToast } from '../components/ui/Toast';
import type { Product } from '../types';

interface ProductImage {
  key: string;
  src: string;
}

function ProductGallery({ product, images }: { product: Product; images: ProductImage[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeImage = images[activeIndex];

  return (
    <div>
      {activeImage ? (
        <Media
          key={activeImage.key}
          src={activeImage.src}
          alt={`${product.name} — view ${activeIndex + 1}`}
          ratio="portrait"
          priority
          sizes="(min-width: 1024px) 58vw, 100vw"
          className="bg-surface-sunken"
        />
      ) : (
        <div
          role="img"
          aria-label={`Product photography unavailable for ${product.name}`}
          className="flex aspect-[4/5] flex-col items-center justify-center gap-3 bg-surface-sunken text-center text-text-subtle"
        >
          <ImageOff className="size-6" aria-hidden="true" />
          <span className="text-sm">Product photography unavailable</span>
        </div>
      )}

      {images.length > 1 && (
        <div
          className="mt-3 flex gap-3 overflow-x-auto pb-2"
          role="group"
          aria-label="Product image views"
        >
          {images.map((image, index) => {
            const selected = index === activeIndex;

            return (
              <button
                key={image.key}
                type="button"
                aria-label={`Show view ${index + 1} of ${product.name}`}
                aria-pressed={selected}
                onClick={() => setActiveIndex(index)}
                className={
                  selected
                    ? 'w-20 shrink-0 rounded-sm border-2 border-action p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus sm:w-24'
                    : 'w-20 shrink-0 rounded-sm border border-border p-0.5 opacity-75 transition-opacity hover:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus sm:w-24'
                }
              >
                <Media
                  src={image.src}
                  alt=""
                  aria-hidden="true"
                  ratio="square"
                  sizes="96px"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

function ProductActions({
  product,
  quantity,
  onQuantityChange,
  onAddToEnquiryList,
  isWishlisted = false,
  onWishlistToggle,
}: {
  product: Product;
  quantity: number;
  onQuantityChange: (quantity: number) => void;
  onAddToEnquiryList?: (product: Product, quantity: number) => void;
  isWishlisted?: boolean;
  onWishlistToggle?: () => void;
}) {
  const availableInSample = product.inStock;
  const whatsappConfigured =
    !site.whatsapp.placeholder && /^\d{8,15}$/.test(site.whatsapp.number);

  const whatsappHref = whatsappConfigured
    ? `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(
        `Hello, I'm interested in ${product.name}. ${window.location.origin}${window.location.pathname}#/product/${encodeURIComponent(product.slug)}`,
      )}`
    : undefined;

  return (
    <div className="mt-7 border-t border-border pt-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-text-subtle">Quantity</p>
          <div className="mt-2">
            <QuantitySelector
              value={quantity}
              onChange={onQuantityChange}
              disabled={!availableInSample}
            />
          </div>
        </div>

        <Button
          type="button"
          size="lg"
          disabled={!availableInSample || !onAddToEnquiryList}
          onClick={() => onAddToEnquiryList?.(product, quantity)}
          className="min-w-52 flex-1 sm:flex-none"
          aria-describedby={!onAddToEnquiryList ? 'enquiry-list-note' : undefined}
        >
          Add to enquiry list
        </Button>
      </div>

      {!onAddToEnquiryList && (
        <p id="enquiry-list-note" className="mt-3 text-xs leading-relaxed text-text-subtle">
          Enquiry-list actions are not connected in this demo yet.
        </p>
      )}

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <Button
          type="button"
          variant="outline"
          disabled={!onWishlistToggle}
          onClick={onWishlistToggle}
          aria-pressed={onWishlistToggle ? isWishlisted : undefined}
          aria-describedby={!onWishlistToggle ? 'wishlist-note' : undefined}
          iconStart={
            <Heart
              className="size-4"
              fill={isWishlisted ? 'currentColor' : 'none'}
              aria-hidden="true"
            />
          }
        >
          {isWishlisted ? 'Saved for later' : 'Save for later'}
        </Button>

        {whatsappHref ? (
          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={`Enquire about ${product.name} on WhatsApp — opens in a new tab`}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-border-strong px-4 text-sm font-medium text-text transition-colors hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            Ask about this piece
          </a>
        ) : (
          <Button
            type="button"
            variant="outline"
            disabled
            iconStart={<MessageCircle className="size-4" aria-hidden="true" />}
            aria-describedby="whatsapp-note"
          >
            Ask about this piece
          </Button>
        )}
      </div>

      {!onWishlistToggle && (
        <p id="wishlist-note" className="mt-2 text-xs leading-relaxed text-text-subtle">
          Saved-piece functionality is not connected in this demo yet.
        </p>
      )}
      {!whatsappConfigured && (
        <p id="whatsapp-note" className="mt-2 text-xs leading-relaxed text-text-subtle">
          WhatsApp enquiries are unavailable until a verified number is configured.
        </p>
      )}
    </div>
  );
}

function ProductNotFound() {
  return (
    <Section>
      <Container className="py-8 text-center md:py-16">
        <p className="text-overline uppercase text-text-subtle">Product not found</p>
        <h1 className="mt-3 font-display text-h2 font-normal text-text">
          This piece is not in the catalogue.
        </h1>
        <p className="mx-auto mt-4 max-w-[48ch] text-lead text-text-muted">
          The product link may have changed. Browse the collection to find another piece.
        </p>
        <ButtonLink to="/shop" className="mt-7">
          Browse the collection
        </ButtonLink>
      </Container>
    </Section>
  );
}

function ProductDetail({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const { addToCart, isWishlisted, toggleWishlist } = useCommerce();
  const { toast } = useToast();
  const category = categories.find((item) => item.slug === product.category);
  const images = product.images.flatMap((key) => {
    const src = anyImage(key);
    return src ? [{ key, src }] : [];
  });
  const relatedProducts = products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 4);

  return (
    <>
      <section className="py-7 md:py-10">
        <Container>
          <nav aria-label="Breadcrumb" className="mb-6 text-xs text-text-subtle">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link to="/" className="rounded-sm hover:text-text">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link to="/shop" className="rounded-sm hover:text-text">
                  Shop
                </Link>
              </li>
              {category && (
                <>
                  <li aria-hidden="true">/</li>
                  <li>
                    <Link to={category.to} className="rounded-sm hover:text-text">
                      {category.label}
                    </Link>
                  </li>
                </>
              )}
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="max-w-[18ch] truncate text-text">
                {product.name}
              </li>
            </ol>
          </nav>

          <div className="grid gap-8 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <ProductGallery product={product} images={images} />
            </div>

            <div className="lg:col-span-5 lg:py-5">
              {category && (
                <Link
                  to={category.to}
                  className="text-overline uppercase text-text-subtle underline-offset-4 hover:text-clay hover:underline"
                >
                  {category.label}
                </Link>
              )}

              <h1 className="mt-3 font-display text-h1 leading-[var(--text-h1--line-height)] font-normal tracking-[var(--text-h1--letter-spacing)]">
                {product.name}
              </h1>

              <div className="mt-4">
                <Price
                  value={product.price}
                  compareAt={product.compareAtPrice}
                  note={product.priceNote}
                  size="lg"
                />
              </div>

              <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-text-muted">
                {product.description}
              </p>

              <div className="mt-5 border-l-2 border-action pl-3">
                <p className="text-sm font-medium text-text">
                  {product.inStock
                    ? 'Listed as available in sample data'
                    : 'Not marked available in sample data'}
                </p>
                <p className="mt-1 text-xs text-text-subtle">
                  Sample listing only — live stock and pricing are not connected.
                </p>
              </div>

              <ProductActions
                product={product}
                quantity={quantity}
                onQuantityChange={setQuantity}
                onAddToEnquiryList={(item, itemQuantity) => {
                  addToCart(item, itemQuantity);
                  toast({
                    title: 'Added to your enquiry list',
                    description: `${itemQuantity} × ${item.name}`,
                    tone: 'success',
                  });
                }}
                isWishlisted={isWishlisted(product.id)}
                onWishlistToggle={() => {
                  const wasWishlisted = isWishlisted(product.id);
                  toggleWishlist(product);
                  toast({
                    title: wasWishlisted ? 'Removed from saved pieces' : 'Saved for later',
                    description: product.name,
                    tone: 'success',
                  });
                }}
              />
            </div>
          </div>
        </Container>
      </section>

      <Section tone="muted">
        <Container>
          <div className="grid gap-10 md:grid-cols-12 md:gap-14">
            <div className="md:col-span-5">
              <p className="text-overline uppercase text-text-subtle">Product details</p>
              <h2 className="mt-3 font-display text-h2 leading-[var(--text-h2--line-height)] font-normal tracking-[var(--text-h2--letter-spacing)]">
                Details at a glance.
              </h2>
            </div>

            <div className="md:col-span-7">
              <p className="max-w-[64ch] leading-relaxed text-text-muted">{product.description}</p>
              {product.materials.length > 0 && (
                <div className="mt-8 border-t border-border pt-5">
                  <h3 className="text-sm font-medium text-text">Materials</h3>
                  <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                    {product.materials.map((material) => (
                      <li key={material} className="text-sm text-text-muted">
                        {material}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <p className="mt-8 border-t border-border pt-4 text-xs leading-relaxed text-text-subtle">
                Product names, descriptions, materials, prices and availability shown here are
                illustrative demo content, not verified Furniture City catalogue information.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {relatedProducts.length > 0 && (
        <Section>
          <Container>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-overline uppercase text-text-subtle">Keep exploring</p>
                <h2 className="mt-3 font-display text-h2 leading-[var(--text-h2--line-height)] font-normal tracking-[var(--text-h2--letter-spacing)]">
                  More from {category?.label ?? 'this collection'}
                </h2>
              </div>
              {category && (
                <ButtonLink to={category.to} variant="outline" size="sm">
                  View category
                </ButtonLink>
              )}
            </div>

            <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-9 sm:gap-x-6 lg:grid-cols-4">
              {relatedProducts.map((relatedProduct) => (
                <li key={relatedProduct.id}>
                  <ProductCard product={relatedProduct} showDescription={false} />
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      )}
    </>
  );
}

export function ProductDetailPage() {
  const { slug } = useParams();
  const product = slug ? getProductBySlug(slug) : undefined;

  if (!product) return <ProductNotFound />;

  return <ProductDetail key={product.id} product={product} />;
}

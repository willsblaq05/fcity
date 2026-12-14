import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import { categories } from '../data/navigation';
import { products } from '../data/products';
import type { CategorySlug, Product } from '../types';
import { Container } from '../components/ui/Container';
import { ProductCard } from '../components/product/ProductCard';
import { SearchInput } from '../components/ui/SearchInput';
import { useMediaQuery } from '../hooks/useMediaQuery';

type SortOrder = 'featured' | 'price-asc' | 'price-desc' | 'name';

function isCategorySlug(value: string | null): value is CategorySlug {
  return value !== null && categories.some((category) => category.slug === value);
}

function parseSortOrder(value: string): SortOrder {
  switch (value) {
    case 'price-asc':
    case 'price-desc':
    case 'name':
    case 'featured':
      return value;
    default:
      return 'featured';
  }
}

function sortProducts(items: Product[], order: SortOrder): Product[] {
  const sorted = [...items];

  switch (order) {
    case 'price-asc':
      return sorted.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return sorted.sort((a, b) => b.price - a.price);
    case 'name':
      return sorted.sort((a, b) => a.name.localeCompare(b.name));
    case 'featured':
      return sorted.sort(
        (a, b) => Number(b.featured ?? false) - Number(a.featured ?? false),
      );
  }
}

export function ShopPage() {
  const [searchParams] = useSearchParams();
  const isLargeDesktop = useMediaQuery('(min-width: 1280px)');
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const categoryParam = searchParams.get('category');
  const selectedCategory = isCategorySlug(categoryParam) ? categoryParam : null;
  const [query, setQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<SortOrder>('featured');
  const priorityProductCount = isLargeDesktop ? 4 : isDesktop ? 3 : 2;

  const visibleProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    const matchingProducts = products.filter((product) => {
      if (selectedCategory && product.category !== selectedCategory) return false;
      if (!normalizedQuery) return true;

      const categoryName = categories.find(({ slug }) => slug === product.category)?.label ?? '';
      const searchableText = [
        product.name,
        product.shortDescription,
        categoryName,
        ...product.tags,
      ]
        .join(' ')
        .toLocaleLowerCase();

      return searchableText.includes(normalizedQuery);
    });

    return sortProducts(matchingProducts, sortOrder);
  }, [query, selectedCategory, sortOrder]);

  const selectedCategoryName = categories.find(
    ({ slug }) => slug === selectedCategory,
  )?.label;

  return (
    <>
      <section className="border-b border-border bg-surface-muted py-10 md:py-14">
        <Container>
          <nav aria-label="Breadcrumb" className="mb-6 text-xs text-text-subtle">
            <ol className="flex items-center gap-2">
              <li>
                <Link to="/" className="rounded-sm hover:text-text focus-visible:outline-focus">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-text">
                Shop
              </li>
            </ol>
          </nav>

          <p className="text-overline uppercase text-text-subtle">The collection</p>
          <h1 className="mt-3 max-w-[18ch] font-display text-h1 leading-[var(--text-h1--line-height)] font-normal tracking-[var(--text-h1--letter-spacing)]">
            {selectedCategoryName ?? 'Furniture for considered living.'}
          </h1>
          <p className="mt-4 max-w-[var(--wrap-prose)] text-lead text-text-muted">
            Explore sample pieces for every room, selected to bring warmth and balance to a
            contemporary home.
          </p>
          <p className="mt-3 text-xs leading-relaxed text-text-subtle">
            Concept catalogue — product details and prices are illustrative, not live inventory.
          </p>
        </Container>
      </section>

      <section className="py-8 md:py-12" aria-label="Catalogue">
        <Container>
          <nav aria-label="Shop by category" className="border-b border-border pb-6">
            <ul className="flex gap-x-6 gap-y-3 overflow-x-auto whitespace-nowrap pb-1">
              <li>
                <Link
                  to="/shop"
                  aria-current={selectedCategory ? undefined : 'page'}
                  className={
                    selectedCategory
                      ? 'inline-block border-b border-transparent pb-2 text-sm text-text-muted transition-colors hover:text-text'
                      : 'inline-block border-b border-text pb-2 text-sm font-medium text-text'
                  }
                >
                  All furniture
                </Link>
              </li>
              {categories.map((category) => {
                const isSelected = selectedCategory === category.slug;

                return (
                  <li key={category.slug}>
                    <Link
                      to={category.to}
                      aria-current={isSelected ? 'page' : undefined}
                      className={
                        isSelected
                          ? 'inline-block border-b border-text pb-2 text-sm font-medium text-text'
                          : 'inline-block border-b border-transparent pb-2 text-sm text-text-muted transition-colors hover:text-text'
                      }
                    >
                      {category.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex flex-col gap-4 border-b border-border py-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-text-muted" aria-live="polite">
              <span className="font-medium text-text">{visibleProducts.length}</span>{' '}
              {visibleProducts.length === 1 ? 'piece' : 'pieces'}
              {selectedCategoryName ? ` in ${selectedCategoryName}` : ''}
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="w-full sm:w-64">
                <SearchInput
                  value={query}
                  onValueChange={setQuery}
                  placeholder="Search the collection"
                  aria-label="Search products"
                  size="md"
                />
              </div>

              <label className="flex min-h-11 items-center gap-2 text-sm text-text-muted">
                <span className="shrink-0">Sort by</span>
                <select
                  value={sortOrder}
                  onChange={(event) => setSortOrder(parseSortOrder(event.target.value))}
                  className="h-11 min-w-40 rounded-md border border-border-strong bg-surface px-3 text-sm text-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                >
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price: low to high</option>
                  <option value="price-desc">Price: high to low</option>
                  <option value="name">Name: A to Z</option>
                </select>
              </label>
            </div>
          </div>

          <h2 className="sr-only">Products in the collection</h2>
          {visibleProducts.length > 0 ? (
            <ul className="grid grid-cols-2 gap-x-4 gap-y-9 pt-8 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-3 xl:grid-cols-4">
              {visibleProducts.map((product, index) => (
                <li key={product.id}>
                  <ProductCard
                    product={product}
                    priority={index < priorityProductCount}
                    showDescription={false}
                  />
                </li>
              ))}
            </ul>
          ) : (
            <div className="py-20 text-center">
              <p className="font-display text-h3 text-text">No pieces found</p>
              <p className="mt-3 text-sm text-text-muted">
                Try another search or browse the full collection.
              </p>
              <div className="mt-6 flex justify-center gap-3">
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="rounded-sm px-3 py-2 text-sm text-text underline underline-offset-4 hover:text-clay"
                  >
                    Clear search
                  </button>
                )}
                {selectedCategory && (
                  <Link
                    to="/shop"
                    className="rounded-sm px-3 py-2 text-sm text-text underline underline-offset-4 hover:text-clay"
                  >
                    View all furniture
                  </Link>
                )}
              </div>
            </div>
          )}
        </Container>
      </section>
    </>
  );
}

import { useEffect, useMemo, useRef, useState } from 'react';
import { Bath, CookingPot, ShoppingBag, SprayCan, Search, X } from 'lucide-react';
import {
  commerceAssumptions,
  formatRupees,
  grocifyCategories,
  products,
  sortOptions,
  type GrocifyCategorySlug,
  type GrocifyProduct,
  type SortOption,
} from '../../content/grocify';
import { cx } from '../ui';
import { EvidenceChip, PassportPanel, PassportStrip } from './Passport';

const categoryVisual: Record<GrocifyCategorySlug, { icon: typeof Bath; tile: string; iconClass: string }> = {
  kitchen: { icon: CookingPot, tile: 'bg-citrus/45', iconClass: 'text-forest' },
  'personal-care': { icon: Bath, tile: 'bg-pop/45', iconClass: 'text-forest' },
  'home-clean': { icon: SprayCan, tile: 'bg-butter/50', iconClass: 'text-forest' },
  reusables: { icon: ShoppingBag, tile: 'bg-forest', iconClass: 'text-citrus' },
};

const categoryTitle = Object.fromEntries(grocifyCategories.map((c) => [c.slug, c.title])) as Record<GrocifyCategorySlug, string>;

type Filter = GrocifyCategorySlug | 'all';

function isCategory(value: string | null): value is GrocifyCategorySlug {
  return grocifyCategories.some((c) => c.slug === value);
}

/** Stand-in for product photography until authorised SKU images exist. */
function ProductVisual({ product, large }: { product: GrocifyProduct; large?: boolean }) {
  const v = categoryVisual[product.category];
  const Icon = v.icon;
  return (
    <div className={cx('relative flex items-center justify-center overflow-hidden', v.tile, large ? 'aspect-[4/3] rounded-2xl' : 'aspect-[16/9] sm:aspect-[5/4]')}>
      <Icon aria-hidden className={cx(v.iconClass, large ? 'h-20 w-20' : 'h-14 w-14')} strokeWidth={1.25} />
      <span
        className={cx(
          'absolute bottom-3 left-3 rounded-full px-2.5 py-1 text-[0.7rem] font-medium',
          product.category === 'reusables' ? 'bg-white/15 text-white' : 'bg-white/80 text-[#4A5A50]',
        )}
      >
        Product photo pending
      </span>
    </div>
  );
}

function ProductCard({ product, onOpen }: { product: GrocifyProduct; onOpen: (p: GrocifyProduct) => void }) {
  return (
    <li className="flex flex-col overflow-hidden rounded-2xl border border-line bg-white transition-shadow hover:shadow-[0_18px_40px_-28px_rgba(23,61,45,0.5)]">
      <ProductVisual product={product} />
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold text-leaf-dark">{categoryTitle[product.category]}</p>
        <h3 className="mt-1 font-display text-lg font-semibold leading-snug tracking-tight text-ink">{product.title}</h3>
        <p className="mt-3">
          <span className="inline-flex rounded-full bg-paper px-2.5 py-1 text-xs font-medium text-[#4A5A50] ring-1 ring-inset ring-line">
            Brand claim: {product.claim}
          </span>
        </p>
        <div className="mt-4">
          <PassportStrip profile={product.sustainability} />
        </div>
        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          <p>
            <span className="block font-display text-xl font-semibold text-forest">{formatRupees(product.price)}</span>
            <span className="text-xs text-[#4A5A50]">Indicative price</span>
          </p>
          <button
            type="button"
            onClick={() => onOpen(product)}
            className="inline-flex min-h-11 items-center rounded-lg border border-forest/25 px-4 text-sm font-semibold text-forest transition-colors hover:border-forest hover:bg-forest hover:text-white"
          >
            View Eco-Passport<span className="sr-only">: {product.title}</span>
          </button>
        </div>
      </div>
    </li>
  );
}

function ProductDialog({ product, onClose }: { product: GrocifyProduct | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (product && !dialog.open) dialog.showModal();
    if (!product && dialog.open) dialog.close();
  }, [product]);

  return (
    <dialog
      ref={ref}
      aria-labelledby="product-dialog-title"
      onClose={onClose}
      onClick={(e) => {
        // A click on the backdrop lands on the dialog element itself.
        if (e.target === e.currentTarget) onClose();
      }}
      className="w-[min(100%-2rem,56rem)] max-h-[calc(100dvh-2rem)] rounded-3xl bg-paper p-0 text-ink shadow-2xl backdrop:bg-ink/55 backdrop:backdrop-blur-sm"
    >
      {product && (
        <div className="p-5 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-leaf-dark">{categoryTitle[product.category]}</p>
              <h2 id="product-dialog-title" className="mt-1 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                {product.title}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-ink ring-1 ring-line hover:ring-forest"
            >
              <X aria-hidden className="h-5 w-5" />
              <span className="sr-only">Close</span>
            </button>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <div>
              <ProductVisual product={product} large />
              <div className="mt-5 rounded-2xl bg-white p-5">
                <p className="font-display text-2xl font-semibold text-forest">{formatRupees(product.price)}</p>
                <p className="mt-1 text-xs leading-relaxed text-[#4A5A50]">
                  Indicative V1 catalogue price. Seller confirmation, stock and final checkout total are not connected.
                </p>
                <p className="mt-4 text-sm leading-relaxed text-muted">{product.detail}</p>
                <p className="mt-4 flex flex-wrap items-center gap-2 text-sm">
                  <span className="inline-flex rounded-full bg-paper px-2.5 py-1 text-xs font-medium text-[#4A5A50] ring-1 ring-inset ring-line">
                    Brand claim: {product.claim}
                  </span>
                  <EvidenceChip status="not-assessed" />
                </p>
                <p className="mt-4 rounded-lg bg-ivory px-4 py-3 text-xs leading-relaxed text-ink">
                  Purchases are not open yet. This listing is a prototype record awaiting seller and SKU verification.
                </p>
              </div>
            </div>
            <PassportPanel profile={product.sustainability} productTitle={product.title} />
          </div>
        </div>
      )}
    </dialog>
  );
}

export default function Catalogue() {
  const [category, setCategory] = useState<Filter>('all');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<SortOption>('curated');
  const [open, setOpen] = useState<GrocifyProduct | null>(null);

  // Restore a shared ?category= link after hydration (the pre-rendered page shows everything).
  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get('category');
    if (isCategory(fromUrl)) setCategory(fromUrl);
  }, []);

  const choose = (next: Filter) => {
    setCategory(next);
    const url = new URL(window.location.href);
    if (next === 'all') url.searchParams.delete('category');
    else url.searchParams.set('category', next);
    window.history.replaceState(null, '', url);
  };

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: products.length };
    for (const p of products) c[p.category] = (c[p.category] ?? 0) + 1;
    return c;
  }, []);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = products.filter(
      (p) =>
        p.price <= commerceAssumptions.priceCeiling &&
        (category === 'all' || p.category === category) &&
        (!q || p.title.toLowerCase().includes(q) || p.claim.toLowerCase().includes(q) || categoryTitle[p.category].toLowerCase().includes(q)),
    );
    const sorted = [...list];
    if (sort === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    if (sort === 'name-asc') sorted.sort((a, b) => a.title.localeCompare(b.title));
    return sorted;
  }, [category, query, sort]);

  const filters: { value: Filter; label: string }[] = [
    { value: 'all', label: 'All products' },
    ...grocifyCategories.map((c) => ({ value: c.slug as Filter, label: c.title })),
  ];
  const activeCategory = grocifyCategories.find((c) => c.slug === category);

  return (
    <div>
      <div className="flex flex-col gap-4">
        <div role="group" aria-label="Filter by category" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
          {filters.map((f) => {
            const active = f.value === category;
            return (
              <button
                key={f.value}
                type="button"
                aria-pressed={active}
                onClick={() => choose(f.value)}
                className={cx(
                  'inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full px-4 text-sm font-semibold transition-colors',
                  active ? 'bg-forest text-white' : 'bg-white text-forest ring-1 ring-inset ring-forest/20 hover:ring-forest',
                )}
              >
                {f.label}
                <span className={cx('rounded-full px-1.5 text-xs', active ? 'bg-citrus text-forest' : 'bg-forest-soft')}>
                  {counts[f.value]}
                </span>
              </button>
            );
          })}
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <label className="relative block">
            <span className="sr-only">Search products</span>
            <Search aria-hidden className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search neem, brass, oil…"
              className="h-11 w-full rounded-lg border border-line bg-white pl-10 pr-3 text-sm text-ink placeholder:text-muted focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/20 sm:w-72"
            />
          </label>
          <label className="flex items-center gap-2 text-sm text-muted">
            <span className="shrink-0">Sort</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOption)}
              className="h-11 w-full rounded-lg border border-line bg-white px-3 text-sm sm:w-52 text-ink focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/20"
            >
              {sortOptions.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-4">
        <p className="max-w-prose text-muted">{activeCategory ? activeCategory.description : 'Everyday Indian products across four categories.'}</p>
        <p aria-live="polite" className="text-sm font-semibold text-ink">
          {visible.length} {visible.length === 1 ? 'product' : 'products'}
        </p>
      </div>

      {visible.length > 0 ? (
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visible.map((p) => (
            <ProductCard key={p.id} product={p} onOpen={setOpen} />
          ))}
        </ul>
      ) : (
        <div className="mt-8 rounded-2xl border border-dashed border-line bg-white p-10 text-center">
          <p className="font-display text-lg font-semibold text-ink">No products match “{query}”</p>
          <p className="mt-2 text-muted">Try another word, or clear the search.</p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              choose('all');
            }}
            className="mt-5 inline-flex min-h-11 items-center rounded-lg bg-forest px-4 text-sm font-semibold text-white hover:bg-ink"
          >
            Show all products
          </button>
        </div>
      )}

      <ProductDialog product={open} onClose={() => setOpen(null)} />
    </div>
  );
}

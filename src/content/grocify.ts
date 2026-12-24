/**
 * Grocify V1 storefront preview (spec: GROCIFY-ECO-BUSINIX-V1-PATCH, 7 December 2026).
 *
 * The catalogue is the V1 prototype seed: 16 example listings. Names, prices and claims are
 * supplier-style data that has not been verified, so every claim is shown as a brand claim and
 * every Eco-Passport defaults to "Not yet assessed" / "Not yet quantified".
 * Product photography is intentionally omitted until authorised SKU images exist.
 */

export const grocifyMeta = {
  title: 'Grocify V1 Catalogue Preview | Eco-Businix | Healthrytix ECO World',
  description:
    'Preview Grocify, the curated Indian storefront being built within Eco-Businix: 16 prototype listings across four everyday categories, each with a product Eco-Passport showing its evidence status.',
};

/* ---------------------------------------------------------------- Eco-Passport model */

export type EvidenceStatus = 'independently-verified' | 'documented' | 'brand-declared' | 'not-assessed';
export type CarbonStatus = 'measured' | 'estimated' | 'not-available';

export type PassportDimension = { key: string; label: string; status: EvidenceStatus; note?: string };

export type SustainabilityProfile = {
  evidenceStatus: EvidenceStatus;
  carbonStatus: CarbonStatus;
  /** kg CO2e per functional unit. Never populate without a defensible product assessment. */
  carbonKgCo2e?: number;
  functionalUnit?: string;
  lifecycleBoundary?: string;
  method?: string;
  sourceName?: string;
  sourceUrl?: string;
  geography?: string;
  assessmentYear?: number;
  assessedOn?: string;
  dataQualityNote?: string;
  comparatorName?: string;
  comparatorKgCo2e?: number;
  comparatorLifecycleBoundary?: string;
  dimensions?: PassportDimension[];
};

export const defaultDimensions: PassportDimension[] = [
  { key: 'materials', label: 'Materials and composition', status: 'not-assessed' },
  { key: 'sourcing', label: 'Sourcing and traceability', status: 'not-assessed' },
  { key: 'manufacturing', label: 'Manufacturing and energy', status: 'not-assessed' },
  { key: 'packaging', label: 'Packaging and distribution', status: 'not-assessed' },
  { key: 'use', label: 'Use phase and durability', status: 'not-assessed' },
  { key: 'water', label: 'Water and consumables', status: 'not-assessed' },
  { key: 'end-of-life', label: 'Repair, reuse and end of life', status: 'not-assessed' },
  { key: 'safety', label: 'Product safety and effectiveness', status: 'not-assessed' },
  { key: 'certifications', label: 'Certifications and claims', status: 'not-assessed' },
];

export const evidenceLabel: Record<EvidenceStatus, string> = {
  'independently-verified': 'Independently verified',
  documented: 'Documents reviewed',
  'brand-declared': 'Brand declared',
  'not-assessed': 'Not yet assessed',
};

export const evidenceLevel: Record<EvidenceStatus, 'A' | 'B' | 'C' | 'D'> = {
  'independently-verified': 'A',
  documented: 'B',
  'brand-declared': 'C',
  'not-assessed': 'D',
};

const finiteNonNegative = (n: number | undefined): n is number => n !== undefined && Number.isFinite(n) && n >= 0;

/**
 * A carbon number is shown only when it is non-negative and comes with a functional unit,
 * lifecycle boundary, method and source; estimates also need a data-quality note.
 */
export function carbonValue(p?: SustainabilityProfile): string | null {
  if (
    !p ||
    p.carbonStatus === 'not-available' ||
    !finiteNonNegative(p.carbonKgCo2e) ||
    !p.functionalUnit ||
    !p.lifecycleBoundary ||
    !p.method ||
    !p.sourceName ||
    (p.carbonStatus === 'estimated' && !p.dataQualityNote)
  ) {
    return null;
  }
  return `${p.carbonKgCo2e.toFixed(3)} kg CO₂e`;
}

/** A comparator value is shown only alongside a valid product value with the same lifecycle boundary. */
export function comparatorValue(p?: SustainabilityProfile): string | null {
  if (!p || !carbonValue(p) || !p.comparatorName || !finiteNonNegative(p.comparatorKgCo2e)) return null;
  if (p.comparatorLifecycleBoundary !== p.lifecycleBoundary) return null;
  return `${p.comparatorKgCo2e.toFixed(3)} kg CO₂e`;
}

/* ---------------------------------------------------------------- Catalogue */

export type GrocifyCategorySlug = 'kitchen' | 'personal-care' | 'home-clean' | 'reusables';

export const grocifyCategories: {
  slug: GrocifyCategorySlug;
  title: string;
  tagline: string;
  description: string;
}[] = [
  {
    slug: 'kitchen',
    title: 'Kitchen and pantry',
    tagline: 'Cold-pressed oils, cast tools and durable cookware',
    description:
      'Everyday kitchen essentials with supplier-disclosed materials. Origin, food-contact suitability and environmental claims need SKU-level documents.',
  },
  {
    slug: 'personal-care',
    title: 'Personal care',
    tagline: 'Wood, metal and plant-derived everyday grooming',
    description:
      'Grooming products made with wood, metals and plant-derived materials. Composition, skin-contact suitability and material claims are reviewed SKU by SKU.',
  },
  {
    slug: 'home-clean',
    title: 'Home and clean',
    tagline: 'Fibre scrubbers, household cleaners and home care',
    description:
      'Household cleaning and reusable tools. Greywater compatibility, biodegradability and safety claims need product-specific evidence.',
  },
  {
    slug: 'reusables',
    title: 'Reusables and travel',
    tagline: 'Cotton bags, metal drinkware and reusable kitchen tools',
    description:
      'Reusable household and travel products. Their comparative impact depends on how often they are reused, washed and maintained, and how they are disposed of.',
  },
];

export type GrocifyProduct = {
  id: string;
  title: string;
  category: GrocifyCategorySlug;
  /** Indicative V1 catalogue price in INR; not seller-confirmed. */
  price: number;
  /** Supplier-declared attribute. Shown as a brand claim until reviewed. */
  claim: string;
  detail: string;
  collection: 'favourites' | 'upgrades' | 'catalogue';
  sustainability?: SustainabilityProfile;
};

export const products: GrocifyProduct[] = [
  // Everyday favourites
  {
    id: 'prod-comb',
    title: 'Handmade neem wood wide-tooth comb',
    category: 'personal-care',
    price: 249,
    claim: 'Zero plastic',
    detail: 'Single piece. Supplier-described neem wood; sourcing and treatment evidence pending.',
    collection: 'favourites',
  },
  {
    id: 'prod-brushes',
    title: 'Plant-fibre scrub brushes, set of 3',
    category: 'home-clean',
    price: 429,
    claim: 'Compostable',
    detail: 'Supplier-described coir and sisal fibres with beechwood handles; material evidence pending.',
    collection: 'favourites',
  },
  {
    id: 'prod-mustard-oil',
    title: 'Cold-pressed mustard oil, 500 ml',
    category: 'kitchen',
    price: 380,
    claim: 'Glass packaged',
    detail: '500 ml. Supplier-described wood-ghani pressing; process and packaging evidence pending.',
    collection: 'favourites',
  },
  {
    id: 'prod-copper-scraper',
    title: 'Copper tongue scraper',
    category: 'personal-care',
    price: 199,
    claim: 'Ayurvedic grade',
    detail: 'Copper scraper with cotton pouch. Material-grade evidence pending.',
    collection: 'favourites',
  },
  // Small upgrades
  {
    id: 'prod-vetiver-loofah',
    title: 'Vetiver root body scrubber',
    category: 'personal-care',
    price: 169,
    claim: 'Biodegradable',
    detail: 'Khus root with an outer mesh, as described by the supplier. Composition review pending.',
    collection: 'upgrades',
  },
  {
    id: 'prod-kora-bags',
    title: 'Handwoven kora cotton produce bags, set of 4',
    category: 'reusables',
    price: 349,
    claim: 'Unbleached cotton',
    detail: 'Tare-weight tags stated. Washability and food-contact suitability need documentation.',
    collection: 'upgrades',
  },
  {
    id: 'prod-coconut-oil',
    title: 'Cold-pressed virgin coconut oil, 350 ml',
    category: 'kitchen',
    price: 310,
    claim: 'Raw product',
    detail: '350 ml. Supplier-declared Kerala sourcing; origin and packaging evidence pending.',
    collection: 'upgrades',
  },
  {
    id: 'prod-brass-filter',
    title: 'Traditional brass South Indian coffee filter',
    category: 'kitchen',
    price: 520,
    claim: 'Lifetime metal',
    detail: 'Size 2 (200 ml decoction). Food-contact grade needs supplier documentation.',
    collection: 'upgrades',
  },
  // Wider catalogue
  {
    id: 'prod-desi-ghee',
    title: 'Desi cow ghee, 250 ml',
    category: 'kitchen',
    price: 490,
    claim: 'Glass jar',
    detail: '250 ml. Bilona, grass-fed and A2 claims need product-specific sourcing evidence.',
    collection: 'catalogue',
  },
  {
    id: 'prod-cast-iron-pan',
    title: 'Pre-seasoned cast iron tadka pan',
    category: 'kitchen',
    price: 440,
    claim: 'Zero Teflon',
    detail: 'Seasoned cast iron. Seasoning material and care instructions to be confirmed.',
    collection: 'catalogue',
  },
  {
    id: 'prod-tooth-powder',
    title: 'Charcoal and clove herbal tooth powder, 100 g',
    category: 'personal-care',
    price: 180,
    claim: 'Plastic-free tin',
    detail: '100 g. Supplier-declared ingredients; full label and dental-safety review required.',
    collection: 'catalogue',
  },
  {
    id: 'prod-rosewater',
    title: 'Steam-distilled rosewater mist, 100 ml',
    category: 'personal-care',
    price: 290,
    claim: 'Glass bottle',
    detail: '100 ml. Supplier-declared rose hydrosol; composition and alcohol-free claim pending review.',
    collection: 'catalogue',
  },
  {
    id: 'prod-bio-cleaner',
    title: 'Citrus bio-enzyme multi-surface cleaner, 1 L',
    category: 'home-clean',
    price: 280,
    claim: 'Natural ferment',
    detail: '1 L. Supplier-declared citrus and soapnut formulation; greywater compatibility not established.',
    collection: 'catalogue',
  },
  {
    id: 'prod-candle',
    title: 'Soy wax and citronella terracotta candle',
    category: 'home-clean',
    price: 360,
    claim: 'Zero paraffin',
    detail: '35-hour stated burn time in a terracotta vessel. Supplier specification; verification pending.',
    collection: 'catalogue',
  },
  {
    id: 'prod-copper-flask',
    title: 'Handcrafted copper water flask, 750 ml',
    category: 'reusables',
    price: 890,
    claim: 'Ayurvedic grade',
    detail: '750 ml. Supplier-described copper construction; leak and food-contact tests pending.',
    collection: 'catalogue',
  },
  {
    id: 'prod-muslin-cloth',
    title: 'Cotton muslin strainer bags, set of 2',
    category: 'reusables',
    price: 220,
    claim: 'Zero bleach',
    detail: 'Fine weave for paneer, nut milk and cold brew. Fabric and food-contact evidence pending.',
    collection: 'catalogue',
  },
];

export type SortOption = 'curated' | 'price-asc' | 'price-desc' | 'name-asc';

export const sortOptions: { value: SortOption; label: string }[] = [
  { value: 'curated', label: 'Curated order' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'name-asc', label: 'Name: A to Z' },
];

export function formatRupees(amount: number) {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);
}

/* ---------------------------------------------------------------- Page copy */

/** V1 commercial rules. Prototype assumptions pending commercial approval and server-side enforcement. */
export const commerceAssumptions = {
  priceCeiling: 1000,
  freeDeliveryThreshold: 499,
  deliveryFee: 59,
};

export const inV1 = [
  'Category browsing, search and sorting across 16 prototype listings',
  'A compact Eco-Passport summary on every product, with the full record one tap away',
  'Supplier attributes labelled as brand claims, separate from reviewed evidence',
  'A conservative default: no carbon number until product-level evidence exists',
];

export const notYet = [
  'Ordering, payment, shipping, returns and refunds',
  'Verified sellers, SKUs, live prices and live stock',
  'Authorised product photography',
  'Product-level carbon footprints or verified eco-credentials',
];

export const nextSteps = [
  {
    title: 'Trusted product data',
    body: 'Seller, SKU and evidence records with reviewer decisions, expiry dates and an audit trail, so each Eco-Passport is backed by documents rather than a browser.',
  },
  {
    title: 'A verified pilot',
    body: 'A first catalogue of 30 to 50 verified products, with real supplier records, authorised photographs and product-specific Eco-Passports.',
  },
  {
    title: 'Secure transactions',
    body: 'Server-side pricing and stock, a secure payment and order flow, PIN-code delivery, returns, refunds and grievance handling, before any public purchase opens.',
  },
];

export const grocifyFaqs = [
  {
    q: 'Can I buy these products?',
    a: 'Not yet. This is a preview of the Grocify V1 storefront. No orders or payments can be made, and the listings are prototype records that still need seller and SKU verification.',
  },
  {
    q: 'Why are there no product photos?',
    a: 'The prototype used stock photography that did not show the actual products. We will show photographs only once sellers supply authorised, SKU-specific images.',
  },
  {
    q: 'Why does every product say “Not yet assessed”?',
    a: 'Because no product-specific evidence has been reviewed yet. A brand claim such as “compostable” or “zero plastic” is shown as the seller’s claim, not as a verified fact. An unreported carbon footprint is not zero.',
  },
  {
    q: 'Are the prices and delivery charges final?',
    a: 'No. Prices are indicative V1 catalogue values. The ₹1,000 price ceiling and the delivery rule are prototype assumptions that need commercial approval. Final prices, delivery, taxes and PIN-code coverage will be confirmed at checkout once it exists.',
  },
  {
    q: 'Will Grocify use my PriSEHAT health data?',
    a: 'No. Personal health profiles, risk classifications and precise locations are not shared with sellers. Any future personalisation using health data would need your separate, specific consent.',
  },
];

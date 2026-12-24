/** Content for the Eco-Businix page (spec: ECO-BUSINIX-V2, December 2026). */

export const businixMeta = {
  title: 'Eco-Businix | Evidence-Led Eco Products & Conscious Commerce | Healthrytix',
  description:
    'Eco-Businix by Healthrytix ECO World: a curated Indian marketplace for eco-safety, eco-nutrition, circular living and responsible home products, with transparent product Eco-Passports and an evidence-led carbon comparison method.',
};

export const journey = ['Understand the product', 'Compare its alternative', 'Use it responsibly'];

export const proofPoints = [
  'Indian brand discovery',
  'Product-level evidence',
  'Like-for-like comparison',
  'Reuse before replacement',
];

export type CategoryIcon = 'safety' | 'nutrition' | 'circular' | 'home';

export const categories: { icon: CategoryIcon; group: string; title: string; body: string }[] = [
  {
    icon: 'safety',
    group: 'Eco-safety',
    title: 'Home and personal care',
    body: 'Household cleaning, personal care, menstrual health and selected home-environment products with clear ingredient, safety and certification information.',
  },
  {
    icon: 'nutrition',
    group: 'Eco-nutrition',
    title: 'Indian food and nutrition',
    body: 'Millets, regional foods, plant-based nutrition and responsibly sourced products with transparent labels and relevant food-safety details.',
  },
  {
    icon: 'circular',
    group: 'Circular living',
    title: 'Reuse and refill',
    body: 'Reusable, refillable, repairable and recycled alternatives, with guidance on useful life, washing, maintenance, take-back and end of life.',
  },
  {
    icon: 'home',
    group: 'Eco-home',
    title: 'Water, air and home',
    body: 'Water-testing tools, indoor-environment products, suitable greenery and practical household adaptation products.',
  },
];

export const passportShows = [
  'What the product is made from and where the material comes from.',
  'What function it performs, and which conventional alternative it is compared with.',
  'Whether a product-specific carbon footprint has been measured, estimated or not yet assessed.',
  'Which lifecycle stages and use conditions are included.',
  'Which certification, test, supplier document or independent study supports each claim.',
];

/** The illustrative Eco-Passport. Values stay empty until SKU-specific evidence is reviewed. */
export const passportFacts = [
  { label: 'Functional unit', value: 'To be defined' },
  { label: 'Conventional comparator', value: 'To be selected' },
  { label: 'Lifecycle boundary', value: 'Not reported' },
  { label: 'Evidence source', value: 'Not supplied' },
];

export const passportDimensions = [
  'Materials and composition',
  'Sourcing and traceability',
  'Manufacturing and energy',
  'Packaging and distribution',
  'Use, durability and maintenance',
  'Water and consumables',
  'Repair, reuse and end of life',
  'Product safety and effectiveness',
  'Certifications and claims',
];

export const methodSteps = [
  {
    title: 'Define the functional unit',
    body: 'Compare the same service, for example 100 uses, 1 litre cleaned or 100 meals served, not unlike product sizes or quantities.',
  },
  {
    title: 'Set the lifecycle boundary',
    body: 'State whether the assessment covers raw materials, manufacturing, packaging, transport, use, washing or refilling, and end of life.',
  },
  {
    title: 'Use traceable data',
    body: 'Prefer supplier-specific primary data and credible datasets. Record geography, assessment year, assumptions, allocation and data quality.',
  },
  {
    title: 'Show the trade-offs',
    body: 'Report durability, water and energy use, toxicity or safety evidence, recyclability and disposal constraints alongside climate impact.',
  },
];

export const comparison = {
  title: 'Reusable bottle vs single-use bottle',
  a: {
    name: 'Reusable bottle',
    factors: ['Material and manufacturing burden', 'Expected number of uses', 'Cleaning and maintenance', 'End-of-life recovery'],
  },
  b: {
    name: 'Single-use bottle',
    factors: [
      'Material and manufacturing per bottle',
      'Packaging and distribution per use',
      'Collection and recycling rate',
      'Waste treatment and leakage',
    ],
  },
  validity:
    'Use the same drink volume and service life, and state the reuse count, washing assumptions, transport, recycling and disposal scenario. A reusable product may have a higher upfront footprint and only become the better choice after enough repeat use.',
};

export const references = {
  iso14067: 'https://www.iso.org/standard/71206.html',
  ghgProduct: 'https://ghgprotocol.org/product-standard',
  ccpaGreenwashing:
    'https://consumeraffairs.gov.in/public/upload/admin/cmsfiles/whatsnews/The_Guidelines_for_Prevention_and_Regulation_of_Greenwashing_or_Misleading_Environmental_Claims%2C_2024_whatsnews.pdf',
};

export const evidenceLevels = [
  {
    level: 'A',
    title: 'Independently verified',
    body: 'Relevant third-party verification, valid certification or a product-level assessment with traceable scope and method.',
  },
  {
    level: 'B',
    title: 'Documents reviewed',
    body: 'Supplier records, test reports or recognised certificates have been checked for the listed product and claim.',
  },
  {
    level: 'C',
    title: 'Brand declared',
    body: 'The seller has supplied the claim, but independent or documentary verification is incomplete.',
  },
  {
    level: 'D',
    title: 'Not yet assessed',
    body: 'No adequate product-specific evidence has been reviewed. No positive environmental rating is implied.',
  },
];

export const restrictedClaims = ['carbon saving', 'carbon neutral', 'plastic-free', 'compostable', 'non-toxic', 'organic', 'eco-friendly'];

export const cityContexts = [
  { name: 'Mumbai', needs: ['Monsoon-ready home', 'Reuse', 'Water safety'] },
  { name: 'Pune', needs: ['Local nutrition', 'Refill', 'Circular living'] },
  { name: 'Delhi NCR', needs: ['Indoor environment', 'Responsible home care'] },
  { name: 'Kolkata', needs: ['Seasonal foods', 'Hygiene', 'Reusable goods'] },
  { name: 'Hyderabad', needs: ['Heat-aware home', 'Water-conscious products'] },
  { name: 'Chennai', needs: ['Water-smart living', 'Coastal household needs'] },
  { name: 'Bengaluru', needs: ['Conscious urban living', 'Local brands'] },
  { name: 'Kochi', needs: ['Coastal living', 'Monsoon', 'Regional foods'] },
];

export const partnerTracks = ['Brand onboarding', 'Product evidence review', 'Marketplace pilot', 'Corporate and bulk enquiries'];

export const faqs = [
  {
    q: 'Does “natural” or “biodegradable” mean a product has a lower carbon footprint?',
    a: 'No. Those terms describe particular material or end-of-life attributes, when properly substantiated. Carbon impact also depends on sourcing, manufacturing, packaging, transport, use and disposal. A product can perform well on one dimension and poorly on another.',
  },
  {
    q: 'Will every product show a carbon-footprint number?',
    a: 'Only where product-specific evidence supports a meaningful number. The record must state the functional unit, comparator, lifecycle boundary, method, data source, geography and assessment date. Until then, the card says “Not yet quantified”.',
  },
  {
    q: 'How are products compared with conventional alternatives?',
    a: 'Comparisons are functionally equivalent: the same service, quantity or useful life, with consistent system boundaries and transparent assumptions. We don’t compare unlike sizes or ignore reuse, washing, transport or end-of-life conditions.',
  },
  {
    q: 'Does Eco-Businix share PriSEHAT health profiles with sellers?',
    a: 'No. Personal health data is not shared with merchants by default. Any future use would need your separate, specific and informed permission, with an appropriate lawful basis and privacy safeguards.',
  },
  {
    q: 'Can I buy products on Grocify today?',
    a: 'Not yet. Grocify V1 is a storefront preview: you can browse its prototype catalogue and open each product’s Eco-Passport, but no orders or payments can be made. Catalogue verification, inventory, ordering, payment, shipping and returns will be completed and tested before public transactions open.',
  },
];

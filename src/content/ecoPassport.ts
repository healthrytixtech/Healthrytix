/** Eco-Passport and carbon matrix method (spec: ECO-PASSPORT-CARBON-MATRIX-SPEC v1.0, 7 December 2026). */

export const ecoPassportMeta = {
  title: 'Eco-Passport & Carbon Matrix Method | Eco-Businix | Healthrytix',
  description:
    'How Eco-Businix records product sustainability evidence: claim-specific evidence levels, functional units, lifecycle boundaries, comparator rules, a nine-dimension matrix and the review workflow behind every Grocify Eco-Passport.',
};

export const coreRules = [
  'An absent carbon value is “Not yet quantified”, never zero.',
  'A brand declaration is not an independent verification.',
  'A material description does not prove lower lifecycle emissions.',
  'A certificate must match the exact product, manufacturing site, claim scope and validity period.',
  'A comparison must be functionally equivalent, with comparable boundaries and assumptions.',
  'Carbon footprint is one impact category, not a complete measure of environmental or social performance.',
];

export const passportSections = [
  {
    letter: 'A',
    title: 'Product identity',
    items: ['Name, brand, seller, SKU or variant, pack size and functional use', 'Image rights and source', 'Country or region of manufacture and documented sourcing origin'],
  },
  {
    letter: 'B',
    title: 'Carbon footprint',
    items: [
      'kg CO₂e per functional unit, only where adequately supported',
      'Status: measured, estimated or not available',
      'Lifecycle boundary, method, source, geography and assessment year',
      'Data-quality note and material assumptions',
    ],
  },
  {
    letter: 'C',
    title: 'Sustainability matrix',
    items: ['Nine dimensions, from materials to certifications', 'An evidence status set for each dimension separately'],
  },
  {
    letter: 'D',
    title: 'Conventional alternative',
    items: [
      'The comparator product and its type',
      'The same functional unit or service outcome',
      'Differences in useful life, refills, washing, transport and disposal',
      'Caveats, including conditions where the alternative may perform better',
    ],
  },
  {
    letter: 'E',
    title: 'Evidence register',
    items: ['Document, issuer, source and certificate number', 'SKU scope, issue and expiry dates', 'Reviewer, review date and decision'],
  },
];

export const functionalUnits = [
  { type: 'Household cleaner', unit: '1 litre of ready-to-use solution at a stated dilution and cleaning performance' },
  { type: 'Reusable bottle', unit: '1,000 litres of drinking water carried over a disclosed useful life' },
  { type: 'Toothbrush', unit: 'One person-year of effective brushing on a defined replacement schedule' },
  { type: 'Menstrual product', unit: 'One person’s needs over a defined number of cycles, with equivalent absorbency' },
  { type: 'Tableware', unit: '100 meals served, with equivalent capacity and hygiene requirements' },
  { type: 'Food', unit: '1 kg of edible product, or a nutritionally relevant serving where justified' },
  { type: 'Textile bag', unit: 'A defined number of shopping trips at equivalent load capacity' },
];

export const carbonHierarchy = [
  { title: 'Product-specific study', body: 'An independently reviewed LCA or ISO 14067-aligned carbon footprint for the exact product or SKU.' },
  { title: 'Supplier primary data', body: 'Supplier-specific data with a documented calculation and third-party review.' },
  { title: 'Transparent estimate', body: 'Reputable secondary datasets, labelled “Estimated”, with assumptions and data-quality limits disclosed.' },
  { title: 'Not yet quantified', body: 'No adequate data. No number is shown, and none is implied.' },
];

export const comparatorRules = [
  'Delivers the same functional service',
  'Uses the same functional unit and a comparable lifecycle boundary',
  'States geography, assessment year and key assumptions',
  'Includes washing, refill, reuse and maintenance where material',
  'Uses realistic end-of-life scenarios and local infrastructure',
  'Shows the break-even reuse count for reusable alternatives',
];

export const matrix = [
  {
    dimension: 'Materials and composition',
    request: 'Bill of materials, ingredient and material specifications, recycled or renewable content evidence.',
    dontInfer: '“Natural” does not mean safe or low-carbon.',
  },
  {
    dimension: 'Sourcing and traceability',
    request: 'Farm, forest or recycled-feedstock origin, chain-of-custody records, supplier declarations.',
    dontInfer: 'Local or Indian origin does not by itself prove lower impact.',
  },
  {
    dimension: 'Manufacturing and energy',
    request: 'Production site, energy mix, process data and emissions data where available.',
    dontInfer: 'Renewable energy cannot be inferred from brand positioning.',
  },
  {
    dimension: 'Packaging and distribution',
    request: 'Packaging weights and materials, transport mode and distance, delivery configuration.',
    dontInfer: '“Recyclable” in theory does not mean accepted locally.',
  },
  {
    dimension: 'Use phase and durability',
    request: 'Expected lifespan, performance tests, cleaning and maintenance, replacement frequency.',
    dontInfer: 'Reusable is not always lower-impact if it is rarely reused.',
  },
  {
    dimension: 'Water and consumables',
    request: 'Water, energy and chemical use per function; dilution and maintenance instructions.',
    dontInfer: '“Biodegradable” does not mean harmless in every environment.',
  },
  {
    dimension: 'Repair, reuse and end of life',
    request: 'Reuse, repair and take-back options; local recycling or composting acceptance; disposal route.',
    dontInfer: '“Compostable” does not mean home-compostable or accepted by local facilities.',
  },
  {
    dimension: 'Product safety and effectiveness',
    request: 'Relevant lab reports, applicable standards, safe-use instructions and performance tests.',
    dontInfer: '“Chemical-free”, “non-toxic” or “food-safe” without test evidence.',
  },
  {
    dimension: 'Certifications and claims',
    request: 'Issuer, certificate number, exact scope, SKU and site, validity and verification source.',
    dontInfer: 'A brand-level logo does not verify every SKU or every attribute.',
  },
];

export const workflow = [
  { title: 'Submission', body: 'The seller submits the product, its exact SKU and every claim they want to make.' },
  { title: 'Identity and documents', body: 'We check the seller’s legal identity, the required product documents and the SKU match.' },
  { title: 'Claim-by-claim review', body: 'Each claim is reviewed on its own, and each matrix dimension gets its own A, B, C or D level.' },
  { title: 'Carbon review', body: 'Any proposed carbon number is checked for functional unit, boundary, method, sources and comparability.' },
  { title: 'Safety and regulation', body: 'Products in regulated categories get the relevant safety and regulatory review.' },
  { title: 'Publish', body: 'Only approved wording is published, with its current evidence status.' },
  { title: 'Expiry', body: 'Review and expiry dates are set; expired or withdrawn evidence is downgraded automatically.' },
  { title: 'Corrections', body: 'A correction and appeal process stays open for sellers and customers.' },
];

export const regulatoryNotes = [
  'The CCPA Guidelines for Prevention and Regulation of Greenwashing or Misleading Environmental Claims, 2024, apply to broad claims such as “green”, “eco-friendly”, “sustainable”, “natural”, “organic”, “biodegradable”, “compostable” and “carbon neutral”.',
  'Food, cosmetics, personal care, cleaning products, compostable plastics and electrical devices may each carry separate standards and obligations.',
  'An Ecomark, BIS mark, organic certification or compostability mark is shown only for the exact scope it certifies, never as a general sustainability endorsement.',
];

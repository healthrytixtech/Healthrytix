export type PillarSlug = 'governix' | 'businix' | 'innovix' | 'wellnix';

export type Pillar = {
  slug: PillarSlug;
  name: string;
  short: string;
  /**
   * Five-gem accent for the pillar's rule, icon and label. Rendered as small
   * semibold text on white, so each value clears WCAG AA 4.5:1.
   * Governix = Neelam, Businix = Mica, Innovix = Amber, Wellnix = Jade.
   */
  accent: string;
  kicker: string;
  summary: string;
  overview: string;
  offerings: string[];
  hero: { title: string; lead: string };
  featuresIntro: string;
  /** True when the features are an ordered process and should be numbered. */
  sequential: boolean;
  features: { title: string; body: string }[];
  meta: { title: string; description: string };
};

export const pillars: Pillar[] = [
  {
    slug: 'governix',
    name: 'Eco-Governix',
    short: 'Governix',
    accent: '#133863', // Neelam deep, 11.84:1
    kicker: 'Governance intelligence',
    summary:
      'Climate-health policy intelligence, evidence synthesis, environmental medicine knowledge and governance-to-action resources.',
    overview:
      'Translate climate-health policy, research and environmental evidence into citizen guidance, professional intelligence and institutional decision support.',
    offerings: [
      'Citizen climate-health explainers',
      'Environmental medicine and evidence library',
      'Policy tracking and implementation intelligence',
      'City and district climate-health briefs',
    ],
    hero: {
      title: 'Turn environmental evidence into informed action.',
      lead: 'A climate-health governance and environmental medicine interface connecting citizen intelligence, professional knowledge and institutional decision support.',
    },
    featuresIntro: 'Four layers of intelligence, from the individual citizen to the institution that serves them.',
    sequential: false,
    features: [
      {
        title: 'Citizen intelligence',
        body: 'Multilingual, location-aware explainers on heat, air quality, flooding, water safety, vector-borne disease and practical prevention.',
      },
      {
        title: 'Environmental medicine library',
        body: 'Evidence-linked explainers connecting environmental exposures with relevant body systems, disease pathways and clinical awareness.',
      },
      {
        title: 'Policy and research intelligence',
        body: 'Research synthesis, state and city action-plan tracking, official advisories and implementation briefs.',
      },
      {
        title: 'Institutional decision support',
        body: 'City and district climate-health assessments, programme monitoring and commissioned intelligence for institutions.',
      },
    ],
    meta: {
      title: 'Eco-Governix | Climate-Health Governance Intelligence | Healthrytix',
      description:
        'Eco-Governix turns climate-health policy, research and environmental evidence into citizen guidance, professional intelligence and institutional decision support.',
    },
  },
  {
    slug: 'businix',
    name: 'Eco-Businix',
    short: 'Businix',
    accent: '#575047', // Mica earth, 7.94:1
    kicker: 'Conscious commerce',
    summary:
      'A curated Indian eco-marketplace for everyday products, with product Eco-Passports that show the evidence behind each environmental claim.',
    overview:
      'An Indian eco-marketplace that helps people discover responsible everyday products, understand what each product replaces, and see the evidence behind its environmental claims.',
    offerings: [
      'Eco-safety: home and personal care',
      'Eco-nutrition: Indian food and nutrition',
      'Circular living: reuse and refill',
      'Eco-home: water, air and home',
      'Product Eco-Passports and evidence levels',
    ],
    hero: {
      title: 'Better choices. Healthier homes. Lighter footprints.',
      lead: 'A curated discovery and commerce experience for Indian eco-products, responsible nutrition, circular living and climate-relevant household choices.',
    },
    featuresIntro:
      'Eco-Businix is evidence-led by design: products, sellers and environmental claims are verified before they are listed.',
    sequential: false,
    features: [
      {
        title: 'Eco-safety',
        body: 'Home care, personal care, menstrual health and household products with clear ingredient, safety and certification information.',
      },
      {
        title: 'Eco-nutrition',
        body: 'Indian millets, regional foods, plant-based nutrition and responsibly sourced products with transparent labels.',
      },
      {
        title: 'Circular living',
        body: 'Reusable, refillable, repairable and recycled alternatives, with practical guidance on reuse and end of life.',
      },
      {
        title: 'Smart purchase evidence',
        body: 'Product Eco-Passports, conventional alternatives, material disclosures and how confident the environmental evidence is.',
      },
    ],
    meta: {
      title: 'Eco-Businix | Conscious Commerce for Eco-Lifestyles | Healthrytix',
      description:
        'Eco-Businix is a curated discovery space for Indian eco-products, responsible nutrition, circular living and evidence-aware purchasing.',
    },
  },
  {
    slug: 'innovix',
    name: 'Eco-Innovix',
    short: 'Innovix',
    accent: '#B45309', // Amber deep, 5.02:1
    kicker: 'Innovation network',
    summary:
      'A structured pathway to discover, design, validate, implement and scale climate-health and One Health innovations.',
    overview:
      'Connect citizens, researchers, clinicians, entrepreneurs and institutions through a structured climate-health innovation-to-implementation pathway.',
    offerings: [
      'Challenge and research-gap discovery',
      'Human-centred design and Biodesign methods',
      'Validation, pilots and expert matching',
      'Funding, adoption and scale pathways',
    ],
    hero: {
      title: 'Where climate-health challenges become real-world innovations.',
      lead: 'An open, multidisciplinary pathway connecting citizens, researchers, clinicians, engineers, founders and institutions from unmet need to implementation and scale.',
    },
    featuresIntro:
      'The pathway supports technology, service, social, policy and business-model innovation, one stage at a time.',
    sequential: true,
    features: [
      {
        title: 'Discover',
        body: 'Find geographic challenges, research gaps, affected communities and evidence-backed unmet needs.',
      },
      {
        title: 'Design',
        body: 'Use human-centred design and need-first methods to develop and screen solutions.',
      },
      {
        title: 'Validate',
        body: 'Assess technical feasibility, user need, safety, regulation, environmental and health impact, and buyer demand.',
      },
      {
        title: 'Implement and scale',
        body: 'Connect qualified teams to experts, pilot sites, incubators, funders, procurement and adoption pathways.',
      },
    ],
    meta: {
      title: 'Eco-Innovix | Climate-Health Innovation Pathway | Healthrytix',
      description:
        'Eco-Innovix connects citizens, researchers, clinicians, founders and institutions on a structured pathway from climate-health challenge to implementation.',
    },
  },
  {
    slug: 'wellnix',
    name: 'Eco-Wellnix',
    short: 'Wellnix',
    accent: '#1F7A5C', // Jade, 5.25:1
    kicker: 'Planetary wellbeing',
    summary:
      'Climate-adaptive lifestyle guidance, holistic wellness, nutrition experiences, community engagement and funded rewards.',
    overview:
      'Support climate-aware lifestyle adaptation through yoga, movement, nutrition, community experiences and responsible rewards.',
    offerings: [
      'Holistic Wellness Studio and partners',
      'Climate-Resilient Food Table',
      'Planetary Choice Stamp',
      'Virtual B2C and hybrid B2B programmes',
    ],
    hero: {
      title: 'Live well. Adapt naturally. Choose planet wisely.',
      lead: 'A connected lifestyle experience combining qualified wellness services, nutrition education, community participation and responsible rewards.',
    },
    featuresIntro:
      'Wellness and nutrition services are delivered within each provider’s qualifications and do not replace medical diagnosis or treatment.',
    sequential: false,
    features: [
      {
        title: 'Holistic Wellness Studio',
        body: 'Live and virtual yoga, movement, breathwork, nutrition and lifestyle support through qualified delivery partners.',
      },
      {
        title: 'Climate-Resilient Food Table',
        body: 'Virtual and in-person nutrition experiences highlighting regional foods, seasonal choices and evidence-informed food education.',
      },
      {
        title: 'Planetary Choice Stamp',
        body: 'A funded rewards mechanism for verifiable learning, participation, movement and responsible eco-lifestyle actions.',
      },
      {
        title: 'Climate-aware adaptation',
        body: 'Connect PriSEHAT environmental context with appropriate activity timing, routines and practical lifestyle guidance.',
      },
    ],
    meta: {
      title: 'Eco-Wellnix | Climate-Adaptive Wellbeing | Healthrytix',
      description:
        'Eco-Wellnix supports climate-aware lifestyle adaptation through qualified wellness services, nutrition education, community participation and responsible rewards.',
    },
  },
];

export const pillarBySlug = Object.fromEntries(pillars.map((p) => [p.slug, p])) as Record<PillarSlug, Pillar>;

export const principles = [
  {
    title: 'Evidence-led',
    body: 'Identify source quality, data freshness, uncertainty and expert review. Distinguish established findings from hypotheses.',
  },
  {
    title: 'People-centred',
    body: 'Design for citizens, local communities, professionals and institutions, with accessible and context-aware journeys.',
  },
  {
    title: 'Implementation-focused',
    body: 'Connect information to practical action, appropriate partners, measurable outputs and learning.',
  },
];

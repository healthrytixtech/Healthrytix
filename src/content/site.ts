export const SITE_URL = 'https://healthrytix.com';

export const company = {
  brand: 'Healthrytix',
  legalName: 'Healthrytix Healthtech Solutions Private Limited',
  email: 'how-network@healthrytix.com',
  address: {
    locality: 'Goregaon East',
    city: 'Mumbai',
    postalCode: '400063',
    region: 'Maharashtra',
    country: 'India',
  },
  tagline: 'Health intelligence for a resilient world',
  footerLine:
    'Building environmental intelligence into preventive health and eco-lifestyle adaptation for a more climate-resilient world.',
  // TODO(legal): add CIN and registered-office line once the display policy is confirmed.
};

export const addressLine = `${company.address.locality}, ${company.address.city} ${company.address.postalCode}, ${company.address.country}`;

export const external = {
  prisehat: 'https://prisehat.healthrytix.com/',
  pulse: 'https://prisehat.healthrytix.com/pulse',
  heat: 'https://prisehat.healthrytix.com/pulse/heat-stress',
  air: 'https://prisehat.healthrytix.com/pulse/air-quality',
  green: 'https://prisehat.healthrytix.com/pulse/green',
};

export type NavItem = { label: string; href: string; children?: { label: string; href: string; note?: string }[] };

export const nav: NavItem[] = [
  {
    label: 'ECO World',
    href: '/eco-world/',
    children: [
      { label: 'ECO World overview', href: '/eco-world/', note: 'The ecosystem and how it connects' },
      { label: 'Eco-Governix', href: '/eco-world/governix/', note: 'Climate-health governance intelligence' },
      { label: 'Eco-Businix', href: '/eco-world/businix/', note: 'Conscious commerce' },
      { label: 'Eco-Innovix', href: '/eco-world/innovix/', note: 'Innovation to implementation' },
      { label: 'Eco-Wellnix', href: '/eco-world/wellnix/', note: 'Planetary wellbeing' },
    ],
  },
  { label: 'PriSEHAT', href: '/prisehat/' },
  { label: 'Pulse', href: '/pulse/' },
  { label: 'About', href: '/about/' },
];

export const footerGroups = [
  {
    title: 'Explore',
    links: [
      { label: 'Healthrytix ECO World', href: '/eco-world/' },
      { label: 'PriSEHAT', href: '/prisehat/' },
      { label: 'PriSEHAT Pulse', href: '/pulse/' },
      { label: 'Pulse four-city pilot', href: '/pulse/pilot/' },
      { label: 'Grocify preview', href: '/eco-world/businix/grocify/' },
      { label: 'About Healthrytix', href: '/about/' },
    ],
  },
  {
    title: 'ECO World pillars',
    links: [
      { label: 'Eco-Governix', href: '/eco-world/governix/' },
      { label: 'Eco-Businix', href: '/eco-world/businix/' },
      { label: 'Eco-Innovix', href: '/eco-world/innovix/' },
      { label: 'Eco-Wellnix', href: '/eco-world/wellnix/' },
    ],
  },
  {
    title: 'Connect',
    links: [
      { label: 'Partner with us', href: '/contact/' },
      { label: 'Privacy', href: '/privacy/' },
      { label: 'Terms of use', href: '/terms/' },
      { label: 'Pulse pilot privacy notice', href: '/pulse/privacy/' },
      { label: 'Pulse pilot terms', href: '/pulse/terms/' },
      { label: 'PriSEHAT platform', href: external.prisehat, external: true },
    ],
  },
];

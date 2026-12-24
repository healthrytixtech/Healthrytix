import type { ReactElement } from 'react';
import { pillars } from './content/ecoWorld';
import type { Crumb } from './components/ui';
import Home from './pages/Home';
import EcoWorld from './pages/EcoWorld';
import Pillar from './pages/Pillar';
import Businix from './pages/Businix';
import { businixMeta } from './content/businix';
import Grocify from './pages/Grocify';
import { grocifyMeta } from './content/grocify';
import EcoPassport from './pages/EcoPassport';
import { ecoPassportMeta } from './content/ecoPassport';
import Prisehat from './pages/Prisehat';
import PulseOverview from './pages/pulse/Overview';
import PulsePilot from './pages/pulse/Pilot';
import StudentApply from './pages/pulse/StudentApply';
import HouseholdApply from './pages/pulse/HouseholdApply';
import { PulsePrivacy, PulseTerms } from './pages/pulse/PulseLegal';
import WithdrawalConfirmed from './pages/pulse/WithdrawalConfirmed';
import { faqs, pulseMeta } from './content/pulse';
import About from './pages/About';
import Contact from './pages/Contact';
import { Privacy, Terms } from './pages/Legal';
import NotFound from './pages/NotFound';

export type Route = {
  path: string;
  title: string;
  description: string;
  crumbs: Crumb[];
  render: () => ReactElement;
  /** Extra schema.org node(s) for this page, merged into the JSON-LD graph. */
  schema?: Record<string, unknown>;
  /** Excluded from the sitemap and marked noindex. */
  hidden?: boolean;
};

const pulseCrumbs: Crumb[] = [
  { label: 'PriSEHAT', href: '/prisehat/' },
  { label: 'Pulse', href: '/pulse/' },
];

const pilotCrumbs: Crumb[] = [...pulseCrumbs, { label: 'Pilot', href: '/pulse/pilot/' }];

export const routes: Route[] = [
  {
    path: '/',
    title: 'Healthrytix | Climate-Health Intelligence & Preventive Health',
    description:
      'Healthrytix builds climate-aware preventive health intelligence and Healthrytix ECO World, an eco-lifestyle adaptation ecosystem connecting environment, health and action.',
    crumbs: [],
    render: () => <Home />,
  },
  {
    path: '/eco-world/',
    title: 'Healthrytix ECO World | Eco-Lifestyle Adaptation Ecosystem',
    description:
      'Explore Eco-Governix, Eco-Businix, Eco-Innovix and Eco-Wellnix: Healthrytix ECO World connects climate-health intelligence to everyday eco-lifestyle adaptation.',
    crumbs: [{ label: 'ECO World', href: '/eco-world/' }],
    render: () => <EcoWorld />,
  },
  ...pillars.map<Route>((p) => ({
    path: `/eco-world/${p.slug}/`,
    title: p.slug === 'businix' ? businixMeta.title : p.meta.title,
    description: p.slug === 'businix' ? businixMeta.description : p.meta.description,
    crumbs: [
      { label: 'ECO World', href: '/eco-world/' },
      { label: p.name, href: `/eco-world/${p.slug}/` },
    ],
    render: () => (p.slug === 'businix' ? <Businix /> : <Pillar pillar={p} />),
    schema:
      p.slug === 'businix'
        ? {
            '@type': 'CollectionPage',
            name: 'Eco-Businix',
            description: businixMeta.description,
            isPartOf: { '@id': 'https://healthrytix.com/#website' },
            about: ['Conscious commerce', 'Product carbon footprint', 'Eco-friendly products in India'],
          }
        : undefined,
  })),
  {
    path: '/eco-world/businix/grocify/',
    title: grocifyMeta.title,
    description: grocifyMeta.description,
    crumbs: [
      { label: 'ECO World', href: '/eco-world/' },
      { label: 'Eco-Businix', href: '/eco-world/businix/' },
      { label: 'Grocify', href: '/eco-world/businix/grocify/' },
    ],
    render: () => <Grocify />,
    // No Product/Offer markup: prices, sellers and availability are not live (Grocify V1 assessment, section 8).
    schema: {
      '@type': 'CollectionPage',
      name: 'Grocify V1 catalogue preview',
      description: grocifyMeta.description,
      isPartOf: { '@id': 'https://healthrytix.com/#website' },
      about: ['Eco-friendly everyday products in India', 'Product Eco-Passport', 'Conscious commerce'],
    },
  },
  {
    path: '/eco-world/businix/eco-passport/',
    title: ecoPassportMeta.title,
    description: ecoPassportMeta.description,
    crumbs: [
      { label: 'ECO World', href: '/eco-world/' },
      { label: 'Eco-Businix', href: '/eco-world/businix/' },
      { label: 'Eco-Passport method', href: '/eco-world/businix/eco-passport/' },
    ],
    render: () => <EcoPassport />,
    schema: {
      '@type': 'TechArticle',
      headline: 'Eco-Passport and carbon matrix method',
      description: ecoPassportMeta.description,
      datePublished: '2026-12-07',
      inLanguage: 'en-IN',
      author: { '@id': 'https://healthrytix.com/#organization' },
      about: ['Product carbon footprint', 'Life-cycle assessment', 'Environmental claims'],
    },
  },
  {
    path: '/prisehat/',
    title: 'PriSEHAT | Climate-Aware Preventive Health Intelligence | Healthrytix',
    description:
      'PriSEHAT combines environmental conditions with physiological, psychological and lifestyle signals to help people understand health stress and make preventive choices.',
    crumbs: [{ label: 'PriSEHAT', href: '/prisehat/' }],
    render: () => <Prisehat />,
  },
  {
    path: '/pulse/',
    title: pulseMeta.overview.title,
    description: pulseMeta.overview.description,
    crumbs: pulseCrumbs,
    render: () => <PulseOverview />,
    // No JobPosting or Course markup anywhere under /pulse/: pilot participation is
    // unpaid and voluntary, and marking it up as employment would misrepresent it.
    schema: {
      '@type': 'FAQPage',
      name: 'PriSEHAT Pulse',
      description: pulseMeta.overview.description,
      isPartOf: { '@id': 'https://healthrytix.com/#website' },
      about: ['Urban heat', 'Air quality', 'Urban green space', 'Civic environmental reporting'],
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  },
  {
    path: '/pulse/pilot/',
    title: pulseMeta.pilot.title,
    description: pulseMeta.pilot.description,
    crumbs: pilotCrumbs,
    render: () => <PulsePilot />,
    schema: {
      '@type': 'WebPage',
      name: 'PriSEHAT Pulse four-city pilot',
      description: pulseMeta.pilot.description,
      isPartOf: { '@id': 'https://healthrytix.com/#website' },
    },
  },
  {
    path: '/pulse/pilot/student/',
    title: pulseMeta.student.title,
    description: pulseMeta.student.description,
    crumbs: [...pilotCrumbs, { label: 'Student application', href: '/pulse/pilot/student/' }],
    render: () => <StudentApply />,
    schema: {
      '@type': 'WebPage',
      name: 'PriSEHAT Pulse student application',
      description: pulseMeta.student.description,
      isPartOf: { '@id': 'https://healthrytix.com/#website' },
    },
  },
  {
    path: '/pulse/pilot/household/',
    title: pulseMeta.household.title,
    description: pulseMeta.household.description,
    crumbs: [...pilotCrumbs, { label: 'Household interest', href: '/pulse/pilot/household/' }],
    render: () => <HouseholdApply />,
    schema: {
      '@type': 'WebPage',
      name: 'PriSEHAT Pulse family household expression of interest',
      description: pulseMeta.household.description,
      isPartOf: { '@id': 'https://healthrytix.com/#website' },
    },
  },
  {
    // Reached only from the withdrawal confirmation link in the backend's email, so it is
    // kept out of the sitemap and marked noindex. The backend redirects here.
    path: '/pulse/withdrawal-confirmed/',
    title: 'Withdrawal Confirmed | PriSEHAT Pulse Pilot | Healthrytix',
    description: 'Your PriSEHAT Pulse pilot application has been withdrawn.',
    crumbs: [...pulseCrumbs, { label: 'Withdrawal confirmed', href: '/pulse/withdrawal-confirmed/' }],
    render: () => <WithdrawalConfirmed />,
    hidden: true,
  },
  {
    path: '/pulse/privacy/',
    title: pulseMeta.privacy.title,
    description: pulseMeta.privacy.description,
    crumbs: [...pulseCrumbs, { label: 'Pilot privacy notice', href: '/pulse/privacy/' }],
    render: () => <PulsePrivacy />,
  },
  {
    path: '/pulse/terms/',
    title: pulseMeta.terms.title,
    description: pulseMeta.terms.description,
    crumbs: [...pulseCrumbs, { label: 'Pilot terms', href: '/pulse/terms/' }],
    render: () => <PulseTerms />,
  },
  {
    path: '/about/',
    title: 'About Healthrytix | Vision, Mission & Approach',
    description:
      'Healthrytix Healthtech Solutions Private Limited builds connected systems at the intersection of environmental intelligence, preventive health and eco-lifestyle adaptation.',
    crumbs: [{ label: 'About', href: '/about/' }],
    render: () => <About />,
  },
  {
    path: '/contact/',
    title: 'Partner with Healthrytix | Contact',
    description:
      'Contact Healthrytix about institutional partnerships, research collaboration, ECO World programmes, innovation challenges and PriSEHAT.',
    crumbs: [{ label: 'Contact', href: '/contact/' }],
    render: () => <Contact />,
  },
  {
    path: '/privacy/',
    title: 'Privacy | Healthrytix',
    description: 'How the Healthrytix website handles personal information, and the privacy principles we apply across our services.',
    crumbs: [{ label: 'Privacy', href: '/privacy/' }],
    render: () => <Privacy />,
  },
  {
    path: '/terms/',
    title: 'Terms of Use | Healthrytix',
    description: 'The terms for using the Healthrytix website and its climate-health information.',
    crumbs: [{ label: 'Terms of use', href: '/terms/' }],
    render: () => <Terms />,
  },
];

export const notFoundRoute: Route = {
  path: '/404',
  title: 'Page not found | Healthrytix',
  description: 'The page you were looking for could not be found.',
  crumbs: [],
  render: () => <NotFound />,
  hidden: true,
};

export function findRoute(pathname: string): Route {
  const normalised = pathname.endsWith('/') ? pathname : `${pathname}/`;
  return routes.find((r) => r.path === normalised) ?? notFoundRoute;
}

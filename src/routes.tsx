import type { ReactElement } from 'react';
import { pillars } from './content/ecoWorld';
import type { Crumb } from './components/ui';
import Home from './pages/Home';
import EcoWorld from './pages/EcoWorld';
import Pillar from './pages/Pillar';
import Prisehat from './pages/Prisehat';
import Pulse from './pages/Pulse';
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
  /** Excluded from the sitemap and marked noindex. */
  hidden?: boolean;
};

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
    title: p.meta.title,
    description: p.meta.description,
    crumbs: [
      { label: 'ECO World', href: '/eco-world/' },
      { label: p.name, href: `/eco-world/${p.slug}/` },
    ],
    render: () => <Pillar pillar={p} />,
  })),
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
    title: 'PriSEHAT Pulse | Environmental Action & Civic Intelligence | Healthrytix',
    description:
      'PriSEHAT Pulse brings heat, air-quality and green-space context together with citizen environmental reporting, starting with a Mumbai civic mapping pilot.',
    crumbs: [
      { label: 'PriSEHAT', href: '/prisehat/' },
      { label: 'Pulse', href: '/pulse/' },
    ],
    render: () => <Pulse />,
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

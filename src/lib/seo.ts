import { SITE_URL, company } from '../content/site';
import type { Route } from '../routes';

function esc(s: string) {
  return s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/** JSON for a <script> block: escape "<" so content can never close the tag. */
function jsonScript(data: unknown) {
  return `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
}

const organization = {
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: company.legalName,
  alternateName: company.brand,
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/img/healthrytix-logo.png`,
  email: company.email,
  description: 'A health intelligence company developing climate-aware preventive health and eco-lifestyle systems.',
  address: {
    '@type': 'PostalAddress',
    addressLocality: `${company.address.locality}, ${company.address.city}`,
    postalCode: company.address.postalCode,
    addressRegion: company.address.region,
    addressCountry: 'IN',
  },
};

const website = {
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: company.brand,
  publisher: { '@id': `${SITE_URL}/#organization` },
  inLanguage: 'en-IN',
};

export function buildHead(route: Route): string {
  const url = `${SITE_URL}${route.path}`;
  const image = `${SITE_URL}/img/healthrytix-social.png`;
  const graph: unknown[] = [organization, website];
  if (route.schema) graph.push({ url, ...route.schema });
  if (route.crumbs.length) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [{ label: 'Home', href: '/' }, ...route.crumbs].map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: c.label,
        item: `${SITE_URL}${c.href}`,
      })),
    });
  }

  return [
    `<title>${esc(route.title)}</title>`,
    `<meta name="description" content="${esc(route.description)}" />`,
    route.hidden
      ? '<meta name="robots" content="noindex" />'
      : `<meta name="robots" content="index,follow,max-image-preview:large" />\n    <link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${company.brand}" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta property="og:title" content="${esc(route.title)}" />`,
    `<meta property="og:description" content="${esc(route.description)}" />`,
    route.hidden ? '' : `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(route.title)}" />`,
    `<meta name="twitter:description" content="${esc(route.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    jsonScript({ '@context': 'https://schema.org', '@graph': graph }),
  ]
    .filter(Boolean)
    .join('\n    ');
}

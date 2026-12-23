// Structured data helpers. Every page points at one business entity by @id, so
// search and AI engines read the whole site as one company.
import { SITE } from '~/utils/site';

export const BUSINESS_ID = `${SITE.url}/#business`;
export const SITE_ID = `${SITE.url}/#website`;
export const OWNER_ID = `${SITE.url}/#owner`;

// Service area (Bob, 2026-12-22: "all southtowns"). Hamlets and villages are
// listed too because people search by them (Derby, Angola, Lake View, Blasdell).
export const TOWNS = [
  'Hamburg', 'Orchard Park', 'West Seneca', 'East Aurora', 'Lackawanna', 'Blasdell',
  'Lake View', 'Derby', 'Angola', 'Evans', 'Eden', 'Boston', 'Elma', 'Colden',
  'Holland', 'North Collins', 'Springville',
];

const NY = { '@type': 'State', name: 'New York' };
const place = (name) => ({ '@type': 'Place', name: `${name}, NY`, containedInPlace: NY });

export const AREA_SERVED = [
  { '@type': 'City', name: 'Buffalo', containedInPlace: NY },
  ...TOWNS.map(place),
  { '@type': 'AdministrativeArea', name: 'Western New York' },
];

const abs = (p) => (p.startsWith('http') ? p : `${SITE.url}${p}`);

// crumbs: [{ name, path }] after Home
export const breadcrumbs = (crumbs) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [{ name: 'Home', path: '/' }, ...crumbs].map((c, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: c.name,
    item: abs(c.path),
  })),
});

export const service = ({ name, path, description, serviceType, image, towns }) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${abs(path)}#service`,
  name,
  serviceType,
  description,
  url: abs(path),
  ...(image ? { image: abs(image) } : {}),
  provider: { '@id': BUSINESS_ID },
  areaServed: towns ? towns.map(place) : AREA_SERVED,
});

// v: an entry from content/videos.js
export const videoObject = (v) => ({
  '@context': 'https://schema.org',
  '@type': 'VideoObject',
  name: v.title,
  description: v.description,
  thumbnailUrl: abs(v.poster),
  contentUrl: abs(v.src),
  uploadDate: v.uploaded,
  duration: `PT${v.seconds}S`,
  publisher: { '@id': BUSINESS_ID },
});

export const webPage = ({ type = 'WebPage', name, path, description, ...rest }) => ({
  '@context': 'https://schema.org',
  '@type': type,
  name,
  url: abs(path),
  description,
  inLanguage: SITE.locale,
  isPartOf: { '@id': SITE_ID },
  about: { '@id': BUSINESS_ID },
  ...rest,
});

// Call in <script setup>: useSchema([breadcrumbs(...), service(...)])
export const useSchema = (items) => {
  if (!SITE.launched) return;
  useHead({
    script: [].concat(items).map((s) => ({
      type: 'application/ld+json',
      innerHTML: JSON.stringify(s).replace(/</g, '\\u003c'),
    })),
  });
};

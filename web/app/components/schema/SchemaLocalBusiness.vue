<script setup>
// LocalBusiness schema for the whole site. Rendered only once SITE.launched is
// true (see layouts/default.vue). No street address: Bob has not said whether
// Duse wants it published, so only the service area is stated.
import { SITE, PROJECTS } from '~/utils/site';
import { AREA_SERVED, BUSINESS_ID, OWNER_ID } from '~/utils/schema';

const schema = {
  '@context': 'https://schema.org',
  '@type': 'HomeAndConstructionBusiness',
  '@id': BUSINESS_ID,
  name: SITE.name,
  url: SITE.url,
  telephone: '+1-716-570-4516',
  email: SITE.email,
  logo: `${SITE.url}/icons/web-app-manifest-512x512.png`,
  image: `${SITE.url}/assets/og/creative-woodworks.jpg`,
  founder: { '@type': 'Person', '@id': OWNER_ID, name: SITE.owner, url: `${SITE.url}/about` },
  description: SITE.description,
  areaServed: AREA_SERVED,
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Custom cabinets and carpentry',
    itemListElement: PROJECTS.map((p) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', '@id': `${SITE.url}/${p.slug}#service`, name: p.label, url: `${SITE.url}/${p.slug}` },
    })),
  },
  knowsAbout: ['Custom cabinets', 'Kitchen cabinet refacing', ...PROJECTS.map((p) => p.label)],
  sameAs: SITE.sameAs,
};

useHead({
  script: [{ type: 'application/ld+json', innerHTML: JSON.stringify(schema) }],
});
</script>

<template>
  <span hidden />
</template>

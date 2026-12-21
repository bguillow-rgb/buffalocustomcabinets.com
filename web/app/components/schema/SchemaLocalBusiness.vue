<script setup>
// LocalBusiness schema for the whole site. Rendered only once SITE.launched is
// true (see layouts/default.vue). No street address: the old site never
// published one, so only the service area is stated.
import { SITE, PROJECTS } from '~/utils/site';

const schema = {
  '@context': 'https://schema.org',
  '@type': 'HomeAndConstructionBusiness',
  name: SITE.name,
  url: SITE.url,
  telephone: '+1-716-570-4516',
  email: SITE.email,
  founder: { '@type': 'Person', name: SITE.owner },
  description: SITE.description,
  areaServed: [
    { '@type': 'City', name: 'Buffalo', containedInPlace: { '@type': 'State', name: 'New York' } },
    { '@type': 'AdministrativeArea', name: 'Western New York' },
  ],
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

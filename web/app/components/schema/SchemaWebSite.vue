<script setup>
import { SITE } from '~/utils/site';
import { BUSINESS_ID, SITE_ID } from '~/utils/schema';

const schema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': SITE_ID,
  name: SITE.name,
  url: SITE.url,
  inLanguage: SITE.locale,
  publisher: { '@id': BUSINESS_ID },
};

useHead({
  script: [{ type: 'application/ld+json', innerHTML: JSON.stringify(schema) }],
});
</script>

<template>
  <span hidden />
</template>

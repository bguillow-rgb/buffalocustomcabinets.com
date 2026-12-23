<script setup>
import { TOWN_PAGES } from '~/content/towns';
import { photoByFile } from '~/utils/articles';
import { SITE } from '~/utils/site';
import { breadcrumbs, useSchema, webPage } from '~/utils/schema';

definePageMeta({ wide: true, hero: true });

const description =
  'Custom kitchens, cabinet refacing and mudroom lockers in Buffalo and the Southtowns: Hamburg, Orchard Park, West Seneca, East Aurora, Derby and Angola.';

usePage({ seoTitle: 'Service Area: Buffalo & the Southtowns | Creative Woodworks', path: '/areas', description });

useSchema([
  webPage({
    type: 'CollectionPage',
    name: 'Where I work',
    path: '/areas',
    description,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: TOWN_PAGES.map((t, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: `${t.name}, NY`,
        url: `${SITE.url}/areas/${t.slug}`,
      })),
    },
  }),
  breadcrumbs([{ name: 'Where I work', path: '/areas' }]),
]);

const hero = photoByFile('2025_kitchen-wood-island');
const tiles = TOWN_PAGES.map((t) => {
  const p = photoByFile(t.hero);
  return { to: `/areas/${t.slug}`, image: p.src, alt: p.alt, title: t.label, text: t.card };
});
</script>

<template>
  <div>
    <PageHero
      eyebrow="Where I work"
      title="Buffalo and the Southtowns"
      :image="hero.src"
      :alt="hero.alt"
      :width="hero.w"
      :height="hero.h"
      :position="hero.heroPosition"
      size="sm"
    >
      <p>I build custom kitchens, mudroom lockers, built-ins and trim for homes in Buffalo, the Southtowns and the rest of Western New York.</p>
    </PageHero>

    <TileGallery eyebrow="Towns" title="Find your town" :items="tiles">
      <p>
        I also work in Lackawanna, Elma, Eden, Boston, Colden, Holland, North
        Collins and Springville. If your town isn't listed, call or text me at
        {{ SITE.phone }}.
      </p>
    </TileGallery>
  </div>
</template>

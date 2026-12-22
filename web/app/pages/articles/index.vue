<script setup>
import { ARTICLES } from '~/content/articles';
import { photoByFile, longDate } from '~/utils/articles';
import { photo } from '~/content/photos';
import { SITE } from '~/utils/site';
import { breadcrumbs, useSchema, webPage } from '~/utils/schema';

definePageMeta({ wide: true, hero: true });

usePage({
  seoTitle: 'Kitchen & Cabinet Planning Articles | Creative Woodworks',
  path: '/articles',
  description:
    'Planning advice from a Western New York cabinetmaker: kitchen remodels, custom versus stock cabinets and mudroom lockers.',
});

useSchema([
  webPage({
    type: 'CollectionPage',
    name: 'Articles',
    path: '/articles',
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: ARTICLES.map((a, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: a.seoTitle,
        url: `${SITE.url}/articles/${a.slug}`,
      })),
    },
  }),
  breadcrumbs([{ name: 'Articles', path: '/articles' }]),
]);

const hero = photo('about-hero');
const cards = ARTICLES.map((a) => ({ ...a, img: photoByFile(a.hero) }));
</script>

<template>
  <div>
    <PageHero
      eyebrow="Articles"
      title="Before you build"
      :image="hero.src"
      :alt="hero.alt"
      :width="hero.w"
      :height="hero.h"
      position="center 50%"
      size="sm"
    >
      <p>What to think about before a kitchen remodel, a set of mudroom lockers or any custom project in your home.</p>
    </PageHero>

    <section class="container contained">
      <ul class="article-list" v-reveal.children>
        <li v-for="a in cards" :key="a.slug">
          <NuxtLink :to="`/articles/${a.slug}`" class="card-link">
            <div class="frame">
              <img :src="a.img.src" :alt="a.img.alt" :width="a.img.w" :height="a.img.h" loading="lazy">
            </div>
            <p class="meta"><time :datetime="a.published">{{ longDate(a.published) }}</time></p>
            <h2>{{ a.seoTitle }}</h2>
            <p class="desc">{{ a.description }}</p>
          </NuxtLink>
        </li>
      </ul>
    </section>
  </div>
</template>

<style scoped lang="scss">
.article-list {
  display: grid;
  grid-template-columns: 1fr;
  gap: 3rem 2rem;
  margin: 0 0 5rem;
  padding: 0;
  list-style: none;

  @media (min-width: $md-min) { grid-template-columns: repeat(2, 1fr); }
  @media (min-width: $xl-min) { grid-template-columns: repeat(3, 1fr); }
}

.card-link {
  display: block;
  color: inherit;
  text-decoration: none;

  &:hover h2, &:focus-visible h2 { color: var(--accent); }
  &:hover img { transform: scale(1.03); }
}

.frame {
  aspect-ratio: 8 / 5;
  overflow: hidden;
  border-radius: $radius-tile;
  background: var(--bg-alt);
  margin-bottom: 1.25rem;

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 0;
    transition: transform 0.6s cubic-bezier(0.19, 1, 0.22, 1);
  }
}

.meta {
  @include type('caption');
  color: var(--fg-muted);
  margin: 0 0 0.5rem;
}

h2 {
  @include type('headline-reduced');
  margin: 0 0 0.75rem;
  transition: color 0.2s;
}

.desc { color: var(--fg-soft); margin: 0; }
</style>

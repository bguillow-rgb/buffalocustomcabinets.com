<script setup>
import { town } from '~/content/towns';
import { photoByFile } from '~/utils/articles';
import { SITE } from '~/utils/site';
import { breadcrumbs, service, useSchema } from '~/utils/schema';

definePageMeta({
  wide: true,
  hero: true,
  validate: (route) => Boolean(town(route.params.town)),
});

const route = useRoute();
const t = town(route.params.town);
const path = `/areas/${t.slug}`;
const hero = photoByFile(t.hero);
const photos = t.photos.map(photoByFile);

usePage({
  seoTitle: `Kitchen Remodels & Mudroom Lockers in ${t.label}, NY`,
  path,
  description: t.description,
});

useSchema([
  service({
    name: `Kitchen remodels and mudroom lockers in ${t.name}, NY`,
    serviceType: 'Kitchen remodeling, cabinet refacing and mudroom lockers',
    path,
    description: t.description,
    image: hero.src,
    towns: t.places,
  }),
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: t.faq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a.replace(/<[^>]+>/g, '') },
    })),
  },
  breadcrumbs([{ name: 'Where I work', path: '/areas' }, { name: `${t.name}, NY`, path }]),
]);
</script>

<template>
  <div>
    <PageHero
      :eyebrow="`${t.name}, NY`"
      :title="`Kitchens and mudroom lockers in ${t.name}`"
      :image="hero.src"
      :alt="hero.alt"
      :width="hero.w"
      :height="hero.h"
      :position="hero.heroPosition"
    >
      <p>{{ t.lede }}</p>
      <template #actions>
        <NuxtLink class="btn btn-primary" to="/contact">Free estimate</NuxtLink>
        <a class="btn btn-outline-light" :href="SITE.phoneHref"><i class="fa-solid fa-phone" aria-hidden="true" /> {{ SITE.phone }}</a>
      </template>
    </PageHero>

    <div class="page-body town">
      <section v-for="s in t.sections" :key="s.h" class="part" v-reveal.children>
        <h2>{{ s.h }}</h2>
        <p v-for="(para, i) in s.p" :key="i" v-html="para" />
      </section>
    </div>

    <SectionRule />

    <PhotoGrid eyebrow="My work" title="Kitchens, lockers and built-ins" :photos="photos">
      <p>These are from homes across Western New York. Tap any photo to see it full size.</p>
    </PhotoGrid>

    <SectionRule />

    <div class="page-body town">
      <section class="part" v-reveal.children>
        <h2>Common questions</h2>
        <div v-for="f in t.faq" :key="f.q" class="qa">
          <h3>{{ f.q }}</h3>
          <p v-html="f.a" />
        </div>
        <p class="source">Home ages on this page are from the U.S. Census Bureau, 2020-2024 American Community Survey.</p>
      </section>
    </div>

    <SectionRule />

    <TownLinks title="Nearby towns" :except="t.slug" />
  </div>
</template>

<style scoped lang="scss">
.town .part {
  max-width: 46rem;

  + .part {
    padding-top: 2rem;
    margin-top: 2rem;
    border-top: 1px solid $hairline;
  }

  h2 {
    @include type('headline-reduced');
    margin: 0 0 1rem;
  }

  p { color: var(--fg-soft); }

  :deep(a) { color: var(--accent); }
}

.qa {
  margin-top: 1.5rem;

  h3 {
    @include type('body');
    font-weight: 700;
    color: var(--fg);
    margin: 0 0 0.5rem;
  }
}

.source {
  @include type('body-reduced');
  margin-top: 2rem;
}

.actions i,
:deep(.actions i) { margin-right: 0.35em; }
</style>

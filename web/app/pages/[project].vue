<script setup>
import { PROJECT_PAGES } from '~/content/projects';
import { SITE, PROJECTS } from '~/utils/site';
import { breadcrumbs, service, useSchema, videoObject } from '~/utils/schema';

definePageMeta({
  wide: true,
  hero: true,
  // Only the six project slugs resolve here; anything else is a 404
  validate: (route) => Object.hasOwn(PROJECT_PAGES, route.params.project),
});

const route = useRoute();
const page = computed(() => PROJECT_PAGES[route.params.project]);

usePage({
  seoTitle: page.value.seoTitle,
  path: `/${page.value.slug}`,
  description: page.value.description,
  image: page.value.og,
});

const hero = computed(() => page.value.photos.find((p) => p.hero) || page.value.photos[0]);

useSchema([
  service({
    name: page.value.title,
    serviceType: page.value.slug === 'kitchens' ? 'Kitchen remodeling and cabinet refacing' : page.value.title,
    path: `/${page.value.slug}`,
    description: page.value.description,
    image: hero.value.src,
  }),
  breadcrumbs([{ name: page.value.label, path: `/${page.value.slug}` }]),
  ...page.value.videos.map(videoObject),
]);

// The other five projects, as a scroller at the bottom of the page
const more = computed(() =>
  PROJECTS.filter((p) => p.slug !== page.value.slug).map((p) => {
    const other = PROJECT_PAGES[p.slug];
    const cover = other.photos.find((x) => x.cover) || other.photos.find((x) => x.hero) || other.photos[0];
    return {
      to: `/${p.slug}`,
      image: cover?.src,
      alt: cover?.alt,
      position: cover?.position,
      title: other.title,
      text: other.lede.replace(/<[^>]+>/g, ''),
    };
  }).filter((t) => t.image),
);
</script>

<template>
  <div>
    <PageHero
      :eyebrow="page.eyebrow"
      :title="page.title"
      :image="hero.src"
      :alt="hero.alt"
      :width="hero.w"
      :height="hero.h"
      :position="hero.heroPosition || hero.position || 'center 50%'"
    >
      <p v-html="page.lede" />
      <template #actions>
        <NuxtLink class="btn btn-primary" to="/contact">Free estimate</NuxtLink>
        <a class="btn btn-outline-light" :href="SITE.phoneHref"><i class="fa-solid fa-phone" aria-hidden="true" /> {{ SITE.phone }}</a>
      </template>
    </PageHero>

    <div class="page-body project-copy">
      <p v-for="(para, i) in page.body" :key="i" v-html="para" />
    </div>

    <section v-if="page.sections" class="container contained">
      <ul class="facets" v-reveal.children>
        <li v-for="s in page.sections" :key="s.title">
          <p class="upper-tag">{{ s.title }}</p>
          <p class="facet-text">{{ s.text }}</p>
        </li>
      </ul>
    </section>

    <div v-if="page.faq" class="page-body faq-link">
      <NuxtLink class="cta" to="/kitchen-refacing-top-5-customer-questions">Kitchen refacing: your questions answered</NuxtLink>
    </div>

    <SectionRule />

    <PhotoGrid
      v-if="page.photos.length"
      eyebrow="My work"
      :title="`${page.title} photos`"
      :photos="page.photos"
    >
      <p>Every piece designed for one home and built in my shop. Tap any photo to see it full size.</p>
    </PhotoGrid>

    <SectionRule />

    <template v-if="page.videos.length">
      <VideoRow eyebrow="Videos" :title="`${page.title} videos`" :videos="page.videos">
        <p>Tap any video to see it larger.</p>
      </VideoRow>

      <SectionRule />
    </template>

    <TownLinks><p>{{ page.area }}</p></TownLinks>

    <SectionRule />

    <TileGallery eyebrow="More projects" title="See what else I build" :items="more" />
  </div>
</template>

<style scoped lang="scss">
.project-copy {
  :deep(p) {
    @include type('intro');
    font-weight: 500;
    color: var(--fg-soft);
    max-width: 46rem;
    margin-bottom: 1.5rem;

    b { color: #fff; font-weight: 600; }
  }
}

.actions i { margin-right: 0.35em; }

// Concerns / Design / Cost: three columns of copy, hairline above each
.facets {
  display: grid;
  grid-template-columns: 1fr;
  gap: 40px;
  margin: 3rem 0 0;
  padding: 0;
  list-style: none;

  @media (min-width: $lg-min) {
    grid-template-columns: repeat(3, 1fr);
    gap: 48px;
  }

  li {
    margin: 0;
    padding-top: 24px;
    border-top: 1px solid $hairline;
  }

  .facet-text {
    color: var(--fg-soft);
    margin: 0;
  }
}

.faq-link { margin-top: 2.5rem; }
</style>

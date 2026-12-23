<script setup>
import { SITE } from '~/utils/site';
import { photo, photoByFile } from '~/content/photos';
import { OWNER_ID, breadcrumbs, useSchema, webPage } from '~/utils/schema';

definePageMeta({ wide: true, hero: true });
usePage({
  seoTitle: 'About Bryan Dusenbury | Creative Woodworks, Buffalo NY',
  path: '/about',
  description:
    'Bryan Dusenbury of Creative Woodworks: custom cabinets, built-ins and finish carpentry for homes, lake cottages and summer homes across Western New York.',
});

useSchema([
  webPage({ type: 'AboutPage', name: 'About Creative Woodworks', path: '/about', mainEntity: { '@id': OWNER_ID } }),
  breadcrumbs([{ name: 'About', path: '/about' }]),
]);

const url = useUrl();
const hero = photoByFile('2023_desk-wall');
const band = photo('about-band');
const side = photo('about-side');
</script>

<template>
  <div>
    <PageHero
      eyebrow="About me"
      :title="`I'm ${SITE.owner.split(' ')[0]}.`"
      :image="hero.src"
      :alt="hero.alt"
      :width="hero.w"
      :height="hero.h"
      :position="hero.heroPosition"
    >
      Over the past 25 years I have created many amazing pieces for <b>local
      sports celebrities</b>, well-known business owners and homeowners looking
      to add a bit of themselves into their homes.
    </PageHero>

    <div class="page-body">
      <div class="row g-4 g-lg-5 align-items-center looking">
        <div class="col-12 col-lg-6">
          <p class="upper-tag">Creative Woodworks</p>
          <h2>Never the same piece twice</h2>
          <p>
            Custom woodwork is as much about design and creativity as it is
            craftsmanship. I have never created the same piece twice and take
            great pride in my designs and the solutions they provide, while
            <b>my craftsmanship speaks for itself</b>.
          </p>
          <p>
            Each customer gets dedicated attention and resources to ensure their
            vision is realized <b>on time and on budget</b>.
          </p>
        </div>
        <div class="col-12 col-lg-6">
          <img class="side" :src="url(side.src)" :alt="side.alt" :width="side.w" :height="side.h" :style="{ objectPosition: side.position }" loading="lazy" decoding="async">
        </div>
      </div>
    </div>

    <div class="container photo-band">
      <img :src="url(band.src)" :alt="band.alt" :width="band.w" :height="band.h" :style="{ objectPosition: band.position }" loading="lazy" decoding="async">
    </div>

    <div class="page-body">
      <div class="row g-4 g-lg-5 looking">
        <div class="col-12 col-lg-6">
          <p class="upper-tag">Where I work</p>
          <h2>Homes across Western New York</h2>
          <p>
            Summer homes, lake cottages and modern homes all increase in value
            and usefulness when custom carpentry is added.
          </p>
        </div>
        <div class="col-12 col-lg-6">
          <p class="upper-tag">How I work</p>
          <h2>It starts with you</h2>
          <p>
            Not quite sure about design? I have seen many solutions and can be a
            great help in planning and budgeting your next project. Be sure to
            look through the project galleries on this site for ideas and
            inspiration.
          </p>
          <NuxtLink class="cta" to="/contact">Call me for a quick meeting</NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.side {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  border-radius: $radius-tile;
}
</style>

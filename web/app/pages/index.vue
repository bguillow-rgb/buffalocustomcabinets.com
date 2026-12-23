<script setup>
import { SITE, PROJECTS } from '~/utils/site';
import { PROJECT_PAGES } from '~/content/projects';
import { HOME_VIDEOS } from '~/content/videos';
import { useSchema, videoObject } from '~/utils/schema';

definePageMeta({ wide: true, hero: true });
usePage({ seoTitle: 'Custom Cabinets in Buffalo, NY | Creative Woodworks', path: '' });

useSchema(HOME_VIDEOS.map(videoObject));

const url = useUrl();

// A photo from a project page's section of content/photos.js
const pagePhoto = (slug, name) => PROJECT_PAGES[slug].photos.find((x) => x.src === `/assets/photos/${name}.jpg`);

// Hero carousel: recent projects from Duse's album (2026-12-23), each labeled
// with and linking to its project page.
const slide = (slug, name, position) => ({ ...pagePhoto(slug, name), position, label: PROJECT_PAGES[slug].label, to: `/${slug}` });
const slides = [
  slide('kitchens', '2025_kitchen-wood-stone', 'center 40%'),
  slide('built-ins', '2025_fireplace-built-ins', 'center 35%'),
  slide('kitchens', '2022_kitchen-white-seating', 'center 45%'),
  slide('mudroom-lockers', '2023_lockers-green-front', 'center 30%'),
  slide('custom-trim', '2024_black-panel-fireplace', 'center 40%'),
  slide('built-ins', '2023_desk-wall', 'center 45%'),
  slide('kitchens', '2025_kitchen-wood-island', 'center 45%'),
];
const hero = slides[0];

// One tile per project page, in the old site's menu order. These covers are for
// the home page only; the project pages keep their own. The basement and railing
// photos are frames from Duse's videos (the album had no stills of either).
const covers = {
  kitchens: { ...pagePhoto('kitchens', '2022_kitchen-glass-uppers'), position: 'center 60%' },
  'mudroom-lockers': { ...pagePhoto('mudroom-lockers', '2023_lockers-green-side'), position: 'center 30%' },
  'built-ins': { ...pagePhoto('built-ins', '2025_arched-bookcase'), position: 'center 45%' },
  'custom-trim': { ...pagePhoto('custom-trim', '2024_wood-mantel'), position: 'center 60%' },
  basements: { src: '/assets/photos/2025_basement-bar.jpg', alt: 'Long basement bar with a stone top, glass shelves and wood cabinets' },
  railings: { src: '/assets/photos/2022_stair-railing.jpg', alt: 'Staircase with wood treads, white balusters and a wood handrail' },
};
const projects = PROJECTS.map((p) => {
  const page = PROJECT_PAGES[p.slug];
  const cover = covers[p.slug];
  return {
    to: `/${p.slug}`,
    image: cover.src,
    alt: cover.alt,
    position: cover.position,
    title: page.title,
    text: page.lede.replace(/<[^>]+>/g, ''),
  };
});

// The old home page's three feature cards
const paths = [
  {
    to: '/kitchen-refacing-top-5-customer-questions',
    icon: 'fa-solid fa-kitchen-set',
    title: 'Kitchen Cabinet Refacing',
    text: 'A custom look without the custom price tag. Most projects take 4 to 7 days, and you keep using your kitchen while I work.',
    more: 'Your questions answered',
  },
  {
    to: '/mudroom-lockers',
    icon: 'fa-solid fa-door-open',
    title: 'Mudroom Lockers',
    text: 'Add organization and character to your home, with room for every hat, coat, boot and glove a WNY winter brings.',
    more: 'See the lockers',
  },
  {
    to: '/custom-trim',
    icon: 'fa-solid fa-ruler-combined',
    title: 'Custom Trim',
    text: 'Hardwood trim adds value and appeal to any home. Crown molding, chair rail, railings and mantels.',
    more: 'See the trim work',
  },
  {
    to: '/contact',
    icon: 'fa-solid fa-pencil',
    title: 'Design Consultation',
    text: 'Not quite sure about design? I have seen many solutions and can be a great help in planning and budgeting your next project.',
    more: 'Request a consultation',
  },
];

const bento = [
  { ...pagePhoto('kitchens', '2021_kitchen-black-island'), position: 'center 60%' },
  pagePhoto('kitchens', '2022_kitchen-white-range'),
  pagePhoto('kitchens', '2021_kitchen-gray-island'),
];
const services = ['Cabinets', 'Mudroom lockers', 'Wine racks', 'Entertainment centers', 'Fireplace mantels', 'Bookshelves', 'Railing systems'];
</script>

<template>
  <div>
    <PageHero
      eyebrow="Custom cabinets in Buffalo and the Southtowns"
      welcome
      title="Creative Woodworks"
      :image="hero.src"
      :alt="hero.alt"
      :width="hero.w"
      :height="hero.h"
      :position="hero.position"
      :slides="slides"
    >
      Creative Woodworks takes great pride in the design and customization of
      <b>one-of-a-kind interior finishes</b>, from furniture pieces and trim to
      built-in finishes, <b>custom cabinets</b> and full remodels.
      <template #actions>
        <NuxtLink class="btn btn-primary" to="/contact">Free estimate</NuxtLink>
        <a class="btn btn-outline-light" :href="SITE.phoneHref"><i class="fa-solid fa-phone" aria-hidden="true" /> {{ SITE.phone }}</a>
      </template>
    </PageHero>

    <TileGallery eyebrow="Recent projects" title="Built for one home only" :items="projects">
      <p>
        Made from the finest materials, finished with great care, and designed to
        fit only your home, each project becomes <b>the focal point of the room</b>.
        Organize a child's playroom or transform your basement into a lounge
        complete with bar, wine rack and entertainment system, all custom built
        to your specifications.
      </p>
    </TileGallery>

    <SectionRule />

    <VideoRow eyebrow="Videos" title="See the work up close" :videos="HOME_VIDEOS">
      <p>Short clips from my shop and from job sites. Tap any video to see it larger.</p>
    </VideoRow>

    <SectionRule />

    <div class="page-body">
      <div class="row g-4 g-lg-5 align-items-center looking">
        <div class="col-12 col-lg-6">
          <p class="upper-tag">Kitchen cabinet refacing</p>
          <h2>A custom look without the custom price tag</h2>
          <p>
            I complete many kitchen remodels every year for customers throughout
            Western New York. But even more popular are kitchen refacing projects.
            If you are content with the way your kitchen works for your family,
            you can <b>eliminate roughly half of the expense</b> of a traditional remodel.
          </p>
          <p>
            Your kitchen stays in working order, and the entire project takes
            <b>days instead of weeks</b>.
          </p>
          <NuxtLink class="cta" to="/kitchens">See kitchen projects</NuxtLink>
        </div>
        <div class="col-12 col-lg-6 order-first order-lg-last">
          <div class="bento">
            <img class="tall" :src="url(bento[0].src)" :alt="bento[0].alt" :width="bento[0].w" :height="bento[0].h" :style="{ objectPosition: bento[0].position }" loading="lazy" decoding="async">
            <img :src="url(bento[1].src)" :alt="bento[1].alt" :width="bento[1].w" :height="bento[1].h" :style="{ objectPosition: bento[1].position }" loading="lazy" decoding="async">
            <img :src="url(bento[2].src)" :alt="bento[2].alt" :width="bento[2].w" :height="bento[2].h" :style="{ objectPosition: bento[2].position }" loading="lazy" decoding="async">
          </div>
        </div>
      </div>
    </div>

    <SectionRule />

    <PathGrid eyebrow="Where to start" title="What I build" :items="paths">
      <p>
        Our design process starts with the homeowner and includes a needs
        analysis, so your new finishes are functional, in line with your current
        and planned decor, and of course <b>one of a kind</b>.
      </p>
    </PathGrid>

    <div class="page-body">
      <ul class="services" v-reveal.children>
        <li v-for="s in services" :key="s">{{ s }}</li>
      </ul>
    </div>

    <SectionRule />

    <TownLinks>
      <p>I build kitchens, mudroom lockers, built-ins and trim for homes in Buffalo and across the Southtowns.</p>
    </TownLinks>
  </div>
</template>

<style scoped lang="scss">
.actions i,
:deep(.actions i) { margin-right: 0.35em; }

// The old site's service list, set as a row of quiet chips
.services {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin: -40px 0 0;
  padding: 0;
  list-style: none;

  li {
    @include type('body-reduced');
    margin: 0;
    padding: 8px 14px;
    border-radius: $radius-small;
    background: var(--bg-alt);
    color: var(--fg-soft);
    box-shadow: 0 0 0 1px $hairline;
  }
}
</style>

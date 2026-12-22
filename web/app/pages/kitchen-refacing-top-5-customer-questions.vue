<script setup>
import { breadcrumbs, useSchema } from '~/utils/schema';

// Duse's article from the old site (2016-2018), same URL as before.
// The original was titled "Top 5" but answered four questions; kept as he wrote it.
usePage({
  seoTitle: 'Kitchen Refacing Questions Answered | Creative Woodworks',
  path: '/kitchen-refacing-top-5-customer-questions',
  description:
    'What kitchen refacing is, how it is done, how long it takes and how long it lasts, answered by a Western New York cabinetmaker who does it every year.',
});

const faqs = [
  {
    q: 'What is kitchen refacing?',
    a: [
      'Kitchen refacing is a very popular alternative to traditional kitchen remodels. A kitchen refacing simply uses the existing cabinet structure in your home as a foundation for new doors, drawers and so on. I use 1/4\u2033 real wood to resurface pieces of the cabinet frame that may be visible.',
      'Think of it as a partial remodel with only the pieces that are seen by visitors to your home being replaced. By the way, these are the pieces that are typically worn in most kitchens anyway. Reports indicate that kitchen refacing has the highest payback of any home improvement.',
    ],
  },
  {
    q: 'How is kitchen refacing done?',
    a: [
      'First, I\u2019ll spend some time in your kitchen measuring every piece that needs to be refaced and your door and drawer openings. Next I build your 1/4\u2033 real wood strips, cabinet doors and dovetailed drawers in my wood shop. Perhaps some additional custom cabinet add-ons or a new island would be built next. Finally, a high-end conversion varnish resistant to water and cleaning chemicals is applied to complete the off-site work.',
      'When I arrive at your home I remove your old kitchen cabinet doors and drawer fronts. Next, I apply wood veneer to the existing cabinet frame in exposed areas so everything matches. Finally, solid wood doors and drawer fronts that I build in my custom woodshop are put on with new hardware of your selection.',
    ],
  },
  {
    q: 'How long does kitchen refacing take?',
    a: [
      'I can complete most projects in about 4 to 7 days. The best part is that you can still use your kitchen while I\u2019m working. I will not take apart the kitchen until the drawers and cabinet doors are complete, and much of the work is done in my custom workshop. This also eliminates a lot of the mess associated with traditional remodel projects. Most homeowners tolerate a kitchen refacing easily.',
    ],
  },
  {
    q: 'How long does it last?',
    a: [
      'Kitchens that have been refaced will generally double their useful life. So, if your kitchen cabinets lasted 15 years, you can likely expect at least another 15 years out of the refaced cabinets. New cabinets rarely experience this kind of longevity unless you are spending a great deal of money on custom cabinet work. Materials are just not what they used to be.',
    ],
  },
];

useSchema(breadcrumbs([
  { name: 'Kitchens', path: '/kitchens' },
  { name: 'Kitchen refacing questions', path: '/kitchen-refacing-top-5-customer-questions' },
]));

// FAQPage schema: editorial Q&A written by the site itself
useHead({
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a.join(' ') },
      })),
    }),
  }],
});
</script>

<template>
  <article class="faq">
    <header v-reveal.children>
      <p class="upper-tag">Additional information</p>
      <h1>Kitchen refacing: top customer questions</h1>
      <p class="lede">
        I do quite a few kitchen refacing jobs in Western New York each year and
        have the pleasure of meeting with many customers from all walks of life
        to share in their ideas and help them make decisions about their home
        improvement projects. Few projects result in more Q&amp;A than kitchen
        refacings, so here are the questions homeowners ask most, and the answers.
      </p>
    </header>

    <section v-for="f in faqs" :key="f.q" class="qa" v-reveal.children>
      <h2>{{ f.q }}</h2>
      <p v-for="(para, i) in f.a" :key="i">{{ para }}</p>
    </section>

    <p class="sign-off" v-reveal>
      I hope this information is helpful. Give me a call if you need more information.
    </p>
    <NuxtLink class="cta" to="/kitchens">See kitchen projects</NuxtLink>
  </article>
</template>

<style scoped lang="scss">
.faq {
  padding: 1rem 0 2rem;

  h1 { margin: 0 0 1.5rem; }

  .lede {
    @include type('intro');
    font-weight: 500;
    color: var(--fg-soft);
    margin-bottom: 3rem;
  }
}

.qa {
  padding-top: 2rem;
  margin-top: 2rem;
  border-top: 1px solid $hairline;

  h2 {
    @include type('headline-reduced');
    margin: 0 0 1rem;
  }

  p { color: var(--fg-soft); }
}

.sign-off {
  @include type('intro');
  font-weight: 500;
  margin-top: 3rem;
}
</style>

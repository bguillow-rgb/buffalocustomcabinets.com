<script setup>
import { ARTICLES, article } from '~/content/articles';
import { photoByFile, longDate } from '~/utils/articles';
import { SITE, PROJECTS } from '~/utils/site';
import { BUSINESS_ID, OWNER_ID } from '~/utils/schema';

definePageMeta({
  wide: true,
  hero: true,
  validate: (route) => Boolean(article(route.params.slug)),
});

const route = useRoute();
const a = computed(() => article(route.params.slug));
const hero = computed(() => photoByFile(a.value.hero));
const project = computed(() => PROJECTS.find((p) => p.slug === a.value.project));
const others = computed(() => ARTICLES.filter((x) => x.slug !== a.value.slug));
const path = `/articles/${a.value.slug}`;
const url = `${SITE.url}${path}`;

usePage({ seoTitle: a.value.seoTitle, path, description: a.value.description });

const text = (s) => s.replace(/<[^>]+>/g, '');

// Article + FAQPage + BreadcrumbList. Speakable points at the quick answer.
useHead({
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify([
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: a.value.seoTitle,
        description: a.value.description,
        image: `${SITE.url}${hero.value.src}`,
        datePublished: a.value.published,
        dateModified: a.value.published,
        inLanguage: 'en-US',
        mainEntityOfPage: url,
        author: { '@type': 'Person', '@id': OWNER_ID, name: SITE.owner, url: `${SITE.url}/about` },
        publisher: { '@type': 'HomeAndConstructionBusiness', '@id': BUSINESS_ID, name: SITE.name, url: SITE.url },
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.quick-answer'] },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: a.value.faq.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
          { '@type': 'ListItem', position: 2, name: 'Articles', item: `${SITE.url}/articles` },
          { '@type': 'ListItem', position: 3, name: a.value.seoTitle, item: url },
        ],
      },
    ]),
  }],
});
</script>

<template>
  <div>
    <PageHero
      eyebrow="Articles"
      :title="a.title"
      :image="hero.src"
      :alt="hero.alt"
      :width="hero.w"
      :height="hero.h"
      :position="hero.heroPosition"
    >
      <p class="byline">
        {{ SITE.owner }}, {{ SITE.name }} &middot;
        <time :datetime="a.published">{{ longDate(a.published) }}</time>
      </p>
    </PageHero>

    <article class="page-body article">
      <p class="quick-answer" v-reveal>{{ a.quick }}</p>

      <section v-for="s in a.sections" :key="s.h" class="part" v-reveal.children>
        <h2>{{ s.h }}</h2>
        <p v-for="(para, i) in s.p" :key="i" v-html="para" />
      </section>

      <section class="part faq" v-reveal.children>
        <h2>Common questions</h2>
        <div v-for="f in a.faq" :key="f.q" class="qa">
          <h3>{{ f.q }}</h3>
          <p>{{ f.a }}</p>
        </div>
      </section>

      <p class="sign-off" v-reveal>{{ a.end }}</p>
      <div class="actions">
        <NuxtLink class="btn btn-primary" to="/contact">Free estimate</NuxtLink>
        <NuxtLink v-if="project" class="btn btn-outline-light" :to="`/${project.slug}`">See {{ project.label.toLowerCase() }} projects</NuxtLink>
      </div>

      <nav class="more" aria-label="More articles">
        <p class="upper-tag">More articles</p>
        <ul>
          <li v-for="o in others" :key="o.slug">
            <NuxtLink :to="`/articles/${o.slug}`">{{ o.seoTitle }}</NuxtLink>
          </li>
        </ul>
      </nav>
    </article>
  </div>
</template>

<style scoped lang="scss">
.byline { margin: 0; }

.article {
  padding-bottom: 4rem;

  > * { max-width: 46rem; }
}

.quick-answer {
  @include type('intro');
  font-weight: 500;
  color: var(--fg);
  padding-left: 1.25rem;
  border-left: 3px solid var(--accent);
  margin: 0 0 1rem;
}

.part {
  padding-top: 2rem;
  margin-top: 2rem;
  border-top: 1px solid $hairline;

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

.sign-off {
  @include type('intro');
  font-weight: 500;
  margin-top: 3rem;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 1.5rem;
}

.more {
  margin-top: 4rem;
  padding-top: 2rem;
  border-top: 1px solid $hairline;

  ul { list-style: none; margin: 0; padding: 0; }
  li { margin: 0.5rem 0; }
  a { color: var(--fg); }
  a:hover { color: var(--accent); }
}
</style>

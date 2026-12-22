<script setup>
import { SITE } from '~/utils/site';
import { breadcrumbs, useSchema, webPage } from '~/utils/schema';

definePageMeta({ wide: true });
usePage({
  seoTitle: 'Free Estimates | Creative Woodworks, Buffalo & Southtowns',
  path: '/contact',
  description:
    'Free estimates for custom cabinets, kitchen refacing, mudroom lockers, built-ins and trim in Buffalo and Western New York. Call Bryan Dusenbury at 716-570-4516.',
});

useSchema([
  webPage({ type: 'ContactPage', name: 'Contact Creative Woodworks', path: '/contact' }),
  breadcrumbs([{ name: 'Contact', path: '/contact' }]),
]);

const ways = [
  { icon: 'fa-solid fa-phone', label: 'Call or text', text: SITE.phone, href: SITE.phoneHref },
  { icon: 'fa-solid fa-envelope', label: 'Email', text: SITE.email, href: `mailto:${SITE.email}` },
  { icon: 'fa-brands fa-facebook', label: 'Facebook', text: 'facebook.com/creativeww', href: SITE.facebook, external: true },
];
</script>

<template>
  <div class="contact">
    <header class="intro" v-reveal.children>
      <p class="upper-tag">Free estimates</p>
      <h1>Consult, design, build.</h1>
      <p class="lede">
        Our design process starts with the homeowner and includes a needs
        analysis to ensure your new finishes are functional, in line with your
        current and planned decor, and of course one of a kind.
      </p>
    </header>

    <ul class="ways" v-reveal.children>
      <li v-for="w in ways" :key="w.label">
        <span class="icon" aria-hidden="true"><i :class="w.icon" /></span>
        <span class="label">{{ w.label }}</span>
        <a :href="w.href" :target="w.external ? '_blank' : null" :rel="w.external ? 'noopener' : null">{{ w.text }}</a>
      </li>
    </ul>

    <p class="owner" v-reveal>Bryan Dusenbury, Creative Woodworks. Serving {{ SITE.area }}.</p>

    <div class="form-wrap" v-reveal>
      <ContactForm />
    </div>
  </div>
</template>

<style scoped lang="scss">
$column: 44rem;

.contact {
  padding: 2rem 0 $band-margin;

  @media (max-width: $sm-max) {
    padding: 0.5rem 0 $band-margin-mobile;
  }
}

.intro {
  max-width: $column;
  margin: 0 auto 48px;
  text-align: center;

  .upper-tag { margin-bottom: 0.75rem; }

  h1 { margin: 0 0 1.25rem; }

  .lede {
    @include type('intro');
    font-weight: 500;
    color: var(--fg-soft);
    max-width: 36rem;
    margin: 0 auto;
  }
}

.ways {
  max-width: $column;
  margin: 0 auto;
  padding: 0;
  list-style: none;
  border-top: 1px solid $hairline;

  li {
    display: flex;
    align-items: baseline;
    gap: 1rem;
    padding: 1.1rem 0;
    margin: 0;
    border-bottom: 1px solid $hairline;
  }

  .icon {
    flex: 0 0 28px;
    font-size: 18px;
    line-height: 1;
    text-align: center;
    color: var(--accent);
  }

  .label {
    @include type('body');
    flex: 0 0 8rem;
    color: var(--muted);
  }

  a {
    @include type('body');
    font-weight: 600;
    color: var(--fg);
    overflow-wrap: anywhere;
  }
}

.owner {
  @include type('body-reduced');
  max-width: $column;
  margin: 1.25rem auto 0;
  color: var(--muted);
}

.form-wrap {
  max-width: $column;
  margin: 56px auto 0;
}

@media (max-width: $sm-max) {
  .intro {
    text-align: left;
    margin-bottom: 40px;

    .lede { margin: 0; }
  }

  .ways .label { flex-basis: 5.5rem; }

  .form-wrap { margin-top: 40px; }
}
</style>

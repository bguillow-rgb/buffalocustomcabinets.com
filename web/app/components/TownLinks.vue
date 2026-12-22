<script setup>
// "Where I work" band: links to the town pages. Used on the home page, every
// project page and the town pages themselves (which leave out their own town).
import { TOWN_PAGES } from '~/content/towns';

const props = defineProps({
  title: { type: String, default: 'Buffalo and the Southtowns' },
  except: { type: String, default: '' },
});
const towns = computed(() => TOWN_PAGES.filter((t) => t.slug !== props.except));
</script>

<template>
  <section class="page-body town-links" v-reveal.children>
    <p class="upper-tag">Where I work</p>
    <h2>{{ title }}</h2>
    <div class="copy"><slot /></div>
    <ul>
      <li v-for="t in towns" :key="t.slug"><NuxtLink :to="`/areas/${t.slug}`">{{ t.label }}</NuxtLink></li>
      <li><NuxtLink to="/areas">All areas</NuxtLink></li>
    </ul>
  </section>
</template>

<style scoped lang="scss">
h2 { margin: 0 0 1.5rem; }

.copy { max-width: 46rem; color: var(--fg-soft); }

ul {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin: 24px 0 0;
  padding: 0;
  list-style: none;
}

li { margin: 0; }

a {
  @include type('body-reduced');
  display: block;
  padding: 10px 16px;
  border-radius: $radius-small;
  background: var(--bg-alt);
  color: var(--fg);
  text-decoration: none;
  box-shadow: 0 0 0 1px $hairline;

  &:hover { color: var(--accent); }
}
</style>

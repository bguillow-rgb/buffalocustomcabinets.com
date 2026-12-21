<template>
  <NuxtLink class="brand-mark" to="/" :title="SITE.name" :aria-label="`${SITE.name}, home`">
    <span class="top" aria-hidden="true">Creative</span>
    <span class="bottom" aria-hidden="true">Woodworks</span>
  </NuxtLink>
</template>

<script setup>
import { SITE } from '~/utils/site';
</script>

<style scoped lang="scss">
// The wordmark (Bob's pick, option B, 2026-12-21): a small tracked amber
// "CREATIVE" stacked over an extra-bold "Woodworks". The box is 34px tall so
// it centers in the 40px header bar.
.brand-mark {
  display: inline-flex;
  flex-direction: column;
  justify-content: center;
  height: 34px;
  font-family: $font-display;
  line-height: 1;
  color: #fff;
  text-decoration: none;
  white-space: nowrap;

  &:hover { color: #fff; text-decoration: none; }

  .top {
    color: var(--accent);
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.28em;
    text-transform: uppercase;
  }

  .bottom {
    margin-top: 3px;
    font-size: 21px;
    font-weight: 800;
    letter-spacing: -0.02em;
  }
}
</style>

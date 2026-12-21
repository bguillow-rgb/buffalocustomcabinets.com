<script setup>
// Prerendered to 404.html, which GitHub Pages serves for unknown URLs.
// app/error.vue covers client-side navigation errors.
usePage({ title: 'Page not found', noindex: true });
</script>

<template>
  <div>
    <h1>Page not found</h1>
    <p>That page isn't here anymore. <NuxtLink to="/">Back to the homepage</NuxtLink>, or call 716-570-4516.</p>
  </div>
</template>

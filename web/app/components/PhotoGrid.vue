<template>
  <section class="container contained photo-grid">
    <div v-if="eyebrow || title || $slots.default" class="intro" v-reveal.children>
      <p v-if="eyebrow" class="upper-tag">{{ eyebrow }}</p>
      <h2 v-if="title">{{ title }}</h2>
      <div v-if="$slots.default" class="lede-copy"><slot /></div>
    </div>

    <ul class="grid" v-reveal.children>
      <li v-for="(photo, i) in photos" :key="photo.src" :class="{ wide: photo.wide }">
        <button type="button" class="frame" :aria-label="`Open photo: ${photo.alt}`" @click="open(i)">
          <img
            :src="url(photo.src)"
            :alt="photo.alt"
            :width="photo.w || undefined"
            :height="photo.h || undefined"
            :style="{ objectPosition: photo.position || 'center' }"
            loading="lazy"
            decoding="async"
          >
        </button>
      </li>
    </ul>

    <dialog ref="dialog" class="lightbox" aria-label="Photo viewer" @close="current = -1" @click.self="close">
      <template v-if="current >= 0">
        <img :src="url(photos[current].src)" :alt="photos[current].alt">
        <p class="count">{{ current + 1 }} / {{ photos.length }}</p>
      </template>
      <button type="button" class="nav prev" aria-label="Previous photo" @click="step(-1)">
        <i class="fa-solid fa-chevron-left" aria-hidden="true" />
      </button>
      <button type="button" class="nav next" aria-label="Next photo" @click="step(1)">
        <i class="fa-solid fa-chevron-right" aria-hidden="true" />
      </button>
      <button type="button" class="nav shut" aria-label="Close" @click="close">
        <i class="fa-solid fa-xmark" aria-hidden="true" />
      </button>
    </dialog>
  </section>
</template>

<script setup>
// A project gallery: a tight grid of rounded photos; any photo opens a
// full-screen viewer with previous/next (arrow keys work too).
const props = defineProps({
  eyebrow: { type: String, default: '' },
  title: { type: String, default: '' },
  // [{ src, alt, w, h, position, wide }]
  photos: { type: Array, required: true },
});

const url = useUrl();
const dialog = ref(null);
const current = ref(-1);

function open(i) {
  current.value = i;
  dialog.value?.showModal();
}
function close() {
  dialog.value?.close();
}
function step(dir) {
  const n = props.photos.length;
  current.value = (current.value + dir + n) % n;
}
function onKey(e) {
  if (current.value < 0) return;
  if (e.key === 'ArrowRight') step(1);
  if (e.key === 'ArrowLeft') step(-1);
}
onMounted(() => window.addEventListener('keydown', onKey));
onBeforeUnmount(() => window.removeEventListener('keydown', onKey));
</script>

<style scoped lang="scss">
$gap: 12px;

.photo-grid {
  margin-bottom: $band-margin;

  @media (max-width: $sm-max) {
    margin-bottom: $band-margin-mobile;
  }
}

.intro {
  max-width: 48rem;
  margin-bottom: 48px;

  h2 { margin: 0 0 1.5rem; }
}

.lede-copy :deep(p) {
  @include type('intro');
  font-weight: 500;
  color: var(--fg-soft);
  margin: 0 0 1.5rem;

  &:last-child { margin-bottom: 0; }

  b, strong { color: #fff; font-weight: 600; }
}

.grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  grid-auto-flow: dense;
  gap: $gap;
  margin: 0;
  padding: 0;
  list-style: none;

  @media (min-width: $md-min) {
    grid-template-columns: repeat(3, 1fr);
  }

  @media (min-width: $xl-min) {
    grid-template-columns: repeat(4, 1fr);
  }
}

li {
  margin: 0;
  min-width: 0;

  &.wide { grid-column: span 2; }
}

.frame {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 5;
  padding: 0;
  border: 0;
  overflow: hidden;
  border-radius: $radius-tile;
  background: var(--bg-alt);
  box-shadow: 0 0 0 1px $hairline;
  cursor: zoom-in;

  li.wide > & { aspect-ratio: 8 / 5; }

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 0;
    transition: transform 0.6s cubic-bezier(0.19, 1, 0.22, 1);
  }

  &:hover img { transform: scale(1.03); }
  &:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
}

.lightbox {
  width: 100vw;
  max-width: 100vw;
  height: 100vh;
  max-height: 100vh;
  height: 100dvh;
  max-height: 100dvh;
  margin: 0;
  padding: 56px 72px;
  border: 0;
  background: rgba(10, 11, 13, 0.96);
  color: var(--fg);

  &::backdrop { background: rgba(0, 0, 0, 0.6); }

  &[open] {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }

  img {
    max-width: 100%;
    max-height: calc(100% - 32px);
    object-fit: contain;
    border-radius: $radius-image;
  }

  @media (max-width: $sm-max) {
    padding: 56px 12px 72px;
  }
}

.count {
  @include type('caption');
  margin: 12px 0 0;
  color: var(--muted);
}

.nav {
  position: absolute;
  width: 44px;
  height: 44px;
  border: 0;
  border-radius: 50%;
  background: var(--bg-alt);
  color: var(--fg);
  box-shadow: 0 0 0 1px $hairline;
  cursor: pointer;

  &:hover { background: var(--surface); }
  &:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
}

.prev { left: 16px; top: 50%; transform: translateY(-50%); }
.next { right: 16px; top: 50%; transform: translateY(-50%); }
.shut { right: 16px; top: 16px; }

@media (max-width: $sm-max) {
  .prev, .next { top: auto; bottom: 16px; transform: none; }
}
</style>

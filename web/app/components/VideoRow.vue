<template>
  <section v-if="videos.length" class="container contained video-row">
    <div class="intro" v-reveal.children>
      <p v-if="eyebrow" class="upper-tag">{{ eyebrow }}</p>
      <h2 v-if="title">{{ title }}</h2>
      <div v-if="$slots.default" class="lede-copy"><slot /></div>
    </div>

    <ul ref="scroller" class="scroller" @scroll.passive="update">
      <li v-for="(v, i) in videos" :key="v.src" class="clip">
        <button type="button" class="frame" :aria-label="`Play video: ${v.title}`" @click="open(i)">
          <video
            :ref="(el) => (clips[i] = el)"
            :poster="url(v.poster)"
            :width="v.w"
            :height="v.h"
            muted
            loop
            playsinline
            disablepictureinpicture
            preload="none"
            tabindex="-1"
            aria-hidden="true"
          >
            <source :src="url(v.src)" type="video/mp4">
          </video>
          <i class="fa-solid fa-play badge" aria-hidden="true" />
        </button>
        <p class="caption">{{ v.title }}</p>
      </li>
    </ul>

    <div v-show="overflows" class="controls">
      <button type="button" class="paddle" :disabled="atStart" aria-label="Previous videos" @click="step(-1)">
        <i class="fa-solid fa-chevron-left" aria-hidden="true" />
      </button>
      <button type="button" class="paddle" :disabled="atEnd" aria-label="More videos" @click="step(1)">
        <i class="fa-solid fa-chevron-right" aria-hidden="true" />
      </button>
    </div>

    <dialog ref="dialog" class="player" aria-label="Video player" @close="closed" @click.self="close">
      <template v-if="current >= 0">
        <video :key="videos[current].src" :src="url(videos[current].src)" :poster="url(videos[current].poster)" controls autoplay muted loop playsinline />
        <p class="caption">{{ videos[current].title }}</p>
      </template>
      <button type="button" class="paddle shut" aria-label="Close" @click="close">
        <i class="fa-solid fa-xmark" aria-hidden="true" />
      </button>
    </dialog>
  </section>
</template>

<script setup>
// A swipeable row of Duse's vertical phone clips. A clip only downloads and
// plays (silently) while it is on screen; tapping one opens it large. Visitors
// who ask for reduced motion get the still image until they tap.
const props = defineProps({
  eyebrow: { type: String, default: '' },
  title: { type: String, default: '' },
  // [{ src, poster, title, w, h }] from content/videos.js
  videos: { type: Array, required: true },
});

const url = useUrl();
const scroller = ref(null);
const dialog = ref(null);
const clips = [];
const current = ref(-1);
const atStart = ref(true);
const atEnd = ref(false);
const overflows = ref(false);
let watcher;

function update() {
  const el = scroller.value;
  if (!el) return;
  overflows.value = el.scrollWidth > el.clientWidth + 2;
  atStart.value = el.scrollLeft <= 2;
  atEnd.value = el.scrollLeft + el.clientWidth >= el.scrollWidth - 2;
}

function step(dir) {
  const el = scroller.value;
  const first = el?.querySelector('.clip');
  if (!first) return;
  el.scrollBy({ left: dir * (first.getBoundingClientRect().width + 16) * 2, behavior: 'smooth' });
}

function open(i) {
  current.value = i;
  clips.forEach((c) => c?.pause());
  dialog.value?.showModal();
}
function close() {
  dialog.value?.close();
}
// Escape, the button and a tap outside all end here. Observing a clip again
// makes the browser report it, so the ones on screen start playing again.
function closed() {
  current.value = -1;
  clips.forEach((c) => {
    if (!c || !watcher) return;
    watcher.unobserve(c);
    watcher.observe(c);
  });
}

onMounted(() => {
  update();
  window.addEventListener('resize', update, { passive: true });
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  watcher = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting && current.value < 0) {
        // Vue sets `muted` as an attribute only; browsers need the property to autoplay
        target.muted = true;
        target.play().catch(() => {});
      } else {
        target.pause();
      }
    }
  }, { threshold: 0.6 });
  clips.forEach((c) => c && watcher.observe(c));
});
onBeforeUnmount(() => {
  watcher?.disconnect();
  window.removeEventListener('resize', update);
});
</script>

<style scoped lang="scss">
$gap: 16px;

.video-row {
  margin-bottom: $band-margin;

  @media (max-width: $sm-max) { margin-bottom: $band-margin-mobile; }
}

.intro {
  max-width: 48rem;
  margin-bottom: 48px;

  h2 { margin: 0 0 1.5rem; }
}

.upper-tag {
  @include type('body-reduced');
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0;
  color: var(--accent);
  margin: 0 0 0.75rem;
}

.lede-copy :deep(p) {
  @include type('intro');
  font-weight: 500;
  color: var(--fg-soft);
  margin: 0;

  b, strong { color: #fff; font-weight: 600; }
}

// Starts on the content edge and runs off the right of the screen, like the
// project tiles
.scroller {
  display: flex;
  gap: $gap;
  width: calc(100% + (50vw - 50%));
  margin: 0 calc(50% - 50vw) 0 0;
  padding: 1px calc(50vw - 50%) 0 1px;
  list-style: none;
  overflow-x: auto;
  overscroll-behavior-x: contain;
  scroll-snap-type: x proximity;
  scrollbar-width: none;

  &::-webkit-scrollbar { display: none; }
}

.clip {
  flex: 0 0 auto;
  width: 250px;
  margin: 0;
  scroll-snap-align: start;

  @media (max-width: $sm-max) { width: 58vw; }
}

.frame {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 9 / 16;
  padding: 0;
  border: 0;
  overflow: hidden;
  border-radius: $radius-tile;
  background: var(--bg-alt);
  box-shadow: 0 0 0 1px $hairline;
  cursor: pointer;

  video {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    pointer-events: none;
  }

  &:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
}

.badge {
  position: absolute;
  right: 12px;
  bottom: 12px;
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: rgba(10, 11, 13, 0.6);
  color: #fff;
  font-size: 13px;
}

.caption {
  @include type('body-reduced');
  margin: 0.75rem 0 0;
  color: var(--fg-soft);
}

.controls {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 24px;
}

.paddle {
  width: 44px;
  height: 44px;
  border: 0;
  border-radius: 50%;
  background: var(--bg-alt);
  color: var(--fg);
  box-shadow: 0 0 0 1px $hairline;
  font-size: 14px;
  cursor: pointer;

  &:hover:not(:disabled) { background: var(--surface); }
  &:disabled { opacity: 0.35; cursor: default; }
  &:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
}

.player {
  width: 100vw;
  max-width: 100vw;
  height: 100dvh;
  max-height: 100dvh;
  margin: 0;
  padding: 56px 16px 24px;
  border: 0;
  background: rgba(10, 11, 13, 0.96);
  color: var(--fg);

  &[open] {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }

  video {
    max-width: 100%;
    min-height: 0;
    max-height: calc(100% - 48px);
    border-radius: $radius-image;
  }
}

.shut { position: absolute; right: 16px; top: 16px; }
</style>

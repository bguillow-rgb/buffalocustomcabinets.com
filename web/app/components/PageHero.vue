<template>
  <section class="container" :class="{ tuck, 'has-rule': rule }">
    <div
      class="hero"
      :class="[`hero-${size}`, { 'hero-welcome': welcome, 'hero-fade': fade }]"
      @touchstart.passive="onTouchStart"
      @touchend.passive="onTouchEnd"
    >
      <div class="photo-wrap" :class="{ 'is-carousel': hasSlides }">
        <template v-if="hasSlides">
          <img
            v-for="(s, i) in slides"
            :key="s.src"
            class="photo slide"
            :class="slideClass(i)"
            :src="i === 0 || loadRest ? url(s.src) : undefined"
            :alt="i === current ? s.alt : ''"
            :aria-hidden="i === current ? undefined : 'true'"
            :width="s.w || undefined"
            :height="s.h || undefined"
            :loading="i === 0 ? 'eager' : 'lazy'"
            :fetchpriority="i === 0 ? 'high' : undefined"
            :style="{ objectPosition: s.position || 'center 50%' }"
          >
        </template>
        <img
          v-else
          class="photo"
          :src="url(image)"
          :alt="alt"
          :width="width || undefined"
          :height="height || undefined"
          loading="eager"
          fetchpriority="high"
          :style="{ objectPosition: crop }"
        >
      </div>
      <div class="dots" :style="{ backgroundImage: `url(${url('/assets/dot-matrix.png')})` }" aria-hidden="true" />
      <div class="shade" aria-hidden="true" />

      <div class="body" v-reveal.children>
        <slot name="top" />
        <p v-if="eyebrow || $slots.eyebrow" class="eyebrow">
          <slot name="eyebrow">{{ eyebrow }}</slot>
        </p>
        <h1 :class="welcome ? 'typography-welcome-headline' : null">
          <slot name="title">{{ title }}</slot>
        </h1>
        <div v-if="$slots.default" class="lede">
          <slot />
        </div>
        <div v-if="$slots.actions" class="actions">
          <slot name="actions" />
        </div>
      </div>

      <div
        v-if="hasSlides"
        class="carousel-controls"
        role="group"
        aria-roledescription="carousel"
        aria-label="Project photos"
        @mouseenter="hovering = true"
        @mouseleave="hovering = false"
        @focusin="hovering = true"
        @focusout="hovering = false"
      >
        <NuxtLink v-if="slides[current].to" class="slide-label" :to="slides[current].to">
          {{ slides[current].label }} <i class="fa-solid fa-arrow-right" aria-hidden="true" />
        </NuxtLink>
        <div class="slide-dots">
          <button
            v-for="(s, i) in slides"
            :key="s.src"
            type="button"
            class="slide-dot"
            :class="{ active: i === current }"
            :aria-label="`Show photo ${i + 1} of ${slides.length}: ${s.label || s.alt}`"
            :aria-current="i === current ? 'true' : undefined"
            @click="go(i)"
          />
        </div>
        <div class="slide-arrows">
          <button type="button" class="slide-arrow" aria-label="Previous photo" @click="step(-1)">
            <i class="fa-solid fa-chevron-left" aria-hidden="true" />
          </button>
          <button type="button" class="slide-arrow" aria-label="Next photo" @click="step(1)">
            <i class="fa-solid fa-chevron-right" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  </section>
  <SectionRule v-if="rule" />
</template>

<script setup>
const props = defineProps({
  title: { type: String, default: '' },
  eyebrow: { type: String, default: '' },
  // Root-relative path under /public, e.g. /assets/photos/2018_01_img_0614.jpg
  image: { type: String, required: true },
  alt: { type: String, default: '' },
  width: { type: [Number, String], default: '' },
  height: { type: [Number, String], default: '' },
  // CSS object-position for the crop
  position: { type: String, default: 'center 40%' },
  // A point across the image (e.g. "33.333%") that stays at the hero's
  // horizontal centre however tall the crop gets, so a subject off to one
  // side isn't lost on phones. Overrides the horizontal half of `position`;
  // needs width/height for the image's aspect ratio.
  focus: { type: String, default: '' },
  // 'lg' | 'sm'
  size: { type: String, default: 'lg' },
  // Home page: the largest headline style
  welcome: { type: Boolean, default: false },
  // Pull up under the floating header so the bar sits over the image
  tuck: { type: Boolean, default: true },
  // Dissolve the photo into the page background instead of a hard rounded edge
  fade: { type: Boolean, default: true },
  // Hairline rule under the hero, like every other section break
  rule: { type: Boolean, default: true },
  // Optional carousel: [{ src, alt, w, h, position, label, to }]. When given,
  // the photos slide in from the side every `interval` ms, with arrows, dots
  // and a label linking to the slide's project. `image` stays required as
  // the fallback and should match slides[0].
  slides: { type: Array, default: () => [] },
  interval: { type: Number, default: 6000 },
});

const url = useUrl();

// Carousel state. Slides sit off to one side; the active one is at 0 and the
// one it replaced exits to the other side. Only those two animate, so the
// rest can jump sides without being seen when the direction changes.
const hasSlides = computed(() => props.slides.length > 1);
const current = ref(0);
const previous = ref(-1);
const dir = ref(1);
const hovering = ref(false);
const loadRest = ref(false);
let timer = null;
let reduceMotion = false;

function slideClass(i) {
  if (i === current.value) return 'is-active';
  if (i === previous.value) return dir.value > 0 ? 'is-leaving-left' : 'is-leaving-right';
  return dir.value > 0 ? 'is-waiting-right' : 'is-waiting-left';
}

async function go(i, direction) {
  const n = props.slides.length;
  const next = ((i % n) + n) % n;
  if (next === current.value) return;
  const d = direction || (next > current.value ? 1 : -1);
  if (d !== dir.value) {
    // Park the waiting slides on the entering side first, without animating
    dir.value = d;
    previous.value = -1;
    await nextTick();
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  }
  previous.value = current.value;
  current.value = next;
  restart();
}

function step(d) {
  go(current.value + d, d);
}

function restart() {
  clearInterval(timer);
  if (reduceMotion || !hasSlides.value) return;
  timer = setInterval(() => {
    if (!hovering.value && !document.hidden) step(1);
  }, props.interval);
}

// Swipe on phones: a mostly horizontal drag of 40px or more changes slide
let touchX = 0;
let touchY = 0;
function onTouchStart(e) {
  touchX = e.changedTouches[0].clientX;
  touchY = e.changedTouches[0].clientY;
}
function onTouchEnd(e) {
  if (!hasSlides.value) return;
  const dx = e.changedTouches[0].clientX - touchX;
  const dy = e.changedTouches[0].clientY - touchY;
  if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1);
}

onMounted(() => {
  if (!hasSlides.value) return;
  reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // The first photo loads with the page; the rest once it has settled
  setTimeout(() => { loadRest.value = true; }, 1200);
  restart();
});

onBeforeUnmount(() => clearInterval(timer));

// object-position maps a point of the image onto the same point of the box,
// so to hold an image point at the centre we start from 50% and shift by
// the image's rendered width times (50% - point). The photo wrapper is a
// size container, so the rendered width is the box height times the image's
// aspect ratio while the crop is height-bound; the clamp keeps the image
// covering the box once it is width-bound instead.
const crop = computed(() => {
  if (!props.focus) return props.position;
  const point = parseFloat(props.focus) / 100;
  const ratio = props.width && props.height ? Number(props.width) / Number(props.height) : 1.5;
  const shift = (ratio * (0.5 - point)).toFixed(4);
  const y = props.position.trim().split(/\s+/)[1] || 'center';
  return `clamp(100%, calc(50% + 100cqh * ${shift}), 0%) ${y}`;
});
</script>

<style scoped lang="scss">
.tuck {
  margin-top: -$header-height;

  .hero {
    padding-top: $header-height;
  }

  @media (max-width: $header-mobile-max) {
    margin-top: -$header-height-mobile;

    .hero {
      padding-top: $header-height-mobile;
    }
  }
}

// The copy is anchored bottom-left: the hero has a minimum height and the
// body is pushed to the bottom of it.
.hero {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  min-height: clamp(420px, 72vh, 760px);
  border-radius: $radius-hero;
  margin-bottom: 3rem;
  background: var(--bg-alt);
  color: var(--fg);
}

.hero-lg {
  min-height: clamp(480px, 84vh, 840px);
}

// The section is a size container, so its margins don't collapse with the
// rule's; when a rule follows, the rule's margin alone sets the gap
.has-rule .hero {
  margin-bottom: 0;
}

// Faded variant: the photo and texture dissolve into the page background at
// the bottom edge; the sides and top keep the rounded card edge.
.hero-fade {
  border-radius: $radius-hero $radius-hero 0 0;
  background: transparent;

  // Only the bottom quarter dissolves; the hero keeps its full height
  .photo,
  .dots {
    -webkit-mask-image: linear-gradient(to bottom, #000 72%, transparent 100%);
    mask-image: linear-gradient(to bottom, #000 72%, transparent 100%);
  }

  .shade {
    background: linear-gradient(to top, var(--bg) 0%, rgba(0, 0, 0, 0.75) 22%, rgba(0, 0, 0, 0.4) 45%, rgba(0, 0, 0, 0) 75%);
  }
}

// The wrapper is a size container so the crop can be expressed in the
// hero's height (see `focus`)
.photo-wrap {
  position: absolute;
  inset: 0;
  z-index: -3;
  container-type: size;
}

.photo {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 0;
}

// Carousel slides: stacked, each one parked off to a side until it slides
// in. A slow zoom on the active photo keeps the hero moving between slides.
.is-carousel .slide {
  position: absolute;
  inset: 0;
  transform: translateX(100%);
  transition: none;
}

.is-carousel .slide.is-waiting-left { transform: translateX(-100%); }

.is-carousel .slide.is-active {
  transform: translateX(0);
  transition: transform 0.9s cubic-bezier(0.65, 0, 0.35, 1);
  animation: hero-drift 9s ease-out both;
}

.is-carousel .slide.is-leaving-left,
.is-carousel .slide.is-leaving-right {
  transition: transform 0.9s cubic-bezier(0.65, 0, 0.35, 1);
}

.is-carousel .slide.is-leaving-left { transform: translateX(-100%); }
.is-carousel .slide.is-leaving-right { transform: translateX(100%); }

@keyframes hero-drift {
  from { scale: 1; }
  to { scale: 1.06; }
}

// Arrows, dots and the project label, bottom right, level with the copy's
// bottom edge
.carousel-controls {
  position: absolute;
  right: $header-inset-mobile + $bar-padding-mobile;
  bottom: 48px;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 1rem;

  @media (min-width: $lg-min) {
    bottom: 72px;
  }

  @media (min-width: $header-desktop-min) {
    right: max(24px, calc((100cqw - #{$contained-max-width - $grid-gutter-width}) / 2));
  }

  // Phones: the copy fills the bottom, so the controls go to the top right
  // under the bar
  @media (max-width: $sm-max) {
    top: $header-height-mobile + 16px;
    bottom: auto;
    gap: 0.5rem;

    .slide-label,
    .slide-dots {
      display: none;
    }
  }
}

.slide-label {
  @include type('body-reduced');
  font-weight: 600;
  color: #fff;
  text-decoration: none;
  white-space: nowrap;

  i {
    font-size: 0.8em;
    margin-left: 0.25rem;
    color: var(--accent);
    transition: transform 0.2s ease;
  }

  &:hover {
    color: #fff;

    i { transform: translateX(3px); }
  }
}

.slide-dots {
  display: flex;
  gap: 6px;
}

.slide-dot {
  width: 8px;
  height: 8px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.4);
  transition: width 0.3s ease, background-color 0.3s ease;

  &:hover { background: rgba(255, 255, 255, 0.75); }

  &.active {
    width: 22px;
    background: var(--accent);
  }
}

.slide-arrows {
  display: flex;
  gap: 0.5rem;
}

.slide-arrow {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  padding: 0;
  border: 1px solid rgba(255, 255, 255, 0.35);
  border-radius: 999px;
  background: rgba(18, 20, 23, 0.45);
  color: #fff;
  font-size: 14px;
  transition: background-color 0.2s ease, border-color 0.2s ease;

  &:hover {
    background: var(--accent);
    border-color: var(--accent);
  }

  &:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .is-carousel .slide.is-active,
  .is-carousel .slide.is-leaving-left,
  .is-carousel .slide.is-leaving-right {
    transition: none;
    animation: none;
  }
}

// Dot-matrix texture over the photo, under the gradient
.dots {
  position: absolute;
  inset: 0;
  z-index: -2;
  background-repeat: repeat;
  background-position: center;
  background-size: 10px 10px;
  opacity: 0.3;
}

.shade {
  position: absolute;
  inset: 0;
  z-index: -1;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.92) 0%, rgba(0, 0, 0, 0.55) 40%, rgba(0, 0, 0, 0) 75%);
}

// The section is a size container so the copy inset can be derived from the
// hero's actual width (see .body)
.container {
  container-type: inline-size;
}

// Copy sits lower-left; the top padding only keeps it clear of the bar.
// The horizontal inset is half the difference between the hero and the
// contained column, so the copy's left edge matches the body text at every
// viewport: 90.5px when the hero is capped, shrinking to 0 as it narrows.
.body {
  position: relative;
  // Phones: copy sits on the bar's contents (inset + bar padding)
  padding: (140px - $header-height-mobile) ($header-inset-mobile + $bar-padding-mobile) 48px;

  // Tablets and small desktops keep the desktop vertical rhythm with the
  // compact 24px inset
  @media (min-width: $lg-min) {
    padding-block: (200px - $header-height) 72px;
  }

  // Capped container: the inset is derived from the hero's width so the copy
  // lands on the contained column
  @media (min-width: $header-desktop-min) {
    padding-inline: max(0px, calc((100cqw - #{$contained-max-width - $grid-gutter-width}) / 2));
  }
}

.hero-sm {
  min-height: 0;

  .body {
    padding-block: 2.5rem 3.5rem;

    @media (min-width: $md-min) {
      padding-block: 4rem 5rem;
    }
  }
}

// Same small uppercase label as the section eyebrows further down the page
.eyebrow {
  @include type('body-reduced');
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0;
  margin: 0 0 0.75rem;
  color: var(--accent);
  // Keeps the small label readable where it lands on a bright part of a photo
  text-shadow: 0 0 3px rgba(0, 0, 0, 0.9), 0 0 14px rgba(0, 0, 0, 0.85);
}

h1 {
  margin: 0 0 0.5rem;
  color: #fff;
}

.lede {
  @include type('intro');
  font-weight: 500;
  max-width: 40rem;
  margin: 0;
  color: var(--fg-soft);

  :deep(p) {
    @include type('intro');
    font-weight: 500;
    margin: 0;
  }
}

// <b> anywhere in the hero copy is pure white, semibold
.body :deep(b),
.body :deep(strong) {
  color: #fff;
  font-weight: 600;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 1.5rem;
}

// Compact range: the hero runs edge to edge under the inset bar
@media (max-width: $header-compact-max) {
  .hero,
  .hero-lg {
    margin: 0 calc(var(--bs-gutter-x) * -0.5) 2.5rem;
    border-radius: 0;
  }
}

// Phones: a full-height hero (small-viewport height, so browser chrome doesn't
// hide the bottom), capped so tall or landscape screens don't overdo it
@media (max-width: $sm-max) {
  .hero,
  .hero-lg {
    min-height: 100vh;
    min-height: min(100svh, 900px);
  }

  .hero-sm {
    min-height: 0;
  }
}
</style>

<script setup lang="ts">
defineProps<{ image: string; label: string; alt: string }>()
</script>

<template>
  <div class="sticker">
    <div class="sticker__face">
      <div class="sticker__art"><img :src="image" :alt="alt" loading="lazy" /></div>
      <!-- O nome já aparece como título do card -->
      <p class="sticker__label" aria-hidden="true">{{ label }}</p>
    </div>
  </div>
</template>

<style scoped>
/* --sticker-scale: 1 equivale ao componente original do Figma (240px de arte). */
.sticker {
  --u: calc(var(--sticker-scale, 1) * 1px);

  width: fit-content;
  padding: calc(10 * var(--u));
  border-radius: calc(34 * var(--u));
  background: var(--sdc-sticker-diecut);
  box-shadow: 0 calc(10 * var(--u)) calc(20 * var(--u)) var(--sdc-shadow-lift);
}

.sticker__face {
  overflow: hidden;
  border: calc(3 * var(--u)) solid var(--sdc-border-ink);
  border-radius: calc(26 * var(--u));
  background: var(--sdc-accent-yellow);
}

.sticker__art {
  display: grid;
  place-items: center;
  width: calc(240 * var(--u));
  height: calc(300 * var(--u));
}

.sticker__art img {
  width: 93.34%;
  aspect-ratio: 224 / 284;
  object-fit: contain;
}

.sticker__label {
  padding-block: calc(8 * var(--u)) calc(10 * var(--u));
  background: var(--sdc-bg-canvas);
  color: var(--sdc-brand-caramelo);
  font-family: var(--font-headline);
  font-size: calc(22 * var(--u));
  line-height: 1.15;
  letter-spacing: 0.015em;
  text-align: center;
  text-transform: uppercase;
}
</style>

<script setup lang="ts">
import { site } from '@/content/site'
</script>

<template>
  <section class="slogans">
    <div class="container">
      <p v-reveal class="kicker">{{ site.slogans.kicker }}</p>
      <h2 v-reveal="1" class="title">{{ site.slogans.title }}</h2>
      <ul class="slogans__list">
        <li
          v-for="(item, index) in site.slogans.items"
          :key="item.text"
          v-reveal:slap="index"
          :class="['slogan', item.look]"
        >
          <div class="slogan__face">
            <span class="slogan__brand" aria-hidden="true">{{ site.name }}</span>
            <span class="slogan__text">{{ item.text }}</span>
          </div>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.slogans {
  padding-block: clamp(64px, 6.95vw, 100px) 69px;
  background: var(--sdc-bg-raised);
}

.slogans__list {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 32px;
  margin-top: 56px;
}

/* --s reproduz a escala de cada adesivo no Figma. */
.slogan {
  --s: 1;

  padding: calc(10px * var(--s));
  border-radius: 999px;
  background: var(--sdc-sticker-diecut);
  box-shadow: 0 calc(10px * var(--s)) calc(20px * var(--s)) var(--sdc-shadow-lift);
}

.slogan__face {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: calc(2px * var(--s));
  height: 100%;
  padding-inline: calc(20px * var(--s));
  border: calc(4px * var(--s)) solid var(--sdc-border-ink);
  border-radius: inherit;
  text-align: center;
  text-transform: uppercase;
}

.slogan__brand {
  font-family: var(--font-label);
  font-size: calc(11px * var(--s));
  line-height: 1.3;
  letter-spacing: 0.08em;
}

.slogan__text {
  font-family: var(--font-headline);
  font-size: calc(32px * var(--s));
  line-height: 1.1;
  letter-spacing: 0.01em;
}

.golden,
.asphalt {
  width: 220px;
  height: 220px;
}

.golden {
  rotate: 6deg;
}

.golden .slogan__face {
  background: var(--sdc-brand-caramelo);
  color: var(--sdc-text-ink);
}

.asphalt {
  rotate: 3deg;
}

.asphalt .slogan__face {
  background: var(--sdc-bg-canvas);
}

.pill {
  --s: 0.7647;

  width: 260px;
  height: 107px;
  rotate: -4deg;
}

.pill .slogan__face {
  background: var(--sdc-accent-yellow);
  color: var(--sdc-text-ink);
}

.card {
  --s: 0.8387;

  width: 260px;
  height: 159px;
  border-radius: 27px;
  rotate: -5deg;
}

.card .slogan__face {
  border-radius: 18.5px;
  background: var(--sdc-brand-cap);
}

/* Abaixo do layout em linha, fica sempre 2 × 2 ou empilhado. */
@media (max-width: 1199px) {
  .slogans__list {
    max-width: 580px;
    margin-inline: auto;
  }
}

@media (min-width: 1200px) {
  .slogans__list {
    justify-content: space-between;
    margin-top: 80px;
    padding-inline: 22px 32px;
  }

  .pill {
    translate: 9px -20px;
  }

  .asphalt {
    translate: -6px -5px;
  }

  .card {
    translate: 0 -22px;
  }
}

@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .slogan:hover {
    animation: wiggle 0.5s;
  }
}
</style>

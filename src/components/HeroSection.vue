<script setup lang="ts">
import { site } from '@/content/site'
</script>

<template>
  <section id="inicio" class="hero">
    <div class="container hero__inner">
      <h1 class="hero__title">{{ site.hero.title }}</h1>
      <p class="hero__text">{{ site.hero.text }}</p>
      <a class="button" :href="site.hero.cta.href">{{ site.hero.cta.label }}</a>
    </div>
  </section>
</template>

<style scoped>
.hero {
  display: grid;
  align-items: end;
  min-height: min(80svh, 46rem);
  background: var(--color-sign);
}

.hero__inner {
  padding-block: var(--section-space);
}

.hero__title {
  max-width: 7ch;
  font-size: clamp(4.5rem, 17vw, 12rem);
  line-height: 0.82;
  text-transform: uppercase;
}

.hero__text {
  max-width: 34rem;
  margin-block: 2rem;
  font-size: 1.375rem;
  line-height: 1.45;
}
</style>

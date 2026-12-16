<script setup lang="ts">
import { site } from '@/content/site'
</script>

<template>
  <section id="sobre" class="section">
    <div class="container about">
      <h2>{{ site.about.title }}</h2>
      <div class="about__text">
        <p v-for="paragraph in site.about.paragraphs" :key="paragraph">{{ paragraph }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about {
  display: grid;
  gap: 2rem;
}

.about__text {
  display: grid;
  gap: 1.25rem;
  max-width: 38rem;
  font-size: 1.25rem;
}

@media (min-width: 48rem) {
  .about {
    grid-template-columns: 1fr 2fr;
  }
}
</style>

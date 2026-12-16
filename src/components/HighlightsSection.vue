<script setup lang="ts">
import { site } from '@/content/site'
</script>

<template>
  <section id="destaques" class="section highlights">
    <div class="container">
      <h2>{{ site.highlights.title }}</h2>
      <ul class="highlights__list">
        <li v-for="item in site.highlights.items" :key="item.title" class="highlights__item">
          <h3>{{ item.title }}</h3>
          <p>{{ item.text }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.highlights {
  background: var(--color-curb);
}

.highlights__list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
  gap: 2.5rem;
  margin: 3rem 0 0;
  padding: 0;
  list-style: none;
}

.highlights__item {
  padding-top: 1.25rem;
  border-top: 4px solid var(--color-ink);
}

.highlights__item h3 {
  font-size: 1.75rem;
}

.highlights__item p {
  margin-top: 0.75rem;
  color: var(--color-ink-soft);
}
</style>

<script setup lang="ts">
import { site } from '@/content/site'
</script>

<template>
  <header class="header">
    <div class="container header__inner">
      <a class="header__brand" href="#inicio">{{ site.name }}</a>
      <nav aria-label="Principal">
        <ul class="header__nav">
          <li v-for="item in site.nav" :key="item.href">
            <a :href="item.href">{{ item.label }}</a>
          </li>
        </ul>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 1;
  background: var(--color-ink);
  color: var(--color-paper);
}

.header__inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.25rem 2rem;
  padding-block: 0.75rem;
}

.header__brand {
  font-family: var(--font-display);
  font-size: 1.5rem;
  font-weight: 800;
  line-height: 1.2;
  text-decoration: none;
}

.header__nav {
  display: flex;
  gap: 1.5rem;
  margin: 0;
  padding: 0;
  list-style: none;
  font-size: 1rem;
}

.header__nav a {
  display: block;
  padding-block: 0.25rem;
  text-decoration: none;
}

.header__nav a:hover {
  color: var(--color-sign);
}
</style>

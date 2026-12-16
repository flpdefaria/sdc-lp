<script setup lang="ts">
import { site } from '@/content/site'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    <div class="container">© {{ year }} {{ site.name }}</div>
  </footer>
</template>

<style scoped>
.footer {
  padding-block: 1.5rem;
  border-top: 1px solid #3a3f49;
  background: var(--color-ink);
  color: #c3c7cf;
  font-size: 1rem;
}
</style>

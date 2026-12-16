<script setup lang="ts">
import { site } from '@/content/site'
</script>

<template>
  <section id="contato" class="section contact">
    <div class="container">
      <h2>{{ site.contact.title }}</h2>
      <p class="contact__text">{{ site.contact.text }}</p>
      <a class="button button--sign" :href="site.contact.cta.href">{{ site.contact.cta.label }}</a>
    </div>
  </section>
</template>

<style scoped>
.contact {
  background: var(--color-ink);
  color: var(--color-paper);
}

.contact__text {
  max-width: 34rem;
  margin-block: 1.25rem 2rem;
  font-size: 1.25rem;
}
</style>

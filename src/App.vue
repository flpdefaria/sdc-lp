<script setup lang="ts">
import logo from '@/assets/logo.svg'
</script>

<template>
  <main class="landing">
    <h1 class="landing__title">
      <img class="landing__logo" :src="logo" alt="Street Dog Crew" />
    </h1>
  </main>
</template>

<style scoped>
.landing {
  display: grid;
  place-items: center;
  min-height: 100vh;
  min-height: 100svh;
}

.landing__title {
  margin: 0;
}

/* Tamanho original do Figma, reduzido só quando a tela não comporta. */
.landing__logo {
  display: block;
  max-width: 80vw;
  max-height: 80vh;
  /* Compensa a margem do SVG exportado: posição exata do Figma em 1440 × 900. */
  translate: -0.43% -0.23%;
}
</style>

<script setup lang="ts">
import NightWall from '@/components/NightWall.vue'
import SprayLogo from '@/components/SprayLogo.vue'
</script>

<template>
  <NightWall />
  <main class="landing">
    <h1 class="landing__title"><SprayLogo /></h1>
  </main>
</template>

<style scoped>
.landing {
  display: grid;
  place-items: center;
  min-height: 100vh;
  min-height: 100svh;
  overflow: hidden;
}

.landing__title {
  margin: 0;
}
</style>

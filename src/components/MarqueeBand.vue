<script setup lang="ts">
import { site } from '@/content/site'
</script>

<template>
  <div class="marquee">
    <div class="marquee__band">
      <!-- Três cópias preenchem telas largas; leitores de tela leem só a primeira -->
      <ul v-for="copy in 3" :key="copy" class="marquee__list" :aria-hidden="copy > 1">
        <li v-for="item in site.marquee" :key="item">
          {{ item }}<span class="marquee__star" aria-hidden="true">★</span>
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.marquee {
  position: relative;
  height: 120px;
  overflow: hidden;
}

.marquee__band {
  display: flex;
  position: absolute;
  top: clamp(20px, 3.3vw, 47px);
  right: -5%;
  left: -5%;
  overflow: hidden;
  background: var(--sdc-accent-yellow);
  color: var(--sdc-text-ink);
  rotate: 2deg;
}

.marquee__list {
  display: flex;
  flex-shrink: 0;
  padding-block: 18px;
  font-family: var(--font-tag);
  font-size: 40px;
  line-height: 1.1;
  text-transform: uppercase;
  white-space: nowrap;
  animation: marquee 45s linear infinite;
}

.marquee__star {
  margin-inline: 40px;
}

.marquee:hover .marquee__list {
  animation-play-state: paused;
}

@keyframes marquee {
  to {
    transform: translateX(-100%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .marquee__list {
    animation: none;
  }
}
</style>

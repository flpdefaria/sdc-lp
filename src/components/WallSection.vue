<script setup lang="ts">
import { site } from '@/content/site'
</script>

<template>
  <section id="wall" class="wall">
    <div class="container">
      <p v-reveal class="kicker">{{ site.wall.kicker }}</p>
      <h2 v-reveal="1" class="title">{{ site.wall.title }}</h2>
      <p v-reveal="2" class="lead wall__text">{{ site.wall.text }}</p>
      <div class="wall__grid">
        <img
          v-for="(image, index) in site.wall.images"
          :key="image.src"
          v-reveal="index % 4"
          :src="image.src"
          :alt="image.alt"
          loading="lazy"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.wall {
  padding-block: var(--section-space) 78px;
}

.wall__text {
  margin-top: 29px;
}

.wall__grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  margin-top: 30px;
}

.wall__grid img {
  width: 100%;
  height: 100%;
  border-radius: 20px;
  object-fit: cover;
  transition: scale 0.3s;
}

@media (max-width: 899px) {
  .wall__grid img {
    aspect-ratio: 3 / 2;
  }

  .wall__grid img:nth-child(1),
  .wall__grid img:nth-child(7) {
    grid-column: 1 / -1;
  }

  /* Foto vertical: ocupa duas linhas sem esticar as vizinhas. */
  .wall__grid img:nth-child(2) {
    grid-row: span 2;
    height: 0;
    min-height: 100%;
    aspect-ratio: auto;
  }
}

/*
 * Medidas do Figma: 612 + 288 + 300 em cima e 3 × 400 embaixo.
 * Cada coluna vale 4px; as linhas 2 e 4 são os espaços entre as fotos.
 */
@media (min-width: 900px) {
  .wall__grid {
    grid-template-columns: repeat(312, 1fr);
    grid-template-rows:
      min(13.61vw, 196px) min(1.11vw, 16px) min(13.61vw, 196px) min(1.67vw, 24px)
      min(13.89vw, 200px);
    gap: 0;
  }

  .wall__grid img:nth-child(1) {
    grid-area: 1 / 1 / span 3 / span 153;
  }

  .wall__grid img:nth-child(2) {
    grid-area: 1 / 160 / span 3 / span 72;
  }

  .wall__grid img:nth-child(3) {
    grid-area: 1 / 238 / span 1 / span 75;
  }

  .wall__grid img:nth-child(4) {
    grid-area: 3 / 238 / span 1 / span 75;
  }

  .wall__grid img:nth-child(5) {
    grid-area: 5 / 1 / span 1 / span 100;
  }

  .wall__grid img:nth-child(6) {
    grid-area: 5 / 107 / span 1 / span 100;
  }

  .wall__grid img:nth-child(7) {
    grid-area: 5 / 213 / span 1 / span 100;
  }
}

@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .wall__grid img:hover {
    z-index: 1;
    scale: 1.04;
  }
}
</style>

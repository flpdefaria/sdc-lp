<script setup lang="ts">
import { site } from '@/content/site'
</script>

<template>
  <section id="about" class="story">
    <div class="container story__inner">
      <div class="story__copy">
        <p v-reveal class="kicker story__kicker">{{ site.story.kicker }}</p>
        <h2 v-reveal="1" class="title story__title">{{ site.story.title }}</h2>
        <p
          v-for="paragraph in site.story.paragraphs"
          :key="paragraph"
          v-reveal
          class="lead story__text"
        >
          {{ paragraph }}
        </p>
        <ul class="story__facts">
          <li
            v-for="(fact, index) in site.story.facts"
            :key="fact"
            v-reveal:slap="index"
            class="kicker"
          >
            {{ fact }}
          </li>
        </ul>
      </div>
      <img
        v-reveal="1"
        class="story__art"
        :src="site.story.image.src"
        :alt="site.story.image.alt"
        width="520"
        height="600"
        loading="lazy"
      />
    </div>
  </section>
</template>

<style scoped>
.story {
  padding-block: var(--section-space);
  background: var(--sdc-text-primary);
  color: var(--sdc-text-ink);
}

.story__inner {
  display: grid;
  gap: 48px;
}

.story__copy {
  display: grid;
  gap: 24px;
}

.story__kicker {
  color: var(--sdc-brand-brick);
}

.story__kicker + .story__title {
  margin-top: 0;
}

.story__text {
  max-width: none;
  color: var(--sdc-text-muted);
}

.story__facts {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.story__facts li {
  padding: 10px 16px;
  border-radius: 999px;
  background: var(--sdc-bg-canvas);
}

.story__art {
  width: 100%;
  max-width: 520px;
  height: auto;
  aspect-ratio: 520 / 600;
  margin-inline: auto;
  border-radius: 24px;
  object-fit: cover;
}

@media (min-width: 900px) {
  .story__inner {
    grid-template-columns: 632fr 520fr;
    gap: min(6.667vw, 96px);
    align-items: center;
  }
}
</style>

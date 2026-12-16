<script setup lang="ts">
import { site } from '@/content/site'
import StickerCollage from '@/components/StickerCollage.vue'
</script>

<template>
  <section id="top" class="hero">
    <div class="hero__stage">
      <div class="hero__copy">
        <p class="kicker">{{ site.hero.kicker }}</p>
        <h1 class="hero__title">{{ site.hero.title }}</h1>
        <p class="lead hero__text">{{ site.hero.text }}</p>
        <div class="hero__actions">
          <a class="button" :href="site.hero.primary.href">{{ site.hero.primary.label }}</a>
          <a class="button button--ghost" :href="site.hero.secondary.href">
            {{ site.hero.secondary.label }}
          </a>
        </div>
        <p class="hero__proof">{{ site.hero.proof }}</p>
      </div>
      <StickerCollage class="hero__art" :width="650" :height="600" :items="site.hero.collage" />
    </div>
  </section>
</template>

<style scoped>
.hero {
  /* No celular o texto ocupa a largura toda, então o escuro cobre a foto inteira. */
  --hero-overlay: linear-gradient(to bottom, #0f0f10eb 45%, #0f0f1099);

  overflow: hidden;
  background:
    var(--hero-overlay),
    url('@/assets/images/hero-bg.webp') center / cover;
}

.hero__stage {
  position: relative;
  max-width: 1440px;
  margin-inline: auto;
  padding: 56px var(--gutter);
}

.hero__title {
  margin-top: 19px;
  font-family: var(--font-display);
  font-size: clamp(40px, 13vw, 112px);
  line-height: 0.92;
  text-transform: uppercase;
}

.hero__text {
  max-width: 520px;
  margin-top: 28px;
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  margin-top: 28px;
}

.hero__proof {
  margin-top: 32px;
  color: var(--sdc-text-secondary);
  font-family: var(--font-label);
  font-size: 11px;
  line-height: 1.3;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.hero__art {
  width: min(100%, 560px);
  margin: 40px auto 0;
}

@media (min-width: 900px) {
  .hero {
    --hero-overlay: linear-gradient(to right, #0f0f10f7, #0f0f10cc 55%, #0f0f1040);
  }

  .hero__stage {
    min-height: min(56.95vw, 820px);
    padding-block: min(11.8vw, 170px) 40px;
  }

  .hero__copy {
    width: 50vw;
    max-width: 720px;
  }

  .hero__title {
    font-size: min(7.778vw, 112px);
  }

  .hero__text {
    max-width: min(520px, 42vw);
    margin-top: min(4.7vw, 68px);
  }

  .hero__actions {
    margin-top: 10px;
  }

  .hero__proof {
    margin-top: 27px;
    color: var(--sdc-text-muted);
  }

  .hero__art {
    position: absolute;
    top: min(10.42vw, 150px);
    left: 52.78%;
    width: 45.14%;
    margin: 0;
  }
}
</style>

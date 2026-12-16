<script setup lang="ts">
import { site } from '@/content/site'
import StickerCollage from '@/components/StickerCollage.vue'
</script>

<template>
  <section id="pack" class="pack">
    <div class="container pack__inner">
      <StickerCollage class="pack__art" :width="788" :height="626" :items="site.pack.collage" />
      <div>
        <p v-reveal class="kicker">{{ site.pack.kicker }}</p>
        <h2 v-reveal="1" class="title">{{ site.pack.title }}</h2>
        <p v-reveal="2" class="lead pack__text">{{ site.pack.text }}</p>
        <p v-reveal:slap="3" class="pack__prices">
          <span class="title pack__price">{{ site.pack.price }}</span>
          <s class="pack__old"><span class="sr-only">Was </span>{{ site.pack.oldPrice }}</s>
        </p>
        <a class="button" :href="site.pack.cta.href">{{ site.pack.cta.label }}</a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.pack {
  padding-block: 56px 72px;
  overflow: hidden;
  background: var(--sdc-brand-brick);
}

.pack__inner {
  display: grid;
  gap: 40px;
}

.pack__art {
  width: 100%;
  max-width: 788px;
  margin-inline: auto;
}

.pack__text {
  max-width: 440px;
  margin-top: 25px;
  color: var(--sdc-text-primary);
}

.pack__prices {
  display: flex;
  align-items: center;
  gap: 22px;
  margin-block: 32px;
}

.pack__price {
  color: var(--sdc-accent-yellow);
}

.pack__old {
  position: relative;
  color: var(--sdc-text-secondary);
  font-size: 20px;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}

@media (min-width: 900px) {
  .pack {
    padding-block: 28px;
  }

  .pack__inner {
    grid-template-columns: 769fr 444fr;
    gap: min(2.43vw, 35px);
    align-items: center;
    min-height: min(48.9vw, 704px);
  }

  .pack__art {
    align-self: start;
    width: calc(100% + 19px);
    margin-left: -19px;
  }
}
</style>

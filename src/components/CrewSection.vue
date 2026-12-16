<script setup lang="ts">
import { site } from '@/content/site'
import CharacterSticker from '@/components/CharacterSticker.vue'
</script>

<template>
  <section id="crew" class="crew">
    <div class="container">
      <p v-reveal class="kicker">{{ site.crew.kicker }}</p>
      <h2 v-reveal="1" class="title">{{ site.crew.title }}</h2>
      <p v-reveal="2" class="lead crew__text">{{ site.crew.text }}</p>
      <ul class="crew__list">
        <li
          v-for="(member, index) in site.crew.members"
          :key="member.name"
          v-reveal="index"
          class="crew__card"
        >
          <CharacterSticker
            class="crew__sticker"
            :image="member.image"
            :alt="member.alt"
            :label="member.name"
          />
          <h3 class="crew__name">{{ member.name }}</h3>
          <p class="crew__bio">{{ member.text }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.crew {
  padding-block: var(--section-space) 50px;
}

.crew__text {
  margin-top: 20px;
}

.crew__list {
  display: grid;
  gap: 24px;
  margin-top: 39px;
}

.crew__card {
  --sticker-scale: 0.9;

  padding: 31px 31px 28px;
  border: 1px solid var(--sdc-border-subtle);
  border-radius: 24px;
  background: var(--sdc-bg-surface);
  transition:
    translate 0.25s,
    border-color 0.25s;
}

.crew__sticker {
  margin-inline: auto;
}

.crew__name {
  margin-top: 36px;
  font-family: var(--font-headline);
  font-size: 32px;
  line-height: 1.1;
  letter-spacing: 0.01em;
  text-transform: uppercase;
}

.crew__bio {
  margin-top: 9px;
  color: var(--sdc-text-secondary);
}

@media (min-width: 700px) {
  .crew__list {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (min-width: 700px) and (max-width: 1199px) {
  .crew__list {
    gap: 16px;
  }

  .crew__card {
    --sticker-scale: 0.62;

    padding: 20px;
  }
}

@media (max-width: 359px) {
  .crew__card {
    --sticker-scale: 0.8;

    padding-inline: 20px;
  }
}

@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .crew__card:hover {
    border-color: var(--sdc-accent-yellow);
    translate: 0 -8px;
  }

  .crew__card:hover .crew__sticker {
    animation: wiggle 0.5s;
  }
}
</style>

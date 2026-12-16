<script setup lang="ts">
import type { CollageItem } from '@/content/site'

// As medidas vêm do Figma e viram porcentagens, para a colagem escalar inteira.
const props = defineProps<{ width: number; height: number; items: CollageItem[] }>()

const percent = (value: number, total: number) => `${(value / total) * 100}%`

const place = (item: CollageItem) => ({
  left: percent(item.x, props.width),
  top: percent(item.y, props.height),
  width: percent(item.width, props.width),
  height: percent(item.height, props.height),
  rotate: `${item.rotate}deg`,
})
</script>

<template>
  <div>
    <div class="collage" :style="{ aspectRatio: `${width} / ${height}` }">
      <img
        v-for="(item, index) in items"
        :key="item.src"
        v-reveal:slap="index + 1"
        :src="item.src"
        :style="[place(item), { '--depth': index + 1 }]"
        alt=""
      />
    </div>
  </div>
</template>

<style scoped>
.collage {
  position: relative;
}

.collage img {
  position: absolute;
  object-fit: contain;
  /* --pointer-x/y (de -1 a 1) vêm da seção; cada camada se move mais que a anterior. */
  translate: calc(var(--pointer-x, 0) * var(--depth) * 7px)
    calc(var(--pointer-y, 0) * var(--depth) * 7px);
  transition:
    translate 0.4s ease-out,
    scale 0.25s;
  filter: drop-shadow(0 10px 10px var(--sdc-shadow-lift));
}

@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .collage img:hover {
    scale: 1.06;
  }
}
</style>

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
      <img v-for="item in items" :key="item.src" :src="item.src" :style="place(item)" alt="" />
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
  filter: drop-shadow(0 10px 10px var(--sdc-shadow-lift));
}
</style>

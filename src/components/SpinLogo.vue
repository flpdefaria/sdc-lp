<script setup lang="ts">
import { onBeforeUnmount, ref, watch } from 'vue'
import logo from '@/assets/logo.svg'
import { createSpin } from '@/spin/spin'

const props = defineProps<{ enabled: boolean }>()
const emit = defineEmits<{ grab: [] }>()

/** Cópias atrás do logo que formam a espessura; a última é o verso. */
const LAYERS = 12
/** O balanço espera a névoa do spray sumir. */
const HINT_DELAY = 1900

const area = ref<HTMLElement>()
const transform = ref('none')
const grabbed = ref(false)
let spin: ReturnType<typeof createSpin> | undefined
let hintTimer = 0

watch(
  [() => props.enabled, area],
  ([enabled, element]) => {
    if (!enabled || !element || spin) return
    spin = createSpin({
      area: element,
      onTurn: (value) => (transform.value = value),
      onGrab: (value) => {
        grabbed.value = value
        clearTimeout(hintTimer)
        if (value) emit('grab')
      },
    })
    hintTimer = window.setTimeout(spin.hint, HINT_DELAY)
  },
  { flush: 'post' },
)

onBeforeUnmount(() => {
  clearTimeout(hintTimer)
  spin?.destroy()
})
</script>

<template>
  <span ref="area" class="spin" :class="{ 'is-enabled': enabled, 'is-grabbed': grabbed }">
    <span class="spin__body" :class="{ 'is-turned': transform !== 'none' }" :style="{ transform }">
      <template v-if="enabled">
        <img
          v-for="layer in LAYERS"
          :key="layer"
          class="spin__layer"
          :class="{ 'is-back': layer === LAYERS }"
          :style="{ '--layer': layer }"
          :src="logo"
          alt=""
          draggable="false"
        />
      </template>
      <img
        class="spin__front"
        :src="logo"
        alt="Street Dog Crew"
        width="382"
        height="351"
        draggable="false"
      />
    </span>
  </span>
</template>

<style scoped>
.spin {
  --layer-gap: 1.2px;

  display: block;
  position: relative;
  perspective: 1100px;
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
}

/* Área de toque maior que o logo; fora dela a página responde normalmente. */
.spin.is-enabled {
  cursor: grab;
  touch-action: pinch-zoom;
}

.spin.is-enabled::before {
  content: '';
  position: absolute;
  inset: -32px;
}

.spin.is-grabbed {
  cursor: grabbing;
}

.spin__body {
  display: block;
  position: relative;
  transform-origin: 50% 50% calc(var(--layer-gap) * -6);
  transform-style: preserve-3d;
}

/* Tamanho original do Figma, reduzido só quando a tela não comporta. */
.spin__front {
  display: block;
  width: min(382px, 80vw, 80vh * 382 / 351);
  height: auto;
}

/* De frente, só o logo original aparece: a espessura existe apenas durante o giro. */
.spin__layer {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  transform: translateZ(calc(var(--layer) * var(--layer-gap) * -1));
  filter: brightness(0.42);
  visibility: hidden;
}

.spin__layer.is-back {
  filter: none;
}

.is-turned .spin__layer {
  visibility: visible;
}
</style>

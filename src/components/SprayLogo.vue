<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import logo from '@/assets/logo.svg'
import SpinLogo from '@/components/SpinLogo.vue'
import { nozzle } from '@/wall/light'
import { LOGO, MARGIN, sprayLogo } from '@/spray/paint'

const canvas = ref<HTMLCanvasElement>()
// Com "reduzir movimento" ativo no sistema, o logo aparece pronto.
const done = ref(matchMedia('(prefers-reduced-motion: reduce)').matches)
// Quem já começou a girar não precisa esperar a névoa sumir.
const cleared = ref(false)
let stop = () => {}
let unmounted = false

const percent = (value: number, total: number) => `${(value / total) * 100}%`
const canvasBox = {
  left: percent(-MARGIN, LOGO.width),
  top: percent(-MARGIN, LOGO.height),
  width: percent(LOGO.width + MARGIN * 2, LOGO.width),
  height: percent(LOGO.height + MARGIN * 2, LOGO.height),
}

async function loadLetters() {
  const response = await fetch(logo, { signal: AbortSignal.timeout(5000) })
  if (!response.ok) throw new Error(`logo.svg: ${response.status}`)
  const svg = new DOMParser().parseFromString(await response.text(), 'image/svg+xml')
  return [...svg.querySelectorAll('path')].map((path) => new Path2D(path.getAttribute('d') ?? ''))
}

function finish() {
  nozzle.value = undefined
  done.value = true
}

onMounted(async () => {
  if (done.value) return
  try {
    const letters = await loadLetters()
    if (unmounted || !canvas.value) return
    const box = canvas.value.getBoundingClientRect()
    const scale = box.width / (LOGO.width + MARGIN * 2)
    stop = sprayLogo(canvas.value, letters, {
      onAim: ([x, y]) => {
        nozzle.value = { x: box.left + (x + MARGIN) * scale, y: box.top + (y + MARGIN) * scale }
      },
      onDone: finish,
    })
  } catch {
    // Sem o efeito, o logo ainda precisa aparecer.
    finish()
  }
})

onBeforeUnmount(() => {
  unmounted = true
  nozzle.value = undefined
  stop()
})
</script>

<template>
  <span class="spray" :class="{ 'is-done': done, 'is-cleared': cleared }">
    <SpinLogo class="spray__logo" :enabled="done" @grab="cleared = true" />
    <canvas ref="canvas" class="spray__paint" :style="canvasBox" aria-hidden="true" />
  </span>
</template>

<style scoped>
.spray {
  display: block;
  position: relative;
  /* Compensa a margem do SVG exportado: posição exata do Figma em 1440 × 900. */
  translate: -0.43% -0.23%;
}

.spray__logo {
  opacity: 0;
}

.spray__paint {
  position: absolute;
  pointer-events: none;
}

/* No fim, névoa e escorridos somem e fica só o logo original. */
.is-done .spray__logo {
  opacity: 1;
}

.is-done .spray__paint {
  opacity: 0;
  transition: opacity 1.4s ease-out 0.3s;
}

.is-cleared .spray__paint {
  visibility: hidden;
}
</style>

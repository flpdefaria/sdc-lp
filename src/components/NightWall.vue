<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import wallUrl from '@/assets/wall.webp'
import { createDog } from '@/wall/dog'
import { startLight } from '@/wall/light'

/** Altura da luz na tela (0 a 1) em que a sombra começa a surgir e fica nítida. */
const DOG_FROM = 0.68
const DOG_FULL = 0.8

const light = ref<HTMLElement>()
const bricks = ref<HTMLElement>()
const dog = ref<HTMLCanvasElement>()
let stop = () => {}

onMounted(() => {
  // Com "reduzir movimento" ativo no sistema, fica só a lanterna.
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  const moveDog = dog.value && !still ? createDog(dog.value, wallUrl) : undefined

  // Direto no estilo: muda a cada quadro e não precisa passar pelo Vue.
  stop = startLight(({ x, y }, lit) => {
    if (!light.value || !bricks.value) return
    light.value.classList.toggle('is-lit', lit)
    light.value.style.transform = `translate3d(${x}px, ${y}px, 0)`
    // O muro anda ao contrário da luz e, assim, fica parado na tela.
    bricks.value.style.transform = `translate3d(${-x}px, ${-y}px, 0)`

    const reveal = !lit ? 0 : (y / innerHeight - DOG_FROM) / (DOG_FULL - DOG_FROM)
    moveDog?.(
      performance.now(),
      lit ? { x, y } : undefined,
      light.value.offsetWidth / 2,
      Math.max(0, Math.min(1, reveal)),
    )
  })
})

onBeforeUnmount(() => stop())
</script>

<template>
  <div class="wall" aria-hidden="true">
    <div ref="light" class="wall__light">
      <div class="wall__cut">
        <div ref="bricks" class="wall__bricks" />
      </div>
    </div>
    <canvas ref="dog" class="wall__dog" />
  </div>
</template>

<style scoped>
.wall {
  --radius: clamp(130px, 15vmax, 230px);

  position: fixed;
  inset: 0;
  z-index: -1;
  overflow: hidden;
}

/* Janela do tamanho da luz: fora dela é só o preto da página. */
.wall__light {
  position: absolute;
  top: calc(var(--radius) * -1);
  left: calc(var(--radius) * -1);
  width: calc(var(--radius) * 2);
  height: calc(var(--radius) * 2);
  opacity: 0;
  transition: opacity 0.12s ease-out;
  will-change: transform;
}

/* Falha uma vez antes de firmar, como lanterna velha. */
.wall__light.is-lit {
  opacity: 1;
  animation: switch-on 0.38s linear;
}

.wall__cut {
  position: absolute;
  inset: 0;
  overflow: hidden;
}

/* Passa 2px do recorte: a borda exata deixaria vazar uma linha fina do muro. */
.wall__light::after {
  content: '';
  position: absolute;
  inset: -2px;
  background: radial-gradient(
    closest-side,
    rgb(0 0 0 / 0.05),
    rgb(0 0 0 / 0.16) 30%,
    rgb(0 0 0 / 0.46) 58%,
    rgb(0 0 0 / 0.82) 80%,
    #000 99%
  );
}

.wall__bricks {
  position: absolute;
  top: var(--radius);
  left: var(--radius);
  width: 100vw;
  height: 100vh;
  height: 100dvh;
  background: url('@/assets/wall.webp') center / 640px 480px;
  will-change: transform;
}

.wall__dog {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: clamp(165px, 25vh, 255px);
  opacity: 0;
  /* Contorno macio de sombra */
  filter: blur(0.8px);
}

@keyframes switch-on {
  0% {
    opacity: 0;
  }
  20% {
    opacity: 0.8;
  }
  45% {
    opacity: 0.2;
  }
  75%,
  100% {
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .wall__light.is-lit {
    animation: none;
  }
}
</style>

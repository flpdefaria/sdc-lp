<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { introCovering, introMounted } from '@/composables/intro'
import { site } from '@/content/site'

// Tempos em ms; os da entrada acompanham as animações do CSS abaixo.
const MAX_IMAGE_WAIT = 1200
const SHOW_TIME = 1500
const LEAVE_TIME = 750
const SKIP_EVENTS = ['pointerdown', 'keydown', 'wheel', 'touchmove'] as const

const image = ref<HTMLImageElement>()
const phase = ref<'loading' | 'playing' | 'leaving'>('loading')
let timer = 0

function play() {
  if (phase.value !== 'loading') return
  phase.value = 'playing'
  clearTimeout(timer)
  timer = window.setTimeout(leave, SHOW_TIME)
}

function leave() {
  if (phase.value === 'leaving') return
  phase.value = 'leaving'
  introCovering.value = false
  clearTimeout(timer)
  timer = window.setTimeout(() => (introMounted.value = false), LEAVE_TIME)
}

onMounted(() => {
  // Começa com o adesivo carregado, mas não segura o site em conexão lenta.
  timer = window.setTimeout(play, MAX_IMAGE_WAIT)
  image.value?.decode().then(play, play)
  SKIP_EVENTS.forEach((name) => addEventListener(name, leave, { passive: true }))
})

onBeforeUnmount(() => {
  clearTimeout(timer)
  SKIP_EVENTS.forEach((name) => removeEventListener(name, leave))
})
</script>

<template>
  <div class="intro" :class="`is-${phase}`" aria-hidden="true">
    <div class="intro__paint" />
    <div class="intro__wall">
      <div class="intro__scene">
        <span class="intro__ring" />
        <img ref="image" class="intro__sticker" :src="site.intro.image" alt="" />
      </div>
      <p class="intro__band">{{ site.intro.text }}</p>
    </div>
  </div>
</template>

<style scoped>
.intro {
  position: fixed;
  inset: 0;
  z-index: 100;
  overflow: hidden;
  cursor: pointer;
}

.intro__paint,
.intro__wall {
  position: absolute;
  inset: 0;
}

.intro__paint {
  background: var(--sdc-accent-yellow);
}

.intro__wall {
  display: grid;
  place-items: center;
  overflow: hidden;
  background: var(--sdc-bg-canvas);
}

.intro__scene {
  display: grid;
  place-items: center;
  width: min(70vw, 52vh, 420px);
  margin-bottom: 8vh;
}

.intro__scene > * {
  grid-area: 1 / 1;
}

/* Onda que sai do adesivo quando ele bate na parede */
.intro__ring {
  width: 100%;
  aspect-ratio: 1;
  border: 10px solid var(--sdc-accent-yellow);
  border-radius: 50%;
  opacity: 0;
}

.intro__sticker {
  width: 100%;
  rotate: -4deg;
  opacity: 0;
}

.intro__band {
  position: absolute;
  bottom: 14vh;
  left: -5%;
  width: 110%;
  padding-block: 14px;
  background: var(--sdc-accent-yellow);
  color: var(--sdc-text-ink);
  font-family: var(--font-tag);
  font-size: clamp(24px, 4vw, 40px);
  line-height: 1.1;
  text-align: center;
  text-transform: uppercase;
  rotate: -2deg;
  translate: -105% 0;
}

.is-playing .intro__sticker,
.is-leaving .intro__sticker {
  animation: intro-slap 0.4s cubic-bezier(0.3, 0, 0.3, 1) 0.1s both;
}

.is-playing .intro__ring,
.is-leaving .intro__ring {
  animation: intro-ring 0.5s ease-out 0.36s forwards;
}

.is-playing .intro__scene {
  animation: intro-shake 0.3s linear 0.38s;
}

.is-playing .intro__band,
.is-leaving .intro__band {
  animation: intro-band 0.45s cubic-bezier(0.2, 0.8, 0.2, 1) 0.6s both;
}

/* A parede preta sobe primeiro e a tinta amarela vem logo atrás */
.is-leaving {
  pointer-events: none;
}

.is-leaving .intro__wall {
  animation: intro-lift 0.55s cubic-bezier(0.7, 0, 0.3, 1) both;
}

.is-leaving .intro__paint {
  animation: intro-lift 0.55s cubic-bezier(0.7, 0, 0.3, 1) 0.14s both;
}

@keyframes intro-slap {
  from {
    opacity: 0;
    scale: 2.4;
    rotate: -18deg;
  }

  65% {
    opacity: 1;
    scale: 0.92;
    rotate: -4deg;
  }

  to {
    opacity: 1;
    scale: 1;
  }
}

@keyframes intro-ring {
  from {
    opacity: 0.9;
    scale: 0.7;
  }

  to {
    opacity: 0;
    scale: 1.9;
  }
}

@keyframes intro-shake {
  25% {
    translate: -7px 5px;
  }

  50% {
    translate: 6px -4px;
  }

  75% {
    translate: -3px 2px;
  }
}

@keyframes intro-band {
  to {
    translate: 0 0;
  }
}

@keyframes intro-lift {
  to {
    translate: 0 -101%;
  }
}
</style>

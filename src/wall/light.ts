import { shallowRef } from 'vue'

export interface Spot {
  x: number
  y: number
}

/** Ponto da tela que o spray está pintando; vazio quando ele não está em uso. */
export const nozzle = shallowRef<Spot>()

/** Sem mouse ou dedo por esse tempo (ms), a luz volta a passear. */
const IDLE = 2500
/** Abaixo desta altura (0 a 1) a luz fica enquanto o mouse ou o dedo estiver ali. */
const FOOTER = 0.68
/** Tempo (ms) que a luz leva para alcançar o alvo: o peso da lanterna na mão. */
const FOLLOW = 180

/** Move a luz: segue o spray, depois o mouse ou o dedo e, sem nenhum dos dois, passeia. */
export function startLight(onMove: (spot: Spot) => void) {
  const center = () => ({ x: innerWidth / 2, y: innerHeight / 2 })
  let light = center()

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const recenter = () => onMove(center())
    recenter()
    addEventListener('resize', recenter)
    return () => removeEventListener('resize', recenter)
  }

  let pointer: (Spot & { time: number }) | undefined
  let present = false
  let previous = performance.now()
  let frame = 0

  function follow(event: PointerEvent) {
    pointer = { x: event.clientX, y: event.clientY, time: performance.now() }
    present = true
  }

  function leave(event: PointerEvent) {
    // O mouse continua no lugar depois do clique; o dedo, não.
    if (event.type === 'pointerleave' || event.pointerType !== 'mouse') present = false
    if (pointer) pointer.time = performance.now()
  }

  // Nunca desce até o rodapé: a sombra de lá é para quem procurar.
  function wander(now: number): Spot {
    const { x, y } = center()
    return { x: x + Math.sin(now / 2900) * x * 0.55, y: y + Math.sin(now / 2100) * y * 0.3 }
  }

  function tick(now: number) {
    const delta = Math.max(0, Math.min(now - previous, 50))
    previous = now
    const held = present && pointer && pointer.y > innerHeight * FOOTER
    const followed = pointer && (held || now - pointer.time < IDLE) ? pointer : undefined
    const target = nozzle.value ?? followed ?? wander(now)
    // Passeando, a luz desliza; seguindo alguém, responde rápido.
    const pace = nozzle.value || followed ? FOLLOW : FOLLOW * 5
    const step = 1 - Math.exp(-delta / pace)
    light = { x: light.x + (target.x - light.x) * step, y: light.y + (target.y - light.y) * step }
    onMove(light)
    frame = requestAnimationFrame(tick)
  }

  addEventListener('pointermove', follow, { passive: true })
  addEventListener('pointerdown', follow, { passive: true })
  addEventListener('pointerup', leave)
  addEventListener('pointercancel', leave)
  document.documentElement.addEventListener('pointerleave', leave)
  frame = requestAnimationFrame(tick)

  return () => {
    cancelAnimationFrame(frame)
    removeEventListener('pointermove', follow)
    removeEventListener('pointerdown', follow)
    removeEventListener('pointerup', leave)
    removeEventListener('pointercancel', leave)
    document.documentElement.removeEventListener('pointerleave', leave)
  }
}

export interface Spot {
  x: number
  y: number
}

/** Tempo (ms) que a luz leva para alcançar o mouse ou o dedo: o peso da lanterna na mão. */
const FOLLOW = 180
/** Um toque é curto (ms) e quase parado (px); dois seguidos, e próximos, ligam a luz. */
const TAP_TIME = 350
const TAP_SLOP = 12
const DOUBLE_TIME = 400
const DOUBLE_SLOP = 40

const distance = (a: Spot, b: Spot) => Math.hypot(a.x - b.x, a.y - b.y)

interface Tap extends Spot {
  time: number
}

/** Avisa quando há dois cliques ou dois toques no mesmo lugar. Arrastar não conta. */
function onDoubleTap(notify: (spot: Spot) => void) {
  let pressed: (Tap & { id: number }) | undefined
  let last: Tap | undefined

  function down(event: PointerEvent) {
    // Um segundo dedo na tela é pinça, não toque.
    pressed =
      event.isPrimary && event.button === 0
        ? { id: event.pointerId, x: event.clientX, y: event.clientY, time: event.timeStamp }
        : undefined
  }

  function up(event: PointerEvent) {
    const start = pressed
    pressed = undefined
    if (start?.id !== event.pointerId) return
    const tap = { x: event.clientX, y: event.clientY, time: event.timeStamp }
    if (tap.time - start.time > TAP_TIME || distance(tap, start) > TAP_SLOP) {
      last = undefined
      return
    }
    if (last && tap.time - last.time < DOUBLE_TIME && distance(tap, last) < DOUBLE_SLOP) {
      last = undefined
      notify(tap)
    } else {
      last = tap
    }
  }

  function cancel() {
    pressed = undefined
    last = undefined
  }

  addEventListener('pointerdown', down)
  addEventListener('pointerup', up)
  addEventListener('pointercancel', cancel)
  return () => {
    removeEventListener('pointerdown', down)
    removeEventListener('pointerup', up)
    removeEventListener('pointercancel', cancel)
  }
}

/**
 * Lanterna: começa apagada, dois cliques ou toques acendem e outros dois apagam.
 * Acesa, segue o mouse ou o dedo e fica onde ele parou.
 */
export function startLight(onFrame: (spot: Spot, lit: boolean) => void) {
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches
  let target: Spot = { x: innerWidth / 2, y: innerHeight / 2 }
  let light = target
  let lit = false
  let previous = performance.now()
  let frame = 0

  function follow(event: PointerEvent) {
    if (event.isPrimary) target = { x: event.clientX, y: event.clientY }
  }

  const stopTaps = onDoubleTap((spot) => {
    lit = !lit
    // Acende já no lugar do toque, sem vir deslizando de longe.
    if (lit) light = target = spot
  })

  function tick(now: number) {
    const delta = Math.max(0, Math.min(now - previous, 50))
    previous = now
    if (lit) {
      const step = reduceMotion ? 1 : 1 - Math.exp(-delta / FOLLOW)
      light = {
        x: light.x + (target.x - light.x) * step,
        y: light.y + (target.y - light.y) * step,
      }
    }
    onFrame(light, lit)
    frame = requestAnimationFrame(tick)
  }

  addEventListener('pointermove', follow, { passive: true })
  addEventListener('pointerdown', follow, { passive: true })
  frame = requestAnimationFrame(tick)

  return () => {
    cancelAnimationFrame(frame)
    stopTaps()
    removeEventListener('pointermove', follow)
    removeEventListener('pointerdown', follow)
  }
}

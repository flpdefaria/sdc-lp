/** Uma volta completa pede arrastar 1,2x a largura do logo. */
const DRAG_PER_TURN = 1.2
/** Quanto do embalo sobra a cada ms, e a velocidade (graus/ms) em que ele acaba. */
const FRICTION = 0.9975
const MIN_SPEED = 0.02
const MAX_SPEED = 1.6
/** Pausa antes de voltar para a frente, e o ritmo da volta. */
const REST = 900
const RETURN_TIME = 260

/** Inclinação mínima (graus): exatamente de lado, as camadas ficariam invisíveis. */
const MIN_TILT = 7

interface Options {
  area: HTMLElement
  onTurn: (transform: string) => void
  onGrab: (grabbed: boolean) => void
}

/** Giro que falta para voltar à frente, como eixo e ângulo em graus. */
function offsetFromFront(m: DOMMatrix) {
  const cos = Math.max(-1, Math.min(1, (m.m11 + m.m22 + m.m33 - 1) / 2))
  const [x, y, z] = [m.m23 - m.m32, m.m31 - m.m13, m.m12 - m.m21]
  const angle = (Math.acos(cos) * 180) / Math.PI
  // Exatamente de costas o eixo é indefinido: volta pela vertical.
  return Math.hypot(x, y, z) < 1e-4 ? { x: 0, y: 1, z: 0, angle } : { x, y, z, angle }
}

/** Evita o perfil exato, passando de um lado ao outro sem o logo sumir. */
function avoidEdge(m: DOMMatrix) {
  const tilt = (Math.asin(Math.min(1, Math.abs(m.m33))) * 180) / Math.PI
  if (tilt >= MIN_TILT) return m
  const side = m.m33 < 0 ? -1 : 1
  return new DOMMatrix()
    .rotateAxisAngle(m.m32 * side, -m.m31 * side, 0, MIN_TILT - tilt)
    .multiply(m)
}

/**
 * Deixa girar um objeto arrastando a `area`, em qualquer direção e sem limite.
 * Ao soltar, ele segue no embalo, para e volta para a frente.
 */
export function createSpin({ area, onTurn, onGrab }: Options) {
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches
  let rotation = new DOMMatrix()
  let speed = { x: 0, y: 0 }
  let pointer: { id: number; x: number; y: number; time: number } | undefined
  let frame = 0
  let previous = 0
  let resting = 0

  const show = () => onTurn(rotation.isIdentity ? 'none' : avoidEdge(rotation).toString())

  /** Gira em relação à tela, não ao objeto: ele sempre acompanha o dedo. */
  function turn(x: number, y: number) {
    const angle = Math.hypot(x, y)
    if (!angle) return
    rotation = new DOMMatrix().rotateAxisAngle(-y, x, 0, angle).multiply(rotation)
    show()
  }

  function reset() {
    rotation = new DOMMatrix()
    show()
  }

  function tick(now: number) {
    const delta = Math.max(0, Math.min(now - previous, 50))
    previous = now

    if (Math.hypot(speed.x, speed.y) > MIN_SPEED) {
      turn(speed.x * delta, speed.y * delta)
      const keep = FRICTION ** delta
      speed = { x: speed.x * keep, y: speed.y * keep }
    } else if ((resting += delta) > REST) {
      const { x, y, z, angle } = offsetFromFront(rotation)
      if (angle < 0.15) return reset()
      const step = angle * (1 - Math.exp(-delta / RETURN_TIME))
      rotation = new DOMMatrix().rotateAxisAngle(x, y, z, -step).multiply(rotation)
      show()
    }
    frame = requestAnimationFrame(tick)
  }

  function coast() {
    cancelAnimationFrame(frame)
    if (reduceMotion) return reset()
    resting = 0
    previous = performance.now()
    frame = requestAnimationFrame(tick)
  }

  function down(event: PointerEvent) {
    if (pointer || event.button !== 0) return
    cancelAnimationFrame(frame)
    area.setPointerCapture(event.pointerId)
    pointer = { id: event.pointerId, x: event.clientX, y: event.clientY, time: event.timeStamp }
    speed = { x: 0, y: 0 }
    onGrab(true)
  }

  function move(event: PointerEvent) {
    if (event.pointerId !== pointer?.id) return
    const degrees = 360 / (area.clientWidth * DRAG_PER_TURN)
    const x = (event.clientX - pointer.x) * degrees
    const y = (event.clientY - pointer.y) * degrees
    const elapsed = Math.max(1, event.timeStamp - pointer.time)
    turn(x, y)

    // Média com o movimento anterior, para o embalo não depender do último pixel.
    speed = { x: (speed.x + x / elapsed) / 2, y: (speed.y + y / elapsed) / 2 }
    const excess = Math.hypot(speed.x, speed.y) / MAX_SPEED
    if (excess > 1) speed = { x: speed.x / excess, y: speed.y / excess }
    pointer = { id: pointer.id, x: event.clientX, y: event.clientY, time: event.timeStamp }
  }

  function up(event: PointerEvent) {
    if (event.pointerId !== pointer?.id) return
    // Segurou parado antes de soltar: não há embalo.
    if (event.timeStamp - pointer.time > 80) speed = { x: 0, y: 0 }
    pointer = undefined
    onGrab(false)
    coast()
  }

  area.addEventListener('pointerdown', down)
  area.addEventListener('pointermove', move)
  area.addEventListener('pointerup', up)
  area.addEventListener('pointercancel', up)

  return {
    /** Pequeno balanço que mostra que o logo gira. */
    hint() {
      if (reduceMotion || pointer || !rotation.isIdentity) return
      speed = { x: 0.11, y: 0 }
      coast()
      resting = REST - 100
    },
    destroy() {
      cancelAnimationFrame(frame)
      area.removeEventListener('pointerdown', down)
      area.removeEventListener('pointermove', move)
      area.removeEventListener('pointerup', up)
      area.removeEventListener('pointercancel', up)
    },
  }
}

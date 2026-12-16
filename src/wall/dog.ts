import type { Spot } from './light'

type Vec = readonly [number, number]
type Mood = 'away' | 'running' | 'caught' | 'recovering'

const TAU = Math.PI * 2
/** Altura de desenho do canvas: o chão é y = 0 e o cachorro em pé tem uns 155. */
const VIEW_HEIGHT = 195
const GROUND = 8
/** Até onde ele vai, fora da tela, antes de sumir. */
const MARGIN = 110
/** Unidades por segundo e galopes por unidade percorrida. */
const SPEED = 270
const STRIDE = 2.1 / SPEED
/** Segundos até ele passar de novo. */
const PAUSE = [3, 8] as const
/** Fração do raio da luz em que ele é flagrado e em que se sente livre. */
const CAUGHT_AT = 0.55
const FREE_AT = 0.8

/** Depois que a luz sai (em segundos): desce, olha para trás, balança a orelha e corre. */
const LOOK_BACK = [0.4, 1.1] as const
const SHAKE = [1.35, 2.05] as const
const RUN_AGAIN = 2.2

const HIP: Vec = [-31, -47]
const SHOULDER: Vec = [27, -46]
const NECK: Vec = [31, -52]

const mix = (a: number, b: number, t: number) => a + (b - a) * t
const mixVec = (a: Vec, b: Vec, t: number): Vec => [mix(a[0], b[0], t), mix(a[1], b[1], t)]
const add = (a: Vec, x: number, y: number): Vec => [a[0] + x, a[1] + y]
const between = (value: number, [from, to]: readonly [number, number]) => value > from && value < to

interface Pose {
  time: number
  stride: number
  /** 0 parado, 1 galopando. */
  gallop: number
  /** 0 nas quatro patas, 1 em pé com as patas da frente para cima. */
  upright: number
  /** Para onde olha: 1 frente, 0 para quem está vendo, -1 para trás. */
  face: number
  /** Força com que balança a cabeça e as orelhas. */
  shake: number
}

/** Pé durante o galope: um trecho no chão indo para trás, depois volta pelo ar. */
function footAt(stride: number, reach: number, lift: number): Vec {
  const p = stride - Math.floor(stride)
  const ground = 0.36
  if (p < ground) return [reach * (1 - (2 * p) / ground), 0]
  const t = (p - ground) / (1 - ground)
  return [-reach * Math.cos(Math.PI * t), -lift * Math.sin(Math.PI * t) ** 0.8]
}

/** Articulação entre o quadril e o pé, dobrando para `side` (1 = frente). */
function jointBetween(from: Vec, to: Vec, upper: number, lower: number, side: number): Vec {
  const [dx, dy] = [to[0] - from[0], to[1] - from[1]]
  const distance = Math.hypot(dx, dy)
  const length = Math.min(distance, upper + lower - 0.1)
  const along = (upper ** 2 - lower ** 2 + length ** 2) / (2 * length)
  const out = Math.sqrt(Math.max(0, upper ** 2 - along ** 2)) * side
  const [ux, uy] = [dx / distance, dy / distance]
  return [from[0] + ux * along + uy * out, from[1] + uy * along - ux * out]
}

/** Desenha a silhueta virada para a direita, com o chão em y = 0. */
function drawDog(ctx: CanvasRenderingContext2D, pose: Pose) {
  const { time, stride, gallop, upright, face, shake } = pose
  const beat = (offset: number) => Math.sin((stride + offset) * TAU) * gallop
  const bob = beat(0.1) * 4
  const tremble = Math.sin(time * 38) * 0.5 * upright

  const limb = (from: Vec, to: Vec, startWidth: number, endWidth: number) => {
    const angle = Math.atan2(to[1] - from[1], to[0] - from[0])
    ctx.beginPath()
    ctx.arc(from[0], from[1], startWidth, angle + Math.PI / 2, angle - Math.PI / 2)
    ctx.arc(to[0], to[1], endWidth, angle - Math.PI / 2, angle + Math.PI / 2)
    ctx.fill()
  }

  // Levantar é girar o tronco em volta do quadril, que vai para cima dos pés.
  const hip = mixVec(add(HIP, 0, bob), [0, -46], upright)
  const lean = upright * -1.48
  const onBody = ([x, y]: Vec, dy = 0): Vec => {
    const [dx, dy2] = [x - HIP[0], y - HIP[1] + dy]
    const [cos, sin] = [Math.cos(lean), Math.sin(lean)]
    return [hip[0] + dx * cos - dy2 * sin, hip[1] + dx * sin + dy2 * cos]
  }
  const shoulder = onBody(SHOULDER, -bob * 1.7)

  const hindLeg = (offset: number, restX: number, standX: number, thigh: number) => {
    const run = footAt(stride + offset, 31, 19)
    const foot = mixVec(
      [hip[0] + mix(restX, run[0] - 3, gallop), run[1] * gallop - 2.5],
      [standX, -2.5],
      upright,
    )
    const side = Math.sign(standX)
    const joint = mixVec(jointBetween(hip, foot, 27, 29, -1), [hip[0] + side * 15, -25], upright)
    limb(add(hip, side * 6 * upright, 0), joint, thigh, mix(4.2, 6, upright))
    limb(joint, foot, mix(4, 5, upright), mix(2.7, 4, upright))
    limb(foot, add(foot, mix(6, 8 * side, upright), 0.3), 2.8, 2.2)
  }
  const foreLeg = (offset: number, restX: number, side: number, width: number) => {
    const run = footAt(stride + offset, 31, 19)
    const ground: Vec = [shoulder[0] + mix(restX, run[0] + 3, gallop), run[1] * gallop - 2.5]
    const wave = Math.sin(time * 5 + side) * 1.5
    // Mãos ao alto: cotovelos abertos e patas ao lado da cabeça
    const raised = add(shoulder, side * 35, -27 + wave + tremble)
    const foot = mixVec(ground, raised, upright)
    const joint = mixVec(
      jointBetween(shoulder, ground, 27, 29, 1),
      add(shoulder, side * 27, 3),
      upright,
    )
    limb(shoulder, joint, width, mix(4.4, 5.5, upright))
    limb(joint, foot, 4.2, mix(2.7, 4.4, upright))
    limb(
      foot,
      add(foot, mix(6, side * 1.5, upright), mix(0.3, -5, upright)),
      3,
      mix(2.2, 5.6, upright),
    )
  }

  hindLeg(0.12, 5, 13, 9)
  foreLeg(0.6, 7, 1, 7)

  ctx.save()
  ctx.translate(hip[0], hip[1])
  ctx.rotate(lean)
  ctx.translate(-HIP[0], -HIP[1] - bob)

  // Rabo peludo, atrasado em relação ao corpo
  const wag = beat(0.35) * 9 + (1 - gallop) * (4 + Math.sin(time * 9) * 2)
  ctx.save()
  // Em pé, o rabo escapa para o lado e abana de nervoso
  ctx.translate(-36, -49)
  ctx.rotate(upright * (1.25 + Math.sin(time * 13) * 0.16))
  ctx.translate(36, 49)
  ctx.beginPath()
  ctx.moveTo(-36, -54 + bob)
  ctx.quadraticCurveTo(-56, -60 + bob, -72, -74 + wag)
  ctx.lineTo(-67, -66 + wag)
  ctx.lineTo(-71, -62 + wag)
  ctx.lineTo(-62, -58 + wag * 0.7)
  ctx.lineTo(-63, -53 + wag * 0.5)
  ctx.quadraticCurveTo(-50, -46 + bob, -35, -44 + bob)
  ctx.fill()
  ctx.restore()

  // Tronco: peito fundo e barriga recolhida
  ctx.beginPath()
  ctx.moveTo(-41, -50 + bob)
  ctx.bezierCurveTo(-38, -64 + bob, -12, -62, 8, -63)
  ctx.bezierCurveTo(22, -62, 38, -66 - bob, 42, -54 - bob)
  ctx.bezierCurveTo(45, -38 - bob, 32, -28, 17, -30)
  ctx.bezierCurveTo(2, -35, -14, -38, -24, -36 + bob)
  ctx.bezierCurveTo(-36, -34 + bob, -43, -40 + bob, -41, -50 + bob)
  ctx.fill()
  ctx.restore()

  // De frente, o tronco fica mais cheio
  if (upright > 0.01) limb(hip, shoulder, 18 * upright, 15 * upright)

  hindLeg(0, -6, -13, 10.5)
  foreLeg(0.48, -2, -1, 8)

  // Pescoço com tufos
  const neck = onBody(NECK, -bob * 1.7)
  // Para olhar para trás ele ergue a cabeça, e o focinho sai de cima do pescoço.
  const turned = Math.max(0, -face)
  const head = mixVec(
    [58 - turned * 12, -80 - turned * 19 - bob * 0.9 + beat(0.6) * 2],
    add(shoulder, tremble, -37),
    upright,
  )
  limb(neck, add(head, mix(-5 * face, 0, upright), 3), 12, mix(8, 9, upright))
  const tuft = Math.max(0, 1 - upright - turned)
  ctx.beginPath()
  ctx.moveTo(head[0] - 14 * tuft, head[1] + 4)
  ctx.lineTo(head[0] - 24 * tuft, head[1] + 7)
  ctx.lineTo(head[0] - 21 * tuft, head[1] + 12)
  ctx.lineTo(head[0] - 31 * tuft, head[1] + 15)
  ctx.lineTo(head[0] - 18 * tuft, head[1] + 24)
  ctx.fill()

  const swing = Math.sin(time * 44) * shake
  ctx.save()
  ctx.translate(head[0], head[1])
  ctx.rotate(mix(0.08, 0, upright) + beat(0.25) * 0.05 + swing * 0.2)
  ctx.scale(mix(1, 1.22, upright), mix(1, 1.22, upright))
  ctx.beginPath()
  ctx.ellipse(0, 0, mix(12, 13, 1 - Math.abs(face)), mix(10, 11.5, 1 - Math.abs(face)), 0, 0, TAU)
  ctx.fill()

  // De perfil: focinho, boca aberta e a orelha solta
  ctx.save()
  ctx.scale(face, 1)
  limb([5, 2], [22, 4], 7, 4.6)
  ctx.beginPath()
  ctx.ellipse(25.5, 1, 4, 3.4, 0, 0, TAU)
  ctx.fill()
  limb([6, 7], [17, 11 + gallop * 1.5 + beat(0) * 1.2], 3.6, 2)
  const flap = beat(0.5) * 5
  ctx.translate(-2, -6)
  ctx.rotate((1 - gallop) * -0.25 + shake * 0.5 + swing * 0.95)
  ctx.beginPath()
  ctx.moveTo(3, -3)
  ctx.quadraticCurveTo(-10, -13 - flap * 0.6, -20 - shake * 4, -3 - flap)
  ctx.quadraticCurveTo(-15, 5 - flap * 0.4, -5, 7)
  ctx.fill()
  ctx.restore()

  // De frente: bochechas e as duas orelhas em alerta, com a ponta caída
  const front = 1 - Math.abs(face)
  if (front > 0.01) {
    ctx.beginPath()
    ctx.ellipse(0, 8, 8.5 * front, 7.5, 0, 0, TAU)
    ctx.fill()
    for (const side of [-1, 1]) {
      ctx.save()
      ctx.scale(side * front, front)
      ctx.beginPath()
      ctx.moveTo(3, -9)
      ctx.quadraticCurveTo(8, -19, 15, -17)
      ctx.quadraticCurveTo(23, -13, 23.5, 1)
      ctx.quadraticCurveTo(17, -1, 11, -1)
      ctx.fill()
      ctx.restore()
    }
  }
  ctx.restore()
}

/**
 * Sombra de um cachorro que de vez em quando passa correndo pelo rodapé. Se a
 * lanterna o alcança, ele fica em pé, flagrado; quando ela sai, disfarça e segue.
 * O canvas é preto no preto: quem revela a sombra é a luz sobre os tijolos.
 */
export function createDog(canvas: HTMLCanvasElement, wallUrl: string) {
  const ctx = canvas.getContext('2d')
  const tile = new Image()
  tile.src = wallUrl

  let mood: Mood = 'away'
  let since = 0
  let pause = 1.5
  let x = 0
  let direction = -1
  let speed = 0
  let rising = 0
  let glow = 0
  let hop = 1
  let previous = performance.now()
  let width = 0
  let height = 0
  const pose: Pose = { time: 0, stride: 0, gallop: 1, upright: 0, face: 1, shake: 0 }

  function become(next: Mood) {
    mood = next
    since = 0
  }

  function live(delta: number, light: Spot | undefined, radius: number, scale: number) {
    since += delta
    pose.time += delta

    if (mood === 'away') {
      if (since < pause) return
      direction = -direction
      x = direction > 0 ? -MARGIN * scale : width + MARGIN * scale
      speed = SPEED
      become('running')
    }

    const distance = light
      ? Math.hypot(light.x - x, light.y - (innerHeight - 70 * scale)) / radius
      : Infinity
    if (mood === 'caught') {
      if (distance > FREE_AT) become('recovering')
    } else if (distance < CAUGHT_AT) {
      become('caught')
      hop = 0
    } else if (mood === 'recovering' && since > RUN_AGAIN) {
      become('running')
    }

    const running = mood === 'running'
    const caught = mood === 'caught'
    const recovering = mood === 'recovering'
    const ease = (ms: number) => 1 - Math.exp((-delta * 1000) / ms)

    speed = mix(speed, running ? SPEED : 0, ease(running ? 260 : 80))
    x += direction * speed * scale * delta
    pose.stride += speed * STRIDE * delta
    pose.gallop = mix(pose.gallop, running ? 1 : 0, ease(90))

    // Mola: passa um pouco do ponto, de susto, e assenta.
    rising += ((caught ? 1 : 0) - pose.upright) * 260 * delta - rising * 22 * delta
    pose.upright = Math.max(0, pose.upright + rising * delta)
    hop = Math.min(1, hop + delta / 0.32)

    const looking = recovering && between(since, LOOK_BACK)
    pose.face = mix(pose.face, caught ? 0 : looking ? -1 : 1, ease(55))
    pose.shake = mix(pose.shake, recovering && between(since, SHAKE) ? 1 : 0, ease(60))

    // Resto de luz na parede, para dar tempo de ver a reação dele.
    glow = mix(glow, caught || recovering ? 1 : 0, ease(caught || recovering ? 120 : 420))
    if (running && glow < 0.02) glow = 0

    const gone = direction > 0 ? x > width + MARGIN * scale : x < -MARGIN * scale
    if (running && gone) {
      pause = mix(PAUSE[0], PAUSE[1], Math.random())
      become('away')
    }
  }

  function paintGlow(scale: number) {
    if (!ctx || glow < 0.02 || !tile.naturalWidth) return
    const pattern = ctx.createPattern(tile, 'repeat')
    if (!pattern) return
    const [rx, ry] = [150 * scale, 92 * scale]
    const y = height - 96 * scale
    ctx.save()
    // Atrás do cachorro, alinhado com os tijolos do muro (centralizados, a 50%).
    ctx.globalCompositeOperation = 'destination-over'
    const top = height - innerHeight
    pattern.setTransform(
      new DOMMatrix([0.5, 0, 0, 0.5, (width - 640) / 2, top + (innerHeight - 480) / 2]),
    )
    // Fatias do degradê: cada elipse soma um pouco de luz.
    const rings = 14
    ctx.fillStyle = pattern
    ctx.globalAlpha = (glow * 0.95) / rings
    for (let ring = 1; ring <= rings; ring++) {
      ctx.beginPath()
      ctx.ellipse(x, y, (rx * ring) / rings, (ry * ring) / rings, 0, 0, TAU)
      ctx.fill()
    }
    ctx.restore()
  }

  /** `light` vazio é a lanterna apagada; `reveal` (0 a 1) é o quanto a luz já desceu até o rodapé. */
  return (now: number, light: Spot | undefined, radius: number, reveal: number) => {
    if (!ctx) return
    if (canvas.clientWidth !== width || canvas.clientHeight !== height) {
      width = canvas.clientWidth
      height = canvas.clientHeight
      const ratio = Math.min(devicePixelRatio, 2)
      canvas.width = width * ratio
      canvas.height = height * ratio
      ctx.scale(ratio, ratio)
    }

    const scale = height / VIEW_HEIGHT
    live(Math.max(0, Math.min(now - previous, 50)) / 1000, light, radius, scale)
    previous = now

    const shown = mood === 'away' ? 0 : Math.max(reveal, Math.min(1, glow * 2))
    canvas.style.opacity = String(shown * 0.94)
    if (!shown) return

    ctx.clearRect(0, 0, width, height)
    ctx.save()
    ctx.translate(x, height - (GROUND + Math.sin(hop * Math.PI) * 12) * scale)
    ctx.scale(direction * scale, scale)
    drawDog(ctx, pose)
    ctx.restore()
    paintGlow(scale)
  }
}

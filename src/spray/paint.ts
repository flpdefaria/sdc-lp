import { letters, type Letter, type Point } from './strokes'

/** Tamanho do logo e folga ao redor para névoa e respingos, em unidades do SVG. */
export const LOGO = { width: 382, height: 351 }
export const MARGIN = 60

/** Velocidade da mão (unidades/ms) e pausa ao soltar o jato (ms). */
const SPEED = 1.05
const LIFT = 55
const DRIP_TIME = 1100
const COLOR = '255, 255, 255'

interface Move {
  letter: Letter
  points: Point[]
  start: number
  end: number
  last: boolean
}

/** Curva suave (Catmull-Rom) com pontos a cada ~1,5 unidade. */
function smooth(anchors: Point[]): Point[] {
  const at = (i: number) => anchors[Math.max(0, Math.min(anchors.length - 1, i))]!
  const points: Point[] = []
  for (let i = 0; i < anchors.length - 1; i++) {
    const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)]
    const steps = Math.max(2, Math.round(Math.hypot(c[0] - b[0], c[1] - b[1]) / 1.5))
    const axis = (k: 0 | 1, t: number) =>
      0.5 *
      (2 * b[k] +
        (c[k] - a[k]) * t +
        (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t +
        (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t)
    for (let s = 0; s < steps; s++) points.push([axis(0, s / steps), axis(1, s / steps)])
  }
  points.push(at(anchors.length - 1))
  return points
}

function plan(): Move[] {
  let clock = 150
  return letters.flatMap((letter) =>
    letter.strokes.map((anchors, index) => {
      const points = smooth(anchors)
      const start = clock
      const end = start + Math.max(90, (points.length * 1.5) / SPEED)
      clock = end + LIFT
      return { letter, points, start, end, last: index === letter.strokes.length - 1 }
    }),
  )
}

/** A mão acelera ao sair e freia ao chegar. */
const ease = (t: number) => t * 0.5 + t * t * (3 - 2 * t) * 0.5

/** Concentra os respingos perto do centro do jato. */
const scatter = () => (Math.random() + Math.random() + Math.random()) / 1.5 - 1

/**
 * Picha o logo no canvas. Cada letra é recortada pelo próprio contorno, então o
 * traço revela a forma exata; névoa, respingos e escorridos ficam por fora.
 * Devolve como interromper.
 */
export function sprayLogo(
  canvas: HTMLCanvasElement,
  paths: Path2D[],
  { onAim, onDone }: { onAim: (point: Point) => void; onDone: () => void },
) {
  const ctx = canvas.getContext('2d')
  if (!ctx) {
    onDone()
    return () => {}
  }

  // No mínimo 2x: os respingos são menores que um pixel em telas comuns.
  const scale = (canvas.clientWidth / (LOGO.width + MARGIN * 2)) * 2
  canvas.width = Math.round((LOGO.width + MARGIN * 2) * scale)
  canvas.height = Math.round((LOGO.height + MARGIN * 2) * scale)
  ctx.setTransform(scale, 0, 0, scale, MARGIN * scale, MARGIN * scale)

  const moves = plan()
  const painted = moves.map(() => 0)
  const drips = moves
    .filter((move) => move.last)
    .flatMap(({ letter, end }) =>
      letter.drips.map((drip, i) => ({
        ...drip,
        start: end + i * 140,
        width: 1 + letter.radius / 14,
      })),
    )
  const finish = Math.max(moves.at(-1)!.end + 350, ...drips.map((drip) => drip.start + DRIP_TIME))

  function dot(x: number, y: number, radius: number, alpha: number) {
    ctx!.fillStyle = `rgba(${COLOR}, ${alpha})`
    ctx!.beginPath()
    ctx!.arc(x, y, radius, 0, Math.PI * 2)
    ctx!.fill()
  }

  function cloud(x: number, y: number, radius: number, alpha: number, core: number) {
    const gradient = ctx!.createRadialGradient(x, y, 0, x, y, radius)
    gradient.addColorStop(0, `rgba(${COLOR}, ${alpha})`)
    gradient.addColorStop(core, `rgba(${COLOR}, ${alpha})`)
    gradient.addColorStop(1, `rgba(${COLOR}, 0)`)
    ctx!.fillStyle = gradient
    ctx!.fillRect(x - radius, y - radius, radius * 2, radius * 2)
  }

  function paintMove(move: Move, from: number, to: number) {
    const { radius, path } = move.letter
    const fresh = move.points.slice(from, to)

    fresh.forEach(([x, y], index) => {
      // Espaçada: muitas camadas quase transparentes criariam faixas visíveis.
      if ((from + index) % 5 === 0) cloud(x, y, radius * 2.3, 0.035, 0)
      for (let i = 0; i < 5; i++) {
        const spread = radius * 3.2
        dot(x + scatter() * spread, y + scatter() * spread, 0.15 + Math.random() * 0.4, 0.45)
      }
      if (Math.random() < 0.03) {
        const spread = radius * 4
        dot(x + scatter() * spread, y + scatter() * spread, 0.8 + Math.random() * 0.9, 0.85)
      }
    })

    ctx!.save()
    ctx!.clip(paths[path]!)
    for (const [x, y] of fresh) {
      cloud(x, y, radius * 1.15, 0.5, 0.55)
      for (let i = 0; i < 4; i++) {
        dot(x + scatter() * radius * 1.8, y + scatter() * radius * 1.8, 0.5 + Math.random(), 0.8)
      }
    }
    ctx!.restore()
  }

  let frame = 0
  let clock = 0
  let previous = performance.now()

  function tick(now: number) {
    // Aba em segundo plano: retoma de onde parou, sem pular o desenho.
    const delta = Math.max(0, Math.min(now - previous, 50))
    previous = now
    clock += delta

    moves.forEach((move, i) => {
      if (clock < move.start) return
      const progress = Math.min(1, (clock - move.start) / (move.end - move.start))
      const target = Math.ceil(ease(progress) * move.points.length)
      if (target > painted[i]!) {
        paintMove(move, painted[i]!, target)
        painted[i] = target
        onAim(move.points[target - 1]!)
      }
      // Ao terminar a letra, a tinta assenta e fecha as falhas.
      if (move.last && clock > move.end && clock < move.end + 400) {
        ctx!.fillStyle = `rgba(${COLOR}, ${Math.min(1, delta / 90)})`
        ctx!.fill(paths[move.letter.path]!)
      }
    })

    for (const { from, length, start, width } of drips) {
      const t = (clock - start) / DRIP_TIME
      if (t <= 0 || t > 1.05) continue
      const y = from[1] + length * (1 - (1 - Math.min(1, t)) ** 2.4)
      ctx!.fillStyle = `rgb(${COLOR})`
      ctx!.fillRect(from[0] - width / 2, from[1] - 2, width, y - from[1] + 2)
      dot(from[0], y, width * 0.75, 1)
    }

    if (clock < finish) frame = requestAnimationFrame(tick)
    else onDone()
  }

  frame = requestAnimationFrame(tick)
  return () => cancelAnimationFrame(frame)
}

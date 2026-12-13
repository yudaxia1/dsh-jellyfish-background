/** Canvas scene kept separate from the DSH UI tree and all pointer handling. */
import {
  DEFAULT_BRIGHTNESS, DEFAULT_COUNT, DEFAULT_INTENSITY, DEFAULT_SIZE, DEFAULT_STARS,
  MAX_COUNT, normalizeCount, normalizeIntensity,
} from './preferences.ts'

export interface SceneAppearance {
  brightness: number
  size: number
  stars: number
  model?: '1.0' | '2.0'
}

type Jellyfish = {
  x: number
  y: number
  size: number
  speed: number
  phase: number
  tint: number
}

const JELLYFISH: readonly Jellyfish[] = [
  { x: 0.24, y: 0.42, size: 0.115, speed: 9, phase: 0.08, tint: 0 },
  { x: 0.71, y: 0.27, size: 0.16, speed: 12, phase: 0.47, tint: 1 },
  { x: 0.89, y: 0.81, size: 0.09, speed: 7, phase: 0.7, tint: 0 },
  { x: 0.42, y: 0.94, size: 0.072, speed: 6, phase: 0.25, tint: 1 },
  { x: 0.06, y: 0.08, size: 0.082, speed: 8, phase: 0.85, tint: 1 },
  { x: 0.58, y: 0.63, size: 0.058, speed: 5, phase: 0.61, tint: 0 },
  ...Array.from({ length: MAX_COUNT - DEFAULT_COUNT }, (_, index): Jellyfish => ({
    x: (0.35 + index * 0.61803398875) % 1,
    y: 0.05 + random(index + 1300) * 0.85,
    size: 0.052 + random(index + 1400) * 0.045,
    speed: 5 + random(index + 1500) * 5,
    phase: random(index + 1600),
    tint: index % 2,
  })),
]

const DENSE = 'S%X8@#'
const SPARSE = "'.:o"
const STAR_CAPACITY = 240
const STARS = Array.from({ length: STAR_CAPACITY }, (_, index) => ({
  x: random(index + 11),
  y: random(index + 1000),
  speed: 1.4 + random(index + 400) * 3,
  twinkle: 0.45 + random(index + 70) * 0.8,
  glyph: index % 17 === 0 ? '*' : index % 11 === 0 ? '+' : index % 4 === 0 ? '·' : '.',
}))

// The bell silhouette and character choices are stable between animation frames.
const BELL_CELLS = JELLYFISH.map((_, index) => {
  const cells: { x: number; y: number; edge: boolean; light: number; gold: number; glint: number; glyph: number; sparkle: boolean }[] = []
  for (let row = 0; row <= 12; row += 1) {
    const y = -1 + row / 10
    for (let column = 0; column <= 24; column += 1) {
      const x = -1 + column / 12
      const radius = x * x + ((y + 0.16) / 0.84) ** 2
      if (radius > 1 || random(index * 3000 + row * 103 + column) < 0.045) continue
      cells.push({
        x, y, edge: radius > 0.76,
        gold: Math.max(0, 1 - Math.abs(y - (-0.18 + x * x * 0.38)) * 6.5) * (1 - Math.abs(x) ** 4),
        glint: Math.exp(-((x + 0.29) ** 2 * 8 + (y + 0.65) ** 2 * 28)),
        light: clamp(1 - radius * 0.55 + random(row * 67 + column * 41) * 0.16, 0, 1),
        glyph: Math.floor(random(index * 7000 + row * 137 + column * 23) * 24),
        sparkle: radius < 0.76 && random(row * 331 + column * 719 + index * 7) > 0.98,
      })
    }
  }
  return cells
})

function random(seed: number): number {
  const value = Math.sin(seed * 127.1 + 78.233) * 43758.5453
  return value - Math.floor(value)
}

function clamp(value: number, low: number, high: number): number {
  return Math.min(high, Math.max(low, value))
}

function ease(t: number): number {
  return t * t * (3 - 2 * t)
}

function appearance(options?: SceneAppearance): SceneAppearance {
  const bounded = (value: number | undefined, fallback: number, low: number, high: number): number =>
    typeof value === 'number' && Number.isFinite(value) ? clamp(value, low, high) : fallback
  return {
    brightness: bounded(options?.brightness, DEFAULT_BRIGHTNESS, 0, 100),
    size: bounded(options?.size, DEFAULT_SIZE, 50, 150),
    stars: bounded(options?.stars, DEFAULT_STARS, 0, 100),
    model: options?.model === '1.0' ? '1.0' : '2.0',
  }
}

/** Owns one fixed canvas, its animation frame, and all environment listeners. */
export class AbyssScene {
  private readonly canvas: HTMLCanvasElement
  private readonly context: CanvasRenderingContext2D
  private readonly background: HTMLCanvasElement
  private readonly backgroundContext: CanvasRenderingContext2D
  private readonly halos: readonly HTMLCanvasElement[]
  private readonly motion = matchMedia('(prefers-reduced-motion: reduce)')
  private frame = 0
  private lastTick = 0
  private lastPaint = 0
  private seconds = 0
  private width = 0
  private height = 0
  private intensity: number
  private count: number
  private appearance: SceneAppearance
  private readingShade: CanvasGradient | undefined

  private readonly onResize = (): void => { this.resize() }
  private readonly onVisibility = (): void => { this.resume() }
  private readonly onMotion = (): void => { this.resume() }
  private readonly tick = (now: number): void => {
    const delta = this.lastTick === 0 ? 0 : clamp((now - this.lastTick) / 1000, 0, 0.1)
    this.lastTick = now
    this.seconds += delta * this.intensity / 100
    if (now - this.lastPaint >= 30) {
      this.lastPaint = now
      this.paint()
    }
    this.frame = requestAnimationFrame(this.tick)
  }

  /** Mount the background canvas and start only when motion is allowed. */
  constructor(intensity = DEFAULT_INTENSITY, count = DEFAULT_COUNT, options?: SceneAppearance) {
    this.intensity = normalizeIntensity(intensity)
    this.count = normalizeCount(count)
    this.appearance = appearance(options)
    this.canvas = document.createElement('canvas')
    this.background = document.createElement('canvas')
    this.canvas.dataset.dshAbyssCanvas = ''
    this.canvas.setAttribute('aria-hidden', 'true')
    const context = this.canvas.getContext('2d', { alpha: false })
    const backgroundContext = this.background.getContext('2d', { alpha: false })
    if (context === null || backgroundContext === null) throw new Error('The deep-sea background needs a 2D canvas context')
    this.context = context
    this.backgroundContext = backgroundContext
    this.halos = ['111, 189, 255', '164, 148, 255'].map(color => {
      const halo = document.createElement('canvas')
      halo.width = 128
      halo.height = 128
      const haloContext = halo.getContext('2d')
      if (haloContext === null) throw new Error('The deep-sea background needs a 2D canvas context')
      const glow = haloContext.createRadialGradient(64, 64, 0, 64, 64, 64)
      glow.addColorStop(0, `rgba(${color}, 0.3)`)
      glow.addColorStop(0.4, `rgba(${color}, 0.12)`)
      glow.addColorStop(1, `rgba(${color}, 0)`)
      haloContext.fillStyle = glow
      haloContext.fillRect(0, 0, 128, 128)
      return halo
    })
    document.body.append(this.canvas)
    window.addEventListener('resize', this.onResize)
    document.addEventListener('visibilitychange', this.onVisibility)
    this.motion.addEventListener('change', this.onMotion)
    this.resize()
    this.resume()
  }

  /** Change only animation speed, preserving its current phase. */
  setIntensity(intensity: number): void {
    this.intensity = normalizeIntensity(intensity)
    this.refresh()
  }

  /** Repaint visual choices without changing animation time or mounting canvases. */
  setAppearance(options: SceneAppearance): void {
    const previousModel = this.appearance.model
    this.appearance = appearance(options)
    if (this.appearance.model !== previousModel) this.cacheBackground()
    this.refresh()
  }

  /** Update the population immediately while keeping existing paths and phases. */
  setCount(count: number): void {
    this.count = normalizeCount(count)
    this.refresh()
  }

  /** Remove every resource owned by this plugin instance. */
  dispose(): void {
    cancelAnimationFrame(this.frame)
    window.removeEventListener('resize', this.onResize)
    document.removeEventListener('visibilitychange', this.onVisibility)
    this.motion.removeEventListener('change', this.onMotion)
    this.canvas.remove()
    this.background.width = 0
    this.background.height = 0
    for (const halo of this.halos) {
      halo.width = 0
      halo.height = 0
    }
  }

  private resize(): void {
    this.width = Math.max(1, window.innerWidth)
    this.height = Math.max(1, window.innerHeight)
    const ratio = Math.min(window.devicePixelRatio || 1, 2)
    this.canvas.width = Math.round(this.width * ratio)
    this.canvas.height = Math.round(this.height * ratio)
    this.context.setTransform(ratio, 0, 0, ratio, 0, 0)
    this.cacheBackground()
    if (!document.hidden) this.paint()
  }

  private canAnimate(): boolean {
    return !this.motion.matches && this.intensity > 0
      && (this.appearance.stars > 0 || (this.count > 0 && this.appearance.brightness > 0))
  }

  /** Keep the running clock intact while adjusting visible settings. */
  private refresh(): void {
    if (document.hidden) return
    if (this.frame !== 0 && this.canAnimate()) {
      this.paint()
      return
    }
    this.resume()
  }

  private resume(): void {
    cancelAnimationFrame(this.frame)
    this.frame = 0
    this.lastTick = 0
    this.lastPaint = 0
    if (document.hidden) return
    this.paint()
    if (!this.canAnimate()) {
      return
    }
    this.frame = requestAnimationFrame(this.tick)
  }

  /** Cache static colors and grid at CSS resolution to limit extra canvas memory. */
  private cacheBackground(): void {
    this.background.width = this.width
    this.background.height = this.height
    const ctx = this.backgroundContext
    const { width, height } = this
    const legacy = this.appearance.model === '1.0'
    const bottomGlow = ctx.createRadialGradient(width * 0.5, height * 1.03, 0, width * 0.5, height * 1.03, Math.max(width, height) * 0.92)
    bottomGlow.addColorStop(0, legacy ? '#123d66' : '#163c61')
    bottomGlow.addColorStop(0.55, legacy ? '#0a2346' : '#091f3d')
    bottomGlow.addColorStop(1, legacy ? '#030817' : '#030918')
    ctx.fillStyle = bottomGlow
    ctx.fillRect(0, 0, width, height)

    ctx.strokeStyle = legacy ? 'rgba(132, 185, 245, 0.025)' : 'rgba(132, 185, 245, 0.035)'
    ctx.lineWidth = 1
    ctx.beginPath()
    for (let x = 0; x < width; x += 27) { ctx.moveTo(x + 0.5, 0); ctx.lineTo(x + 0.5, height) }
    for (let y = 0; y < height; y += 27) { ctx.moveTo(0, y + 0.5); ctx.lineTo(width, y + 0.5) }
    ctx.stroke()

    this.readingShade = this.context.createRadialGradient(width * 0.52, height * 0.48, 35, width * 0.52, height * 0.48, Math.max(280, width * 0.38))
    this.readingShade.addColorStop(0, legacy ? 'rgba(3, 8, 23, 0.37)' : 'rgba(3, 8, 23, 0.08)')
    this.readingShade.addColorStop(1, 'rgba(3, 8, 23, 0)')
  }

  private paint(): void {
    const ctx = this.context
    const { width, height } = this
    ctx.drawImage(this.background, 0, 0, width, height)
    const legacy = this.appearance.model === '1.0'
    if (legacy) this.drawLegacyStars(this.seconds / 0.92)
    else this.drawStars(this.seconds)
    if (this.appearance.brightness > 0) {
      for (let i = 0; i < this.count; i += 1) {
        const jellyfish = JELLYFISH[i]
        if (jellyfish === undefined) continue
        if (legacy) this.drawLegacyJellyfish(jellyfish, i, this.seconds)
        else this.drawJellyfish(jellyfish, i, this.seconds)
      }
    }

    // Reading and typing zones stay quieter without duplicating DSH's own UI.
    if (this.readingShade !== undefined) {
      ctx.fillStyle = this.readingShade
      ctx.fillRect(0, 0, width, height)
    }
  }

  private drawLegacyStars(seconds: number): void {
    const ctx = this.context
    const strength = 0.3 + 0.65 * 0.7
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.font = '10px monospace'
    for (let i = 0; i < Math.round(125 * this.appearance.stars / 60); i += 1) {
      const x = random(i + 11) * this.width
      const shift = seconds * (1.4 + random(i + 400) * 3)
      const baseY = random(i + 1000) * this.height - shift
      const y = ((baseY % this.height) + this.height) % this.height
      const blink = 0.55 + 0.45 * Math.sin(seconds * (0.5 + random(i + 70)) + i)
      const alpha = (0.08 + 0.22 * blink) * strength
      ctx.fillStyle = `rgba(189, 222, 255, ${alpha})`
      ctx.fillText(i % 13 === 0 ? '*' : i % 9 === 0 ? '-' : i % 4 === 0 ? '·' : '.', x, y)
    }
  }

  private drawLegacyJellyfish(jellyfish: Jellyfish, index: number, seconds: number): void {
    const ctx = this.context
    const size = Math.max(42, Math.min(this.width, this.height) * jellyfish.size) * this.appearance.size / 100
    const cycleProgress = seconds / (4.3 + index * 0.37) + jellyfish.phase
    const cycle = cycleProgress % 1
    const contraction = cycle < 0.23 ? ease(cycle / 0.23) : 1 - ease((cycle - 0.23) / 0.77)
    const bellWidth = size * (1 - contraction * 0.19)
    const bellHeight = size * 0.76 * (1 + contraction * 0.19)
    const driftX = Math.sin(seconds * 0.19 + index * 2.7) * size * 0.2
    const span = this.height + size * 3
    const pulseTravel = size * 0.2
    const pulsePhase = cycle < 0.23
      ? ease(cycle / 0.23) * 0.72
      : 0.72 + (1 - (1 - (cycle - 0.23) / 0.77) ** 2) * 0.28
    const pulseOffset = (Math.floor(cycleProgress) + pulsePhase) * pulseTravel
    const baseY = jellyfish.y * this.height - seconds * jellyfish.speed - pulseOffset
    const y = ((baseY + size * 1.5) % span + span) % span - size * 1.5
    const x = jellyfish.x * this.width + driftX
    const cell = Math.max(5, size / 12)
    const strength = (0.26 + 0.65 * 0.72) * (this.appearance.brightness / 80) * (jellyfish.size < 0.08 ? 0.68 : 1)

    ctx.save()
    ctx.translate(x, y)
    ctx.globalAlpha = strength * (1 - contraction * 0.17)
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'

    const halo = ctx.createRadialGradient(0, -bellHeight * 0.25, 0, 0, -bellHeight * 0.25, bellWidth * 1.55)
    halo.addColorStop(0, jellyfish.tint === 0 ? 'rgba(108, 176, 255, 0.12)' : 'rgba(139, 142, 255, 0.12)')
    halo.addColorStop(1, 'rgba(58, 106, 204, 0)')
    ctx.fillStyle = halo
    ctx.fillRect(-bellWidth * 1.6, -bellHeight * 1.8, bellWidth * 3.2, bellHeight * 3)

    const rows = Math.ceil(bellHeight * 1.25 / cell)
    const columns = Math.ceil(bellWidth * 2 / cell)
    ctx.font = `${Math.max(5, cell * 0.61)}px monospace`
    for (let row = 0; row <= rows; row += 1) {
      const cy = -bellHeight + row * cell
      if (cy > bellHeight * 0.22) break
      for (let column = 0; column <= columns; column += 1) {
        const cx = -bellWidth + column * cell
        const nx = cx / bellWidth
        const ny = (cy + bellHeight * 0.16) / (bellHeight * 0.84)
        const radius = nx * nx + ny * ny
        if (radius > 1 || random(index * 3000 + row * 103 + column) < 0.075) continue
        const edge = radius > 0.74
        const light = clamp(1 - radius * 0.65 + random(row * 67 + column * 41) * 0.18, 0, 1)
        const gold = cy > -bellHeight * 0.02 && cy < bellHeight * 0.17 && Math.abs(nx) < 0.68
        const blue = jellyfish.tint === 0 ? '130, 185, 255' : '160, 160, 255'
        ctx.fillStyle = gold
          ? `rgba(241, 202, 136, ${0.12 + light * 0.34 + contraction * 0.1})`
          : `rgba(${blue}, ${edge ? 0.1 + light * 0.22 : 0.14 + light * 0.34})`
        if (!edge) ctx.fillRect(cx - cell * 0.43, cy - cell * 0.43, cell * 0.86, cell * 0.86)
        const glyphs = edge ? SPARSE : DENSE
        const choice = Math.floor(random(index * 7000 + row * 137 + column * 23 + Math.floor(seconds * 0.42)) * glyphs.length)
        ctx.fillStyle = gold ? 'rgba(255, 230, 177, 0.7)' : `rgba(218, 238, 255, ${edge ? 0.25 : 0.41 + light * 0.37})`
        ctx.fillText(glyphs[choice] ?? '.', cx, cy)
        if (!edge && random(row * 331 + column * 719 + index * 7) > 0.988) {
          ctx.shadowColor = '#dcefff'
          ctx.shadowBlur = 10
          ctx.fillStyle = 'rgba(248, 252, 255, 0.9)'
          ctx.fillText(random(row + column) > 0.5 ? '*' : '+', cx, cy)
          ctx.shadowBlur = 0
        }
      }
    }

    const tentacleCount = 11
    ctx.font = `${Math.max(5, cell * 0.66)}px monospace`
    for (let arm = 0; arm < tentacleCount; arm += 1) {
      const startX = (arm / (tentacleCount - 1) - 0.5) * bellWidth * 1.55
      const length = bellHeight * (0.65 + random(index * 30 + arm) * 0.9)
      const pink = arm % 3 === 0
      for (let step = 0; step < length / cell; step += 1) {
        const progress = step * cell / length
        const wave = Math.sin((seconds - progress * 0.75) * 0.95 + arm * 0.67 + progress * 5) * cell * progress * 1.7
        const tx = startX + wave + Math.sin(progress * 3 + index) * progress * cell
        const ty = bellHeight * 0.2 + step * cell
        ctx.fillStyle = pink
          ? `rgba(245, 184, 223, ${0.5 * (1 - progress)})`
          : `rgba(166, 222, 255, ${0.6 * (1 - progress)})`
        ctx.fillText(step % 5 === 0 ? 'o' : step % 2 === 0 ? ':' : '.', tx, ty)
      }
    }
    ctx.restore()
  }

  private drawStars(seconds: number): void {
    const ctx = this.context
    const strength = 0.65
    const count = Math.round(STAR_CAPACITY * this.appearance.stars / 100)
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.font = '10px monospace'
    for (let i = 0; i < count; i += 1) {
      const star = STARS[i]
      if (star === undefined) continue
      const x = star.x * this.width
      const baseY = star.y * this.height - seconds * star.speed
      const y = ((baseY % this.height) + this.height) % this.height
      const blink = 0.5 + 0.5 * Math.sin(seconds * star.twinkle + i)
      const alpha = (0.12 + 0.7 * blink * blink) * strength
      ctx.fillStyle = `rgba(189, 222, 255, ${alpha})`
      ctx.fillText(star.glyph, x, y)
    }
  }

  private drawJellyfish(jellyfish: Jellyfish, index: number, seconds: number): void {
    const ctx = this.context
    const baseSize = Math.max(42, Math.min(this.width, this.height) * jellyfish.size)
    const size = baseSize * this.appearance.size / 100
    const cycleProgress = seconds / (4.3 + index * 0.37) + jellyfish.phase
    const cycle = cycleProgress % 1
    const contraction = cycle < 0.23 ? ease(cycle / 0.23) : 1 - ease((cycle - 0.23) / 0.77)
    const bellWidth = size * (1 - contraction * 0.22)
    const bellHeight = size * 0.76 * (1 + contraction * 0.25)
    const driftX = Math.sin(seconds * 0.15 + index * 2.7) * baseSize * 0.42
      + Math.sin(seconds * 0.037 + index * 1.6) * this.width * 0.024
    const padding = baseSize * 1.8
    const span = this.height + padding * 2
    const pulseTravel = baseSize * 0.3
    const pulsePhase = cycle < 0.23
      ? ease(cycle / 0.23) * 0.72
      : 0.72 + (1 - (1 - (cycle - 0.23) / 0.77) ** 2) * 0.28
    const pulseOffset = (Math.floor(cycleProgress) + pulsePhase) * pulseTravel
    const baseY = jellyfish.y * this.height - seconds * jellyfish.speed - pulseOffset
    const y = ((baseY + padding) % span + span) % span - padding
    const x = jellyfish.x * this.width + driftX
    if (y + size * 2.8 < 0 || y - size * 2 > this.height) return
    const cell = size / 12
    // Fade the tail at the wrap boundary so the swimmer can return promptly.
    const boundaryFade = ease(clamp(Math.min(
      (y + padding) / (baseSize * 0.9),
      (this.height + padding - y) / (baseSize * 0.8),
    ), 0, 1))
    const strength = this.appearance.brightness / 100 * (jellyfish.size < 0.08 ? 0.88 : 1) * boundaryFade

    ctx.save()
    ctx.translate(x, y)
    ctx.globalAlpha = strength
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'

    const halo = this.halos[jellyfish.tint]
    if (halo !== undefined) ctx.drawImage(halo, -bellWidth * 1.8, -bellHeight * 1.9, bellWidth * 3.6, bellHeight * 3.4)

    const cells = BELL_CELLS[index] ?? []
    const breathe = 0.6 + contraction * 0.4
    const glyphStep = Math.floor(seconds * 0.55 + jellyfish.phase)
    ctx.font = `${Math.max(5, cell * 0.74)}px monospace`
    for (const point of cells) {
      const cx = point.x * bellWidth
      const cy = point.y * bellHeight
      const { gold, glint } = point
      const blue = jellyfish.tint === 0 ? '111, 176, 255' : '141, 143, 255'
      if (!point.edge) {
        ctx.fillStyle = glint > 0.24
          ? `rgba(189, 226, 255, ${0.42 + glint * 0.45})`
          : `rgba(${blue}, ${0.13 + point.light * 0.41})`
        const w = bellWidth / 12 * 0.86
        const h = bellHeight * 0.086
        ctx.fillRect(cx - w / 2, cy - h / 2, w, h)
        if (gold > 0) {
          ctx.fillStyle = `rgba(255, 202, 124, ${gold * (0.46 + breathe * 0.47)})`
          ctx.fillRect(cx - w / 2, cy - h / 2, w, h)
        }
      }
      const glyphs = point.edge ? SPARSE : DENSE
      const choice = (point.glyph + glyphStep) % glyphs.length
      ctx.fillStyle = gold > 0.31
        ? `rgba(255, 232, 181, ${0.78 + contraction * 0.22})`
        : `rgba(226, 246, 255, ${point.edge ? 0.66 : 0.62 + point.light * 0.36})`
      ctx.fillText(glyphs[choice] ?? '.', cx, cy)
      if (point.sparkle) {
        ctx.shadowColor = '#dcefff'
        ctx.shadowBlur = 7
        ctx.fillStyle = `rgba(248, 252, 255, ${0.65 + contraction * 0.35})`
        ctx.fillText(point.glyph % 2 === 0 ? '*' : '+', cx, cy)
        ctx.shadowBlur = 0
      }
    }

    const tentacleCount = 11
    ctx.font = `${Math.max(5, cell * 0.84)}px monospace`
    for (let arm = 0; arm < tentacleCount; arm += 1) {
      const startX = (arm / (tentacleCount - 1) - 0.5) * bellWidth * 1.55
      const length = bellHeight * (0.95 + random(index * 30 + arm) * 1.05)
      const pink = arm % 3 === 0
      const spacing = cell * 0.8
      ctx.beginPath()
      ctx.moveTo(startX, bellHeight * 0.15)
      for (let step = 0; step < length / spacing; step += 1) {
        const progress = step * spacing / length
        const wave = Math.sin(seconds * 1.05 - progress * 4.2 + arm * 0.67) * cell * (0.2 + progress * 2.7)
        const tx = startX + wave + Math.sin(progress * 3 + index) * progress * cell * 1.2
        const ty = bellHeight * 0.2 + step * spacing
        if (progress < 0.87) ctx.lineTo(tx, ty)
        ctx.fillStyle = pink
          ? `rgba(255, 195, 229, ${0.85 * (1 - progress) ** 0.65})`
          : `rgba(181, 232, 255, ${0.95 * (1 - progress) ** 0.65})`
        ctx.fillText(step % 7 === 0 ? 'o' : step % 2 === 0 ? ':' : '.', tx, ty)
      }
      // A fine thread under the glyphs keeps the tentacles visible at small scales.
      ctx.lineWidth = Math.min(1.15, cell * 0.105)
      ctx.strokeStyle = pink ? 'rgba(255, 181, 231, 0.28)' : 'rgba(148, 222, 255, 0.32)'
      ctx.stroke()
    }
    ctx.restore()
  }
}

import assert from 'node:assert/strict'
import test from 'node:test'
import { AbyssScene } from '../src/client/scene.ts'
import { DEFAULT_STARS } from '../src/client/preferences.ts'

const DEFAULT_STAR_COUNT = Math.round(240 * DEFAULT_STARS / 100)

function environment() {
  const originals = new Map<string, PropertyDescriptor | undefined>()
  const install = (key: string, value: unknown) => {
    originals.set(key, Object.getOwnPropertyDescriptor(globalThis, key))
    Object.defineProperty(globalThis, key, { value, configurable: true, writable: true })
  }
  const listeners = new Map<string, () => void>()
  const frames = new Map<number, (now: number) => void>()
  let nextFrame = 0
  const canvases: ReturnType<typeof canvas>[] = []
  const mounted: ReturnType<typeof canvas>[] = []
  function canvas() {
    const positions: number[][] = []
    const stars: number[] = []
    const glyphs: { glyph: string; style: string; alpha: number }[] = []
    const bodyRects: number[][] = []
    const gradientStops: [number, string][][] = []
    const opacityStack: number[] = []
    let depth = 0
    const context = {
      positions, stars, glyphs, bodyRects, gradientStops, gradients: 0, strokes: 0,
      globalAlpha: 1, fillStyle: '',
      setTransform() {},
      createRadialGradient() {
        context.gradients += 1
        const stops: [number, string][] = []
        gradientStops.push(stops)
        return { addColorStop(offset: number, color: string) { stops.push([offset, color]) } }
      },
      fillRect(x: number, y: number, width: number, height: number) { if (depth > 0) bodyRects.push([x, y, width, height]) },
      drawImage() {}, beginPath() {}, moveTo() {}, lineTo() {},
      stroke() { context.strokes += 1 },
      save() { opacityStack.push(context.globalAlpha); depth += 1 },
      restore() { context.globalAlpha = opacityStack.pop() ?? 1; depth -= 1 },
      translate(x: number, y: number) { positions.push([x, y]) },
      fillText(glyph: string, _x: number, y: number) {
        glyphs.push({ glyph, style: context.fillStyle, alpha: context.globalAlpha })
        if (depth === 0) stars.push(y)
      },
    }
    const element = {
      width: 0, height: 0, dataset: {}, context,
      setAttribute() {}, getContext: () => context,
      remove() { mounted.splice(mounted.indexOf(element), 1) },
    }
    return element
  }
  const doc = {
    hidden: false,
    createElement() { const element = canvas(); canvases.push(element); return element },
    body: { append(element: ReturnType<typeof canvas>) { mounted.push(element) } },
    addEventListener(name: string, listener: () => void) { listeners.set(name, listener) },
    removeEventListener(name: string) { listeners.delete(name) },
  }
  install('document', doc)
  install('window', {
    innerWidth: 1200, innerHeight: 800, devicePixelRatio: 2,
    addEventListener(name: string, listener: () => void) { listeners.set(name, listener) },
    removeEventListener(name: string) { listeners.delete(name) },
  })
  const motion = {
    matches: false,
    addEventListener(_name: string, listener: () => void) { listeners.set('motion:change', listener) },
    removeEventListener() { listeners.delete('motion:change') },
  }
  install('matchMedia', () => motion)
  install('requestAnimationFrame', (callback: (now: number) => void) => {
    frames.set(++nextFrame, callback)
    return nextFrame
  })
  install('cancelAnimationFrame', (id: number) => { frames.delete(id) })
  return {
    doc, canvases, mounted, frames,
    visibility() { listeners.get('visibilitychange')?.() },
    reduceMotion(matches: boolean) { motion.matches = matches; listeners.get('motion:change')?.() },
    step(now: number) {
      const pending = [...frames.values()]
      frames.clear()
      for (const callback of pending) callback(now)
    },
    reset() {
      for (const element of canvases) {
        element.context.positions.length = 0
        element.context.stars.length = 0
        element.context.glyphs.length = 0
        element.context.bodyRects.length = 0
        element.context.strokes = 0
      }
    },
    restore() {
      for (const [key, descriptor] of originals) {
        if (descriptor) Object.defineProperty(globalThis, key, descriptor)
        else Reflect.deleteProperty(globalThis, key)
      }
    },
  }
}

test('count updates include 0 and 12 without replacing the mounted canvas, even with motion paused', () => {
  const env = environment()
  const scene = new AbyssScene(0)
  try {
    const main = env.mounted[0]!
    for (const count of [6, 0, 1, 12]) {
      env.reset()
      scene.setCount(count)
      assert.equal(main.context.positions.length, count)
      assert.equal(main.context.stars.length, DEFAULT_STAR_COUNT)
      assert.deepEqual(env.mounted, [main])
      assert.equal(env.frames.size, 0)
    }
  } finally { scene.dispose(); env.restore() }
})

test('changing intensity and resuming a hidden page keep the current swimming positions', () => {
  const env = environment()
  const scene = new AbyssScene(65, 2)
  try {
    env.step(100)
    env.reset()
    env.step(140)
    const before = [...env.mounted[0]!.context.positions]
    env.reset()
    scene.setIntensity(25)
    assert.deepEqual(env.mounted[0]!.context.positions, before)
    env.doc.hidden = true
    env.visibility()
    assert.equal(env.frames.size, 0)
    env.step(100_000)
    env.doc.hidden = false
    env.reset()
    env.visibility()
    assert.deepEqual(env.mounted[0]!.context.positions, before)
  } finally { scene.dispose(); env.restore() }
})

test('stars keep wrapping inside the viewport after several minutes of animation', () => {
  const env = environment()
  const scene = new AbyssScene(65, 0)
  try {
    for (let frame = 1; frame <= 3_100; frame += 1) { env.reset(); env.step(frame * 100) }
    const stars = env.mounted[0]!.context.stars
    assert.equal(stars.length, DEFAULT_STAR_COUNT)
    assert.ok(stars.every(y => y >= 0 && y < 800))
  } finally { scene.dispose(); env.restore() }
})

test('speed changes preserve the current colors and double the animation rate at 200 percent', () => {
  function sample(intensity: number, timestamps: number[]) {
    const env = environment()
    const scene = new AbyssScene(intensity, 1)
    try {
      for (const now of timestamps) { env.reset(); env.step(now) }
      return {
        positions: [...env.mounted[0]!.context.positions],
        glyphs: [...env.mounted[0]!.context.glyphs],
      }
    } finally { scene.dispose(); env.restore() }
  }
  assert.deepEqual(sample(100, [100, 140, 180]), sample(200, [100, 140]))

  const env = environment()
  const scene = new AbyssScene(100, 1)
  try {
    env.step(100)
    env.reset()
    env.step(140)
    const before = [...env.mounted[0]!.context.glyphs]
    env.reset()
    scene.setIntensity(0)
    assert.deepEqual(env.mounted[0]!.context.glyphs, before)
    assert.equal(env.frames.size, 0)
  } finally { scene.dispose(); env.restore() }
})

test('appearance updates scale the jellyfish without shifting their centers or replacing resources', () => {
  const env = environment()
  const scene = new AbyssScene(0, 1)
  try {
    env.reset()
    scene.setCount(1)
    const main = env.mounted[0]!
    const beforePosition = [...main.context.positions]
    const beforeWidth = main.context.bodyRects[0]![2]!
    const canvases = [...env.canvases]
    const gradientCounts = env.canvases.map(canvas => canvas.context.gradients)
    env.reset()
    scene.setAppearance({ brightness: 80, size: 150, stars: 60 })
    assert.deepEqual(main.context.positions, beforePosition)
    assert.ok(Math.abs(main.context.bodyRects[0]![2]! / beforeWidth - 1.5) < 1e-10)
    assert.deepEqual(env.canvases, canvases)
    assert.deepEqual(env.canvases.map(canvas => canvas.context.gradients), gradientCounts)
    assert.deepEqual(env.canvases.map(canvas => [canvas.width, canvas.height]), [
      [2400, 1600], [1200, 800], [128, 128], [128, 128],
    ])
  } finally { scene.dispose(); env.restore() }
})

test('star density and brightness have independent zero states', () => {
  const env = environment()
  const scene = new AbyssScene(100, 1)
  try {
    const main = env.mounted[0]!
    env.reset()
    scene.setAppearance({ brightness: 80, size: 100, stars: 0 })
    assert.equal(main.context.stars.length, 0)
    assert.equal(main.context.positions.length, 1)
    env.reset()
    scene.setAppearance({ brightness: 80, size: 100, stars: 100 })
    assert.equal(main.context.stars.length, 240)
    env.reset()
    scene.setAppearance({ brightness: 0, size: 100, stars: 100 })
    assert.equal(main.context.stars.length, 240)
    assert.equal(main.context.glyphs.length, 240)
    assert.equal(main.context.positions.length, 0)
    assert.equal(env.frames.size, 1)
    env.reset()
    scene.setAppearance({ brightness: 0, size: 100, stars: 0 })
    assert.equal(main.context.glyphs.length, 0)
    assert.equal(env.frames.size, 0)
    scene.setAppearance({ brightness: 80, size: 100, stars: 0 })
    scene.setCount(0)
    assert.equal(env.frames.size, 0)
  } finally { scene.dispose(); env.restore() }
})

test('appearance and count changes keep an active clock and star brightness intact', () => {
  const env = environment()
  const scene = new AbyssScene(100, 1)
  try {
    env.step(100)
    const frameId = [...env.frames.keys()]
    env.reset()
    scene.setAppearance({ brightness: 20, size: 100, stars: 60 })
    const dimStars = env.mounted[0]!.context.glyphs.slice(0, DEFAULT_STAR_COUNT)
    assert.deepEqual([...env.frames.keys()], frameId)
    env.reset()
    scene.setAppearance({ brightness: 100, size: 100, stars: 60 })
    assert.deepEqual(env.mounted[0]!.context.glyphs.slice(0, DEFAULT_STAR_COUNT), dimStars)
    scene.setCount(2)
    assert.deepEqual([...env.frames.keys()], frameId)
    env.reset()
    env.step(140)
    assert.notDeepEqual(env.mounted[0]!.context.glyphs.slice(0, DEFAULT_STAR_COUNT), dimStars)
  } finally { scene.dispose(); env.restore() }
})

test('reduced motion freezes the current positions and resumes without a time jump', () => {
  const env = environment()
  const scene = new AbyssScene(100, 1)
  try {
    env.step(100)
    env.reset()
    env.step(140)
    const positions = [...env.mounted[0]!.context.positions]
    env.reset()
    env.reduceMotion(true)
    assert.deepEqual(env.mounted[0]!.context.positions, positions)
    assert.equal(env.frames.size, 0)
    env.reduceMotion(false)
    env.reset()
    env.step(100_000)
    assert.deepEqual(env.mounted[0]!.context.positions, positions)
  } finally { scene.dispose(); env.restore() }
})

test('model 1.0 restores the original star palette, deep background, and dotted tentacles', () => {
  const env = environment()
  const scene = new AbyssScene(0, 1, { brightness: 80, size: 100, stars: 60, model: '1.0' })
  try {
    const main = env.mounted[0]!
    env.reset()
    scene.setCount(1)
    assert.equal(main.context.stars.length, 125)
    assert.deepEqual(main.context.glyphs[0], {
      glyph: '*', style: `rgba(189, 222, 255, ${(0.08 + 0.22 * 0.55) * (0.3 + 0.65 * 0.7)})`, alpha: 1,
    })
    assert.equal(main.context.positions[0]![0], 288)
    assert.equal(main.context.strokes, 0)
    assert.deepEqual(env.canvases[1]!.context.gradientStops[0], [
      [0, '#123d66'], [0.55, '#0a2346'], [1, '#030817'],
    ])
    assert.deepEqual(main.context.gradientStops[0], [
      [0, 'rgba(3, 8, 23, 0.37)'], [1, 'rgba(3, 8, 23, 0)'],
    ])
    env.reset()
    scene.setAppearance({ brightness: 0, size: 50, stars: 100, model: '1.0' })
    assert.equal(main.context.stars.length, 208)
    assert.equal(main.context.positions.length, 0)
  } finally { scene.dispose(); env.restore() }
})

test('switching models reuses the running canvas and restores exactly the same 2.0 drawing at the same time', () => {
  const env = environment()
  const scene = new AbyssScene(100, 1)
  try {
    const main = env.mounted[0]!
    env.step(100)
    env.reset()
    env.step(140)
    const before = {
      positions: [...main.context.positions],
      glyphs: [...main.context.glyphs],
      rectangles: [...main.context.bodyRects],
      strokes: main.context.strokes,
    }
    const canvases = [...env.canvases]
    const clock = [...env.frames.keys()]
    scene.setAppearance({ brightness: 80, size: 100, stars: 60, model: '1.0' })
    assert.deepEqual([...env.frames.keys()], clock)
    env.reset()
    scene.setAppearance({ brightness: 80, size: 100, stars: 60, model: '2.0' })
    assert.deepEqual({
      positions: main.context.positions,
      glyphs: main.context.glyphs,
      rectangles: main.context.bodyRects,
      strokes: main.context.strokes,
    }, before)
    assert.deepEqual(env.canvases, canvases)
    assert.deepEqual(env.mounted, [main])
    assert.deepEqual([...env.frames.keys()], clock)
    assert.equal(main.context.strokes, 11)
  } finally { scene.dispose(); env.restore() }
})

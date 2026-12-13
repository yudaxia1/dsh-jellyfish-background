import assert from 'node:assert/strict'
import test from 'node:test'
import { createController, readSettings, STORAGE_KEY, THEME_ID, writeSettings } from '../src/client/controller.ts'
import { DEFAULT_PREFERENCES, type BackgroundPreferences } from '../src/client/preferences.ts'

function harness(initial: Partial<BackgroundPreferences> = {}, preference = 'dark') {
  let snapshot = {
    active: { id: preference }, preference,
    themes: [{ id: 'light' }, { id: 'dark' }, { id: 'ocean' }, { id: THEME_ID }],
  }
  const calls = {
    mounted: [] as BackgroundPreferences[], synced: [] as BackgroundPreferences[], saved: [] as BackgroundPreferences[],
    themes: [] as string[], speeds: [] as number[], counts: [] as number[], appearance: [] as BackgroundPreferences[],
    transparency: [] as number[], disposed: 0, cleared: 0,
  }
  const controller = createController({
    initial: { ...DEFAULT_PREFERENCES, ...initial },
    theme: {
      getTheme: () => snapshot,
      setTheme(id: string) {
        calls.themes.push(id)
        snapshot = { ...snapshot, active: { id }, preference: id }
      },
    },
    sync: settings => { calls.synced.push({ ...settings }) },
    save: settings => { calls.saved.push({ ...settings }) },
    mount(settings) {
      calls.mounted.push({ ...settings })
      return {
        dispose() { calls.disposed += 1 },
        setIntensity(value) { calls.speeds.push(value) },
        setCount(value) { calls.counts.push(value) },
        setAppearance(value) { calls.appearance.push({ ...value }) },
      }
    },
    applyTransparency: value => { calls.transparency.push(value) },
    clearAppearance: () => { calls.cleared += 1 },
  })
  return {
    controller, calls,
    chooseTheme(id: string) {
      snapshot = { ...snapshot, active: { id }, preference: id }
      controller.onThemeChange(snapshot)
    },
    unregisterTheme(id: string) {
      snapshot = { ...snapshot, themes: snapshot.themes.filter(entry => entry.id !== id) }
    },
  }
}

function replaceStorage(descriptor: PropertyDescriptor) {
  const original = Object.getOwnPropertyDescriptor(globalThis, 'localStorage')
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, ...descriptor })
  return () => {
    if (original) Object.defineProperty(globalThis, 'localStorage', original)
    else Reflect.deleteProperty(globalThis, 'localStorage')
  }
}

test('delayed startup honors an off switch and control changes made before DSH is ready', () => {
  const { controller, calls } = harness()
  controller.update({ enabled: false, count: 0, intensity: 0 })
  assert.equal(calls.mounted.length, 0)
  assert.equal(calls.themes.length, 0)
  assert.equal(calls.saved.length, 1)
  controller.start()
  controller.start()
  assert.equal(calls.mounted.length, 0)
  assert.equal(calls.synced.at(-1)?.enabled, false)
  controller.update({ enabled: true })
  assert.deepEqual(calls.mounted, [{ ...DEFAULT_PREFERENCES, count: 0, intensity: 0 }])
  assert.deepEqual(calls.themes, [THEME_ID])
  controller.dispose()
})

test('live zero-valued controls update the existing scene and persist without replacing it', () => {
  const { controller, calls } = harness()
  controller.start()
  const patch = { intensity: 0, count: 0, brightness: 0, stars: 0, transparency: 0, size: 50 }
  controller.update(patch)
  assert.equal(calls.mounted.length, 1)
  assert.equal(calls.disposed, 0)
  assert.deepEqual(calls.speeds, [0])
  assert.deepEqual(calls.counts, [0])
  assert.deepEqual(calls.transparency, [70, 0])
  assert.deepEqual(calls.appearance, [{ ...DEFAULT_PREFERENCES, ...patch }])
  assert.deepEqual(calls.saved, [{ ...DEFAULT_PREFERENCES, ...patch }])
  assert.deepEqual(calls.synced.at(-1), calls.saved[0])
  controller.dispose()
})

test('changing settings while disabled takes effect on the next enable', () => {
  const { controller, calls } = harness({ enabled: false })
  controller.start()
  controller.update({ count: 12, brightness: 0, stars: 0, transparency: 0 })
  assert.equal(calls.mounted.length, 0)
  assert.equal(calls.transparency.length, 0)
  controller.update({ enabled: true })
  assert.deepEqual(calls.mounted, [{ ...DEFAULT_PREFERENCES, count: 12, brightness: 0, stars: 0, transparency: 0 }])
  assert.deepEqual(calls.transparency, [0])
  controller.dispose()
})

test('cross-tab updates synchronize the UI and scene without writing back to storage', () => {
  const { controller, calls } = harness()
  controller.start()
  const remote = { ...DEFAULT_PREFERENCES, count: 0, intensity: 0, brightness: 45 }
  controller.update(remote, false)
  assert.deepEqual(calls.saved, [])
  assert.deepEqual(calls.synced.at(-1), remote)
  assert.deepEqual(calls.counts, [0])
  assert.deepEqual(calls.speeds, [0])
  controller.update({ ...remote, enabled: false }, false)
  assert.equal(calls.disposed, 1)
  assert.equal(calls.cleared, 1)
  assert.deepEqual(calls.saved, [])
  controller.dispose()
})

test('disabling restores a registered previous theme and disposes the scene once', () => {
  const { controller, calls } = harness({}, 'ocean')
  controller.start()
  controller.update({ enabled: false })
  controller.dispose()
  controller.dispose()
  assert.deepEqual(calls.themes, [THEME_ID, 'ocean'])
  assert.equal(calls.disposed, 1)
  assert.equal(calls.cleared, 1)
})

test('disabling falls back to system when the remembered theme was unregistered', () => {
  const { controller, calls, unregisterTheme } = harness({}, 'ocean')
  controller.start()
  unregisterTheme('ocean')
  controller.update({ enabled: false })
  assert.deepEqual(calls.themes, [THEME_ID, 'system'])
  controller.dispose()
})

test('an external theme choice is remembered while the background palette is restored asynchronously', async () => {
  const { controller, calls, chooseTheme } = harness()
  controller.start()
  chooseTheme('light')
  assert.deepEqual(calls.themes, [THEME_ID])
  await Promise.resolve()
  assert.deepEqual(calls.themes, [THEME_ID, THEME_ID])
  controller.update({ enabled: false })
  assert.equal(calls.themes.at(-1), 'light')
  controller.dispose()
})

test('a queued theme restoration cannot reactivate a disposed controller', async () => {
  const { controller, calls, chooseTheme } = harness()
  controller.start()
  chooseTheme('light')
  controller.dispose()
  const savedBefore = calls.saved.length
  const syncBefore = calls.synced.length
  controller.start()
  controller.update({ enabled: true, count: 12 })
  await Promise.resolve()
  assert.deepEqual(calls.themes, [THEME_ID])
  assert.equal(calls.mounted.length, 1)
  assert.equal(calls.disposed, 1)
  assert.equal(calls.saved.length, savedBefore)
  assert.equal(calls.synced.length, syncBefore)
})

test('blocked localStorage access leaves the effect safely off and never throws on save', () => {
  const restore = replaceStorage({ get() { throw new Error('Storage denied') } })
  try {
    assert.deepEqual(readSettings(), { ...DEFAULT_PREFERENCES, enabled: false })
    assert.doesNotThrow(() => writeSettings({ ...DEFAULT_PREFERENCES, count: 0 }))
  } finally { restore() }
})

test('storage writes preserve zero values, record the current schema, and tolerate quota failure', () => {
  const values = new Map<string, string>()
  const storage = {
    getItem(key: string) { return values.get(key) ?? null },
    setItem(key: string, value: string) { values.set(key, value) },
  }
  const restore = replaceStorage({ value: storage })
  try {
    const settings = { ...DEFAULT_PREFERENCES, intensity: 0, count: 0, brightness: 0, stars: 0, transparency: 0 }
    writeSettings(settings)
    assert.deepEqual(JSON.parse(values.get(STORAGE_KEY)!), { version: 2, ...settings })
    assert.deepEqual(readSettings(), settings)
    storage.setItem = () => { throw new Error('Quota exceeded') }
    assert.doesNotThrow(() => writeSettings(settings))
    assert.deepEqual(readSettings(), settings)
  } finally { restore() }
})

test('a model change updates the current scene and theme without resetting parameters', () => {
  const { controller, calls } = harness({ intensity: 37, count: 8 })
  controller.start()
  controller.update({ model: '1.0' })
  assert.equal(calls.mounted.length, 1)
  assert.equal(calls.appearance.at(-1)?.model, '1.0')
  assert.equal(calls.appearance.at(-1)?.intensity, 37)
  assert.equal(calls.saved.at(-1)?.count, 8)
  assert.equal(calls.transparency.length, 2)
  controller.update({ model: '2.0' }, false)
  assert.equal(calls.appearance.at(-1)?.model, '2.0')
  assert.equal(calls.saved.length, 1)
  controller.dispose()
})

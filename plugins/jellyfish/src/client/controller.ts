import { DEFAULT_PREFERENCES, normalizePreferences, parsePreferences, type BackgroundPreferences } from './preferences.ts'

export const THEME_ID = 'dsh-abyss-jellyfish'
export const STORAGE_KEY = 'dsh-background-style-plugin:settings'

export function readSettings(): BackgroundPreferences {
  try {
    return parsePreferences(typeof localStorage === 'undefined' ? null : localStorage.getItem(STORAGE_KEY))
  } catch {
    // A denied localStorage getter can throw before getItem() is called.
    return { ...DEFAULT_PREFERENCES, enabled: false }
  }
}

export function writeSettings(settings: BackgroundPreferences): void {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ version: 2, ...settings }))
    }
  } catch {
    // The current tab remains usable when storage is blocked or full.
  }
}

interface ThemeSnapshot {
  active: { id: string }
  preference: string
  themes: readonly { id: string }[]
}

interface Scene {
  dispose(): void
  setIntensity(speed: number): void
  setCount(count: number): void
  setAppearance(settings: BackgroundPreferences): void
}

interface Dependencies {
  theme: { getTheme(): ThemeSnapshot; setTheme(id: string): void }
  initial: BackgroundPreferences
  sync(settings: BackgroundPreferences): void
  save(settings: BackgroundPreferences): void
  mount(settings: BackgroundPreferences): Scene | void
  applyTransparency(transparency: number, model: BackgroundPreferences['model']): void
  clearAppearance(): void
}

/** Keep requested settings independent from the time at which DSH finishes loading. */
export function createController(deps: Dependencies) {
  const { theme } = deps
  let settings = deps.initial
  let ready = false
  let active = false
  let disposed = false
  let restoring = false
  let previous = 'system'
  let scene: Scene | void

  const sync = (): void => { deps.sync(settings) }
  const disable = (): void => {
    if (!active) return
    active = false
    scene?.dispose()
    scene = undefined
    deps.clearAppearance()
    const current = theme.getTheme()
    if (current.active.id === THEME_ID) {
      theme.setTheme(current.themes.some(entry => entry.id === previous) ? previous : 'system')
    }
  }
  const reconcile = (before: BackgroundPreferences): void => {
    if (!ready || disposed) return
    if (!settings.enabled) return disable()
    if (!active) {
      const current = theme.getTheme()
      previous = current.active.id === THEME_ID ? 'system' : current.preference
      scene = deps.mount(settings)
      active = true
      deps.applyTransparency(settings.transparency, settings.model)
      theme.setTheme(THEME_ID)
      return
    }
    if (settings.transparency !== before.transparency || settings.model !== before.model) {
      deps.applyTransparency(settings.transparency, settings.model)
    }
    if (settings.intensity !== before.intensity) scene?.setIntensity(settings.intensity)
    if (settings.count !== before.count) scene?.setCount(settings.count)
    if (settings.model !== before.model || settings.brightness !== before.brightness || settings.size !== before.size || settings.stars !== before.stars) {
      scene?.setAppearance(settings)
    }
  }
  return {
    sync,
    start(): void {
      if (ready || disposed) return
      ready = true
      reconcile(settings)
      sync()
    },
    update(patch: Partial<BackgroundPreferences>, save = true): void {
      if (disposed) return
      const before = settings
      settings = normalizePreferences({ ...before, ...patch })
      reconcile(before)
      sync()
      if (save) deps.save(settings)
    },
    onThemeChange(snapshot: ThemeSnapshot): void {
      if (!active || snapshot.active.id === THEME_ID) return
      previous = snapshot.preference
      if (restoring) return
      restoring = true
      queueMicrotask(() => {
        restoring = false
        if (active && theme.getTheme().active.id !== THEME_ID) theme.setTheme(THEME_ID)
      })
    },
    dispose(): void {
      disposed = true
      disable()
    },
  }
}

export const DEFAULT_INTENSITY = 100
export const DEFAULT_COUNT = 6
export const DEFAULT_BRIGHTNESS = 80
export const DEFAULT_SIZE = 100
export const DEFAULT_STARS = 60
export const DEFAULT_TRANSPARENCY = 70
export const MAX_COUNT = 12

export interface BackgroundPreferences {
  enabled: boolean
  model: '1.0' | '2.0'
  /** Swimming speed as a percentage; zero keeps the scene still. */
  intensity: number
  count: number
  brightness: number
  size: number
  stars: number
  transparency: number
}

export const DEFAULT_PREFERENCES: Readonly<BackgroundPreferences> = Object.freeze({
  enabled: true,
  model: '2.0',
  intensity: DEFAULT_INTENSITY,
  count: DEFAULT_COUNT,
  brightness: DEFAULT_BRIGHTNESS,
  size: DEFAULT_SIZE,
  stars: DEFAULT_STARS,
  transparency: DEFAULT_TRANSPARENCY,
})

function bounded(value: unknown, minimum: number, maximum: number, fallback: number): number {
  return typeof value === 'number' && Number.isFinite(value)
    ? Math.min(maximum, Math.max(minimum, Math.round(value))) : fallback
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

export function normalizeIntensity(value: unknown): number {
  return bounded(value, 0, 200, DEFAULT_INTENSITY)
}

export function normalizeCount(value: unknown): number {
  return bounded(value, 0, MAX_COUNT, DEFAULT_COUNT)
}

/** Normalize current settings without applying a legacy speed conversion. */
export function normalizePreferences(value: unknown): BackgroundPreferences {
  const record = isRecord(value) ? value : {}
  return {
    enabled: record.enabled === undefined ? DEFAULT_PREFERENCES.enabled : record.enabled === true,
    model: record.model === '1.0' || record.model === '2.0' ? record.model : DEFAULT_PREFERENCES.model,
    intensity: normalizeIntensity(record.intensity),
    count: normalizeCount(record.count),
    brightness: bounded(record.brightness, 0, 100, DEFAULT_BRIGHTNESS),
    size: bounded(record.size, 50, 150, DEFAULT_SIZE),
    stars: bounded(record.stars, 0, 100, DEFAULT_STARS),
    transparency: bounded(record.transparency, 0, 100, DEFAULT_TRANSPARENCY),
  }
}

/** Read versioned settings and migrate the original combined motion-strength control. */
export function parsePreferences(raw: string | null): BackgroundPreferences {
  if (raw === null) return { ...DEFAULT_PREFERENCES }
  try {
    const parsed: unknown = JSON.parse(raw)
    if (isRecord(parsed)) {
      const current = parsed.version === 2
        || ['model', 'brightness', 'size', 'stars', 'transparency'].some(key => Object.hasOwn(parsed, key))
      if (current) return normalizePreferences(parsed)

      // v0.1 used a 0–100 control with swimming rate 0.4 + 0.008 * strength.
      // Preserve its stopped state and approximate its previous nonzero rate.
      const oldStrength = bounded(parsed.intensity, 0, 100, 65)
      return normalizePreferences({
        ...parsed,
        enabled: parsed.enabled === true,
        model: '1.0',
        intensity: oldStrength === 0 ? 0 : Math.round((0.4 + 0.008 * oldStrength) * 100),
        brightness: Math.min(100, Math.round((0.26 + 0.0072 * oldStrength) / (0.26 + 0.0072 * 65) * 80)),
      })
    }
  } catch {
    // Corrupt preferences leave the background disabled until the user enables it.
  }
  return { ...DEFAULT_PREFERENCES, enabled: false }
}

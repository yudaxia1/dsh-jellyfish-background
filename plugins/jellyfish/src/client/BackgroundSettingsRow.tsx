import type { PropsLocale, PropsRuntime, PropsStore } from '@deepseek-ai/dsh-client-ui-slots'
import type {} from '@deepseek-ai/dsh-client-ui-settings/client'
import type { createBackgroundSettingsStore } from './settings-store.ts'
import css from './BackgroundSettingsRow.module.css'
import { DEFAULT_PREFERENCES, MAX_COUNT, type BackgroundPreferences } from './preferences.ts'
import type { BackgroundKey } from './locales.ts'

/** Settings writes supplied by the plugin body. */
export interface BackgroundSettingsInjected {
  update(patch: Partial<BackgroundPreferences>): void
}

type Props = PropsRuntime<'settings.general.item'>
  & PropsStore<ReturnType<typeof createBackgroundSettingsStore>>
  & PropsLocale<'background.abyss'>
  & BackgroundSettingsInjected

type Preset = {
  id: string
  title: BackgroundKey
  hint: BackgroundKey
  settings: Omit<BackgroundPreferences, 'model'>
}

const PRESETS: readonly Preset[] = [
  {
    id: 'quiet', title: 'presetQuiet', hint: 'presetQuietHint',
    settings: { enabled: true, intensity: 60, count: 4, brightness: 60, size: 100, stars: 40, transparency: 70 },
  },
  {
    id: 'dream', title: 'presetDream', hint: 'presetDreamHint',
    settings: { enabled: true, intensity: 100, count: 9, brightness: 95, size: 110, stars: 75, transparency: 80 },
  },
  {
    id: 'minimal', title: 'presetMinimal', hint: 'presetMinimalHint',
    settings: { enabled: true, intensity: 35, count: 0, brightness: 60, size: 100, stars: 45, transparency: 55 },
  },
]

const CONTROLS = [
  { field: 'count', hint: 'countHint', min: 0, max: MAX_COUNT, unit: '' },
  { field: 'intensity', hint: 'intensityHint', min: 0, max: 200, unit: '%' },
  { field: 'brightness', hint: 'brightnessHint', min: 0, max: 100, unit: '%' },
  { field: 'size', hint: 'sizeHint', min: 50, max: 150, unit: '%' },
  { field: 'stars', hint: 'starsHint', min: 0, max: 100, unit: '%' },
  { field: 'transparency', hint: 'transparencyHint', min: 0, max: 100, unit: '%' },
] as const

/** Compact, responsive atmosphere presets and independent scene controls. */
export function BackgroundSettingsRow({ t, useStore, update }: Props) {
  const settings = useStore(state => state)

  return <section className={css.row} aria-label={t('title')}>
    <div className={css.header}>
      <div className={css.copy}>
        <div className={css.title}>{t('title')}</div>
        <div className={css.description}>{t('description')}</div>
      </div>
      <label className={css.toggle}>
        <input type="checkbox" checked={settings.enabled} aria-label={t('enable')}
          onChange={event => { update({ enabled: event.currentTarget.checked }) }} />
        <span className={css.switchTrack} aria-hidden="true" />
      </label>
    </div>

    <div className={css.modelSelector} role="group" aria-label={t('model')}>
      <button type="button" className={css.modelOption} aria-pressed={settings.model === '1.0'}
        onClick={() => { update({ model: '1.0' }) }}>
        <span>{t('modelClassic')}</span><span className={css.modelHint}> · {t('modelClassicHint')}</span>
      </button>
      <button type="button" className={css.modelOption} aria-pressed={settings.model === '2.0'}
        onClick={() => { update({ model: '2.0' }) }}>
        <span>{t('modelFlow')}</span><span className={css.modelHint}> · {t('modelFlowHint')}</span>
      </button>
    </div>

    <div className={css.presets} role="group" aria-label={t('presets')}>
      {PRESETS.map(preset => {
        const selected = Object.entries(preset.settings).every(([key, value]) => settings[key as keyof BackgroundPreferences] === value)
        return <button type="button" key={preset.id} className={css.preset} data-preset={preset.id}
          aria-pressed={selected} onClick={() => { update({ ...preset.settings }) }}>
          <span className={css.presetArt} aria-hidden="true">
            <span className={css.jellyBell} />
            <span className={css.jellySmall} />
          </span>
          <span className={css.presetTitle}>{t(preset.title)}</span>
          <span className={css.presetHint}>{t(preset.hint)}</span>
        </button>
      })}
    </div>

    <div className={css.controls}>
      {CONTROLS.map(control => <label key={control.field} className={css.control}>
        <span className={css.controlHeading}>
          <span>{t(control.field)}</span>
          <output>{settings[control.field]}{control.unit}</output>
        </span>
        <input type="range" min={control.min} max={control.max} step="1"
          value={settings[control.field]} aria-label={t(control.field)}
          onChange={event => { update({ [control.field]: Number(event.currentTarget.value) }) }} />
        <span className={css.hint}>{t(control.hint)}</span>
      </label>)}
    </div>

    <div className={css.footer}>
      <span className={css.savedHint}>{t('savedHint')}</span>
      <button type="button" className={css.reset} title={t('resetHint')}
        onClick={() => { update({ ...DEFAULT_PREFERENCES, enabled: settings.enabled, model: settings.model }) }}>{t('reset')}</button>
    </div>
  </section>
}

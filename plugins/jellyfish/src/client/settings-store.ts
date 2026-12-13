import { defineStore, type EngineStoreHandle } from '@deepseek-ai/dsh-client-store'
import { DEFAULT_PREFERENCES, type BackgroundPreferences } from './preferences.ts'

/** State mirrored into the settings row by this plugin. */
export type BackgroundSettingsState = BackgroundPreferences

type BackgroundSettingsActions = {
  sync: (draft: BackgroundSettingsState, settings: BackgroundPreferences) => void
}

/** Declare the settings row's only write path. */
export function createBackgroundSettingsStore(): EngineStoreHandle<BackgroundSettingsState, BackgroundSettingsActions> {
  return defineStore({
    init: (): BackgroundSettingsState => ({ ...DEFAULT_PREFERENCES, enabled: false }),
    actions: {
      sync: (draft, settings: BackgroundPreferences) => {
        Object.assign(draft, settings)
      },
    },
  })
}

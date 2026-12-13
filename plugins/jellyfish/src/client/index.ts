/** Full-window animated background and feature-owned General settings row. */
import type { Context as ClientContext } from '@deepseek-ai/cordis'
import type { BoundActions } from '@deepseek-ai/dsh-client-ui-slots'
import type {} from '@deepseek-ai/dsh-client-ui-theme/client'
import type {} from '@deepseek-ai/dsh-client-ui-renderer/client'
import type {} from '@deepseek-ai/dsh-client-locale/client'
import type {} from '@deepseek-ai/dsh-client-ui-settings/client'
import { BackgroundSettingsRow, type BackgroundSettingsInjected } from './BackgroundSettingsRow.tsx'
import { createBackgroundSettingsStore } from './settings-store.ts'
import { en, zh, type BackgroundKey } from './locales.ts'
import { AbyssScene } from './scene.ts'
import { createController, readSettings, writeSettings, STORAGE_KEY, THEME_ID } from './controller.ts'

declare module '@deepseek-ai/dsh-client-ui-slots' {
  interface LocaleNamespaceMap {
    /** Text for the deep-sea background settings row. */
    'background.abyss': BackgroundKey
  }
}

const THEME_TOKENS = {
  '--dsw-alias-bg-base': 'rgb(5 14 34 / var(--abyss-base, 0.24))',
  '--dsw-alias-bg-layer-1': 'rgb(9 22 47 / var(--abyss-panel, 0.74))',
  '--dsw-alias-bg-layer-2': 'rgb(12 27 55 / 0.8)',
  '--dsw-alias-bg-layer-3': 'rgb(15 31 58 / 0.87)',
  '--dsw-alias-bg-overlay': 'rgb(14 26 50 / 0.95)',
  '--dsw-alias-bg-module-platform': 'rgb(17 34 62 / 0.82)',
  '--dsw-alias-bg-document-preview': 'rgb(10 21 42 / 0.9)',
  '--dsw-alias-markdown-code-block': 'rgb(7 19 41 / 0.86)',
  '--dsw-alias-markdown-code-block-banner': 'rgb(12 26 53 / 0.9)',
  '--dsw-specific-sidebar-fill': 'rgb(6 16 38 / var(--abyss-sidebar, 0.66))',
  '--dsw-specific-input-major': 'rgb(13 31 62 / var(--abyss-card, 0.7))',
  '--dsw-alias-label-primary': '#e9f3ff',
  '--dsw-alias-label-secondary': '#a8bfd9',
  '--dsw-alias-label-tertiary': '#8da9c9',
  '--dsw-alias-brand-primary': '#88cfff',
  '--dsw-alias-brand-text': '#a9dcff',
  '--dsw-alias-link': '#9ed8ff',
  '--dsw-alias-border-l1': 'rgb(174 216 255 / 0.1)',
  '--dsw-alias-border-l2': 'rgb(174 216 255 / 0.17)',
  '--dsw-alias-border-l3': 'rgb(174 216 255 / 0.23)',
  '--dsw-alias-border-l4': 'rgb(174 216 255 / 0.3)',
  '--dsw-alias-interactive-bg-hover': 'rgb(117 180 239 / 0.14)',
  '--dsw-alias-interactive-bg-active': 'rgb(117 180 239 / 0.22)',
} as const

const PLUGIN_STYLE = `
body[data-dsh-abyss] { background: #030817 !important; }
body[data-dsh-abyss] #root { position: relative; z-index: 1; }
body[data-dsh-abyss] [data-shortcut-modal="settings"] {
  backdrop-filter: blur(16px);
  background-color: rgb(10 23 45 / 0.94);
}
body[data-dsh-abyss] [data-composer-card] {
  backdrop-filter: blur(14px) saturate(115%);
  box-shadow: inset 0 0 0 1px rgb(166 212 255 / 0.19), 0 8px 35px rgb(0 7 25 / 0.22);
}
body[data-dsh-abyss] [data-chat-flow] {
  background: linear-gradient(90deg, transparent, rgb(4 13 35 / 0.42) 8% 92%, transparent);
}
body[data-dsh-abyss] canvas[data-dsh-abyss-canvas] {
  position: fixed; inset: 0; width: 100vw; height: 100vh;
  z-index: 0; pointer-events: none; display: block;
}
`

function applyTransparency(transparency: number, model: '1.0' | '2.0'): void {
  if (typeof document === 'undefined') return
  const style = document.body.style
  // Keep enough fill for legibility even with maximum transparency.
  const t = transparency / 100
  const classic = model === '1.0'
  style.setProperty('--abyss-base', String(classic ? 0.9 - 0.6 * t : 0.66 - 0.62 * t))
  style.setProperty('--abyss-sidebar', String(classic ? 0.96 - 0.4 * t : 0.97 - 0.47 * t))
  style.setProperty('--abyss-panel', String(0.98 - 0.36 * t))
  style.setProperty('--abyss-card', String(0.97 - 0.45 * t))
}

function clearAppearance(): void {
  if (typeof document === 'undefined') return
  document.body.removeAttribute('data-dsh-abyss')
  for (const name of ['base', 'sidebar', 'panel', 'card']) {
    document.body.style.removeProperty(`--abyss-${name}`)
  }
}

export const inject = ['theme', 'slots', 'locale', 'configForms']

export function apply(ctx: ClientContext): void {
  ctx.effect(() => ctx.locale.register('background.abyss', { zh, en }), 'background-style: locales')
  const theme = ctx.theme
  ctx.effect(() => theme.register({ id: THEME_ID, colorScheme: 'dark', tokens: THEME_TOKENS }), 'background-style: theme')
  if (typeof document !== 'undefined') {
    ctx.effect(() => {
      const style = document.createElement('style')
      style.dataset.plugin = 'dsh-background-style-plugin'
      style.textContent = PLUGIN_STYLE
      document.head.append(style)
      return () => { style.remove() }
    }, 'background-style: canvas stylesheet')
  }

  const store = createBackgroundSettingsStore()
  let bound: BoundActions<typeof store> | undefined
  const controller = createController({
    theme,
    initial: readSettings(),
    sync: settings => { bound?.sync(settings) },
    save: writeSettings,
    mount: settings => {
      if (typeof document === 'undefined') return
      const scene = new AbyssScene(settings.intensity, settings.count, settings)
      document.body.setAttribute('data-dsh-abyss', '')
      return scene
    },
    applyTransparency,
    clearAppearance,
  })
  ctx.on('theme/change', controller.onThemeChange)
  if (typeof window !== 'undefined') {
    const onStorage = (event: StorageEvent): void => {
      if (event.key === STORAGE_KEY || event.key === null) controller.update(readSettings(), false)
    }
    ctx.effect(() => {
      window.addEventListener('storage', onStorage)
      return () => { window.removeEventListener('storage', onStorage) }
    }, 'background-style: cross-tab sync')
  }

  ctx.slots.inject('settings.general.item', () => ctx.slots.register({
    name: 'settings.general.item',
    id: 'background-style',
    order: 12,
    store,
    locale: 'background.abyss',
    inject: (actions: BoundActions<typeof store>): BackgroundSettingsInjected => {
      bound = actions
      controller.sync()
      return { update: patch => { controller.update(patch) } }
    },
  }, BackgroundSettingsRow))

  ctx.effect(() => () => {
    bound = undefined
    controller.dispose()
  }, 'background-style: scene cleanup')
  // Wait for DSH to adopt its saved theme, even if another tab changes settings during boot.
  const form = ctx.configForms.get('ui-theme')
  ctx.effect(() => {
    const ready = (): boolean => form.getSnapshot().value !== undefined
    if (ready()) {
      controller.start()
      return () => {}
    }
    const unsubscribe = form.subscribe(() => {
      if (!ready()) return
      unsubscribe()
      controller.start()
    })
    return unsubscribe
  }, 'background-style: initial theme adoption')
}

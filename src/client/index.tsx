import type { ClientContext } from '@deepseek-ai/dsh-client-runtime/client'
import type { SettingsScope } from '@deepseek-ai/dsh-client-runtime/client'
import type {} from '@deepseek-ai/dsh-client-locale/client'
import type {} from '@deepseek-ai/dsh-client-ui-settings/client'
import type {} from '@deepseek-ai/dsh-client-ui-settings-plugins/client'
import type {} from '@deepseek-ai/dsh-client-ui-sidebar/client'
import type { SidebarButtonLayoutSettings } from '../shared.js'
import { PLUGIN_ID, SETTINGS_NAMESPACE } from '../shared.js'
import { LayoutBridge } from './LayoutBridge.js'
import { en, LOCALE_NAMESPACE, zh } from './locales.js'
import { SettingsCard } from './SettingsCard.js'
import { STYLE_TEXT } from './styles.js'

const STYLE_TAG_SELECTOR = `style[data-plugin-css="${PLUGIN_ID}"]`

export const inject = ['slots', 'locale', 'settingsScope']

function installStyles(): () => void {
  const existing = document.head.querySelector<HTMLStyleElement>(STYLE_TAG_SELECTOR)
  if (existing !== null) return () => undefined

  const style = document.createElement('style')
  style.dataset.plugin = PLUGIN_ID
  style.dataset.pluginCss = PLUGIN_ID
  style.textContent = STYLE_TEXT
  document.head.appendChild(style)
  return () => style.remove()
}

function injectedSettings(scope: SettingsScope<SidebarButtonLayoutSettings>) {
  return {
    hooks: { layoutSettings: scope },
    setSetting: <K extends keyof SidebarButtonLayoutSettings>(
      field: K,
      value: SidebarButtonLayoutSettings[K],
    ) => scope.set(field, value),
  }
}

export function apply(ctx: ClientContext): void {
  ctx.effect(() => ctx.locale.register(LOCALE_NAMESPACE, { zh, en }), 'sidebar-button-layout: locale')
  ctx.effect(installStyles, 'sidebar-button-layout: styles')

  const scope = ctx.settingsScope.bind<SidebarButtonLayoutSettings>({
    namespace: SETTINGS_NAMESPACE,
  })
  const injectProps = () => injectedSettings(scope)

  ctx.slots.inject('sidebar.footer.action', () =>
    ctx.slots.register(
      {
        name: 'sidebar.footer.action',
        id: 'sidebar-button-layout-controller',
        order: -10_000,
        inject: injectProps,
      },
      LayoutBridge,
    ),
  )

  ctx.slots.inject('settings.plugin.item', () =>
    ctx.slots.register(
      {
        name: 'settings.plugin.item',
        key: SETTINGS_NAMESPACE,
        locale: LOCALE_NAMESPACE,
        inject: injectProps,
      },
      SettingsCard,
    ),
  )
}

import type { Context } from '@deepseek-ai/cordis'
import type { SettingsNamespace } from '@deepseek-ai/dsh-settings'
import Schema from '@deepseek-ai/schemastery'
import { SETTINGS_NAMESPACE, type SidebarButtonLayoutSettings } from './shared.js'
import { SidebarButtonLayoutSchema } from './settings-schema.js'

export const name = 'dsh-sidebar-button-layout'
export const inject = ['settings']
export const Config = Schema.object({})

export type { SidebarButtonLayoutMode, SidebarButtonLayoutSettings } from './shared.js'

export function apply(ctx: Context): void {
  ctx.settings.register(
    SETTINGS_NAMESPACE as unknown as SettingsNamespace,
    SidebarButtonLayoutSchema as Schema<SidebarButtonLayoutSettings>,
  )
}

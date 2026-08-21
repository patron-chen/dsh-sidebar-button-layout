import type { SettingsScopeSnapshot } from '@deepseek-ai/dsh-client-runtime/client';
import type { SnapshotSelectorHook } from '@deepseek-ai/dsh-client-ui-slots';
import { type SidebarButtonLayoutSettings } from '../shared.js';
import type { LocaleKey } from './locales.js';
export interface SettingsCardProps {
    t: (key: LocaleKey) => string;
    useLayoutSettings: SnapshotSelectorHook<SettingsScopeSnapshot<SidebarButtonLayoutSettings>>;
    setSetting: <K extends keyof SidebarButtonLayoutSettings>(field: K, value: SidebarButtonLayoutSettings[K]) => Promise<void>;
}
export declare function SettingsCard({ t, useLayoutSettings, setSetting, }: SettingsCardProps): JSX.Element;

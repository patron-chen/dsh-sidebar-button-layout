import type { SettingsScopeSnapshot } from '@deepseek-ai/dsh-client-runtime/client';
import type { SnapshotSelectorHook } from '@deepseek-ai/dsh-client-ui-slots';
import { type SidebarButtonLayoutSettings } from '../shared.js';
export interface LayoutBridgeProps {
    wide: boolean;
    useLayoutSettings: SnapshotSelectorHook<SettingsScopeSnapshot<SidebarButtonLayoutSettings>>;
}
export declare function LayoutBridge({ wide, useLayoutSettings }: LayoutBridgeProps): JSX.Element;

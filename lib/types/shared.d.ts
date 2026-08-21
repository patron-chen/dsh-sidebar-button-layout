export declare const SETTINGS_NAMESPACE = "dsh-sidebar-button-layout";
export declare const PLUGIN_ID = "dsh-sidebar-button-layout";
export declare const LAYOUT_MODES: readonly ["vertical", "horizontal", "grid"];
export type SidebarButtonLayoutMode = (typeof LAYOUT_MODES)[number];
export interface SidebarButtonLayoutSettings {
    mode: SidebarButtonLayoutMode;
    /** Legacy shared gap retained as the fallback for configurations created before 0.2.0. */
    gap: number;
    verticalGap?: number;
    horizontalGap?: number;
    gridGap?: number;
    gridRows: number;
    gridColumns: number;
}
export interface ResolvedSidebarButtonLayoutSettings extends SidebarButtonLayoutSettings {
    verticalGap: number;
    horizontalGap: number;
    gridGap: number;
}
export declare const DEFAULT_SETTINGS: Readonly<SidebarButtonLayoutSettings>;
export declare const GAP_MIN = 0;
export declare const GAP_MAX = 32;
export declare const GRID_ROWS_MIN = 1;
export declare const GRID_ROWS_MAX = 10;
export declare const GRID_COLUMNS_MIN = 1;
export declare const GRID_COLUMNS_MAX = 6;
export declare const BUTTON_HEIGHT_PX = 36;
export declare function normalizeSettings(value: unknown): ResolvedSidebarButtonLayoutSettings;

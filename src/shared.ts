export const SETTINGS_NAMESPACE = 'dsh-sidebar-button-layout'
export const PLUGIN_ID = 'dsh-sidebar-button-layout'

export const LAYOUT_MODES = ['vertical', 'horizontal', 'grid'] as const

export type SidebarButtonLayoutMode = (typeof LAYOUT_MODES)[number]

export interface SidebarButtonLayoutSettings {
  mode: SidebarButtonLayoutMode
  /** Legacy shared gap retained as the fallback for configurations created before 0.2.0. */
  gap: number
  verticalGap?: number
  horizontalGap?: number
  gridGap?: number
  gridRows: number
  gridColumns: number
}

export interface ResolvedSidebarButtonLayoutSettings extends SidebarButtonLayoutSettings {
  verticalGap: number
  horizontalGap: number
  gridGap: number
}

export const DEFAULT_SETTINGS: Readonly<SidebarButtonLayoutSettings> = Object.freeze({
  mode: 'vertical',
  gap: 6,
  gridRows: 2,
  gridColumns: 2,
})

export const GAP_MIN = 0
export const GAP_MAX = 32
export const GRID_ROWS_MIN = 1
export const GRID_ROWS_MAX = 10
export const GRID_COLUMNS_MIN = 1
export const GRID_COLUMNS_MAX = 6
export const BUTTON_HEIGHT_PX = 36

function clampInteger(value: unknown, minimum: number, maximum: number, fallback: number): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) return fallback
  return Math.min(maximum, Math.max(minimum, Math.round(value)))
}

export function normalizeSettings(value: unknown): ResolvedSidebarButtonLayoutSettings {
  if (value === null || typeof value !== 'object') {
    return {
      ...DEFAULT_SETTINGS,
      verticalGap: DEFAULT_SETTINGS.gap,
      horizontalGap: DEFAULT_SETTINGS.gap,
      gridGap: DEFAULT_SETTINGS.gap,
    }
  }
  const candidate = value as Partial<SidebarButtonLayoutSettings>
  const legacyGap = clampInteger(candidate.gap, GAP_MIN, GAP_MAX, DEFAULT_SETTINGS.gap)
  return {
    mode: LAYOUT_MODES.includes(candidate.mode as SidebarButtonLayoutMode)
      ? (candidate.mode as SidebarButtonLayoutMode)
      : DEFAULT_SETTINGS.mode,
    gap: legacyGap,
    verticalGap: clampInteger(candidate.verticalGap, GAP_MIN, GAP_MAX, legacyGap),
    horizontalGap: clampInteger(candidate.horizontalGap, GAP_MIN, GAP_MAX, legacyGap),
    gridGap: clampInteger(candidate.gridGap, GAP_MIN, GAP_MAX, legacyGap),
    gridRows: clampInteger(
      candidate.gridRows,
      GRID_ROWS_MIN,
      GRID_ROWS_MAX,
      DEFAULT_SETTINGS.gridRows,
    ),
    gridColumns: clampInteger(
      candidate.gridColumns,
      GRID_COLUMNS_MIN,
      GRID_COLUMNS_MAX,
      DEFAULT_SETTINGS.gridColumns,
    ),
  }
}

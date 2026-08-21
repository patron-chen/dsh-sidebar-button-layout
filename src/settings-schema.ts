import Schema from '@deepseek-ai/schemastery'
import {
  DEFAULT_SETTINGS,
  GAP_MAX,
  GAP_MIN,
  GRID_COLUMNS_MAX,
  GRID_COLUMNS_MIN,
  GRID_ROWS_MAX,
  GRID_ROWS_MIN,
  type SidebarButtonLayoutSettings,
} from './shared.js'

export const SidebarButtonLayoutSchema: Schema<SidebarButtonLayoutSettings> = Schema.object({
  mode: Schema.union([
    Schema.const('vertical'),
    Schema.const('horizontal'),
    Schema.const('grid'),
  ]).default(DEFAULT_SETTINGS.mode),
  gap: Schema.number().step(1).min(GAP_MIN).max(GAP_MAX).default(DEFAULT_SETTINGS.gap),
  verticalGap: Schema.number().step(1).min(GAP_MIN).max(GAP_MAX),
  horizontalGap: Schema.number().step(1).min(GAP_MIN).max(GAP_MAX),
  gridGap: Schema.number().step(1).min(GAP_MIN).max(GAP_MAX),
  gridRows: Schema.number()
    .step(1)
    .min(GRID_ROWS_MIN)
    .max(GRID_ROWS_MAX)
    .default(DEFAULT_SETTINGS.gridRows),
  gridColumns: Schema.number()
    .step(1)
    .min(GRID_COLUMNS_MIN)
    .max(GRID_COLUMNS_MAX)
    .default(DEFAULT_SETTINGS.gridColumns),
})

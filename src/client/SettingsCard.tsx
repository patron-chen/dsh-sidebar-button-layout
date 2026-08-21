import { useEffect, useState } from 'react'
import type { SettingsScopeSnapshot } from '@deepseek-ai/dsh-client-runtime/client'
import { IconChevronDownOutline14 } from '@deepseek-ai/dsh-client-ui-primitives'
import type { SnapshotSelectorHook } from '@deepseek-ai/dsh-client-ui-slots'
import {
  DEFAULT_SETTINGS,
  GAP_MAX,
  GAP_MIN,
  GRID_COLUMNS_MAX,
  GRID_COLUMNS_MIN,
  GRID_ROWS_MAX,
  GRID_ROWS_MIN,
  normalizeSettings,
  type ResolvedSidebarButtonLayoutSettings,
  type SidebarButtonLayoutMode,
  type SidebarButtonLayoutSettings,
} from '../shared.js'
import type { LocaleKey } from './locales.js'

export interface SettingsCardProps {
  t: (key: LocaleKey) => string
  useLayoutSettings: SnapshotSelectorHook<SettingsScopeSnapshot<SidebarButtonLayoutSettings>>
  setSetting: <K extends keyof SidebarButtonLayoutSettings>(
    field: K,
    value: SidebarButtonLayoutSettings[K],
  ) => Promise<void>
}

const ROW_OPTIONS = Array.from(
  { length: GRID_ROWS_MAX - GRID_ROWS_MIN + 1 },
  (_, index) => GRID_ROWS_MIN + index,
)
const COLUMN_OPTIONS = Array.from(
  { length: GRID_COLUMNS_MAX - GRID_COLUMNS_MIN + 1 },
  (_, index) => GRID_COLUMNS_MIN + index,
)

interface GapFieldProps {
  disabled: boolean
  label: string
  value: number
  onChange: (value: number) => void
}

function GapField({ disabled, label, value, onChange }: GapFieldProps): JSX.Element {
  return (
    <label className="dsh-sbl-field">
      <span className="dsh-sbl-label">{label}</span>
      <span className="dsh-sbl-rangeRow">
        <input
          className="dsh-sbl-range"
          type="range"
          min={GAP_MIN}
          max={GAP_MAX}
          step={1}
          aria-label={label}
          value={value}
          disabled={disabled}
          onChange={(event) => onChange(event.currentTarget.valueAsNumber)}
        />
        <output className="dsh-sbl-output">{value} px</output>
      </span>
    </label>
  )
}

export function SettingsCard({
  t,
  useLayoutSettings,
  setSetting,
}: SettingsCardProps): JSX.Element {
  const snapshot = useLayoutSettings((current) => current)
  const resolved = normalizeSettings(snapshot.value)
  const [draft, setDraft] = useState<ResolvedSidebarButtonLayoutSettings>(() =>
    normalizeSettings(DEFAULT_SETTINGS),
  )
  const [pendingWrites, setPendingWrites] = useState(0)
  const [writeError, setWriteError] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (snapshot.status === 'ready') setDraft(resolved)
  }, [
    resolved.gridColumns,
    resolved.gridGap,
    resolved.gridRows,
    resolved.horizontalGap,
    resolved.mode,
    resolved.verticalGap,
    snapshot.revision,
    snapshot.status,
  ])

  const writable = snapshot.status === 'ready' && snapshot.writable

  const commit = <K extends keyof SidebarButtonLayoutSettings>(
    field: K,
    value: SidebarButtonLayoutSettings[K],
  ): void => {
    setWriteError(false)
    setDraft((current) => ({ ...current, [field]: value }))
    setPendingWrites((count) => count + 1)
    void setSetting(field, value)
      .catch(() => {
        setDraft(resolved)
        setWriteError(true)
      })
      .finally(() => {
        setPendingWrites((count) => Math.max(0, count - 1))
      })
  }

  const statusMessage =
    snapshot.status === 'loading'
      ? t('loading')
      : snapshot.status === 'unavailable'
        ? t('unavailable')
        : snapshot.writable
          ? undefined
          : t('readOnly')
  const title = t('title')

  return (
    <li
      className={`dsh-sbl-card${open ? ' dsh-sbl-cardOpen' : ''}`}
      aria-labelledby="dsh-sbl-card-title"
    >
      <button
        type="button"
        className="dsh-sbl-cardHeader"
        aria-expanded={open}
        aria-label={`${t(open ? 'collapse' : 'expand')}: ${title}`}
        onClick={() => setOpen((current) => !current)}
      >
        <span className="dsh-sbl-cardHeading">
          <span
            className="dsh-sbl-cardTitle"
            id="dsh-sbl-card-title"
            role="heading"
            aria-level={3}
          >
            {title}
          </span>
          <span className="dsh-sbl-cardDescription">{t('description')}</span>
        </span>
        {pendingWrites > 0 ? (
          <span className="dsh-sbl-cardSaving">{t('saving')}</span>
        ) : null}
        <IconChevronDownOutline14
          className={`dsh-sbl-cardChevron${open ? ' dsh-sbl-cardChevronOpen' : ''}`}
        />
      </button>

      {open ? (
        <div className="dsh-sbl-cardBody">
          {statusMessage === undefined ? (
            <div className="dsh-sbl-form">
              <label className="dsh-sbl-field">
                <span className="dsh-sbl-label">{t('mode')}</span>
                <select
                  className="dsh-sbl-select"
                  aria-label={t('mode')}
                  value={draft.mode}
                  disabled={!writable}
                  onChange={(event) =>
                    commit('mode', event.currentTarget.value as SidebarButtonLayoutMode)
                  }
                >
                  <option value="vertical">{t('modeVertical')}</option>
                  <option value="horizontal">{t('modeHorizontal')}</option>
                  <option value="grid">{t('modeGrid')}</option>
                </select>
              </label>

              <GapField
                label={t('verticalGap')}
                value={draft.verticalGap}
                disabled={!writable}
                onChange={(value) => commit('verticalGap', value)}
              />
              <GapField
                label={t('horizontalGap')}
                value={draft.horizontalGap}
                disabled={!writable}
                onChange={(value) => commit('horizontalGap', value)}
              />
              <GapField
                label={t('gridGap')}
                value={draft.gridGap}
                disabled={!writable}
                onChange={(value) => commit('gridGap', value)}
              />

              {draft.mode === 'grid' ? (
                <>
                  <label className="dsh-sbl-field">
                    <span className="dsh-sbl-label">{t('gridRows')}</span>
                    <select
                      className="dsh-sbl-select"
                      aria-label={t('gridRows')}
                      value={draft.gridRows}
                      disabled={!writable}
                      onChange={(event) =>
                        commit('gridRows', Number(event.currentTarget.value))
                      }
                    >
                      {ROW_OPTIONS.map((value) => (
                        <option key={value} value={value}>
                          {value}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="dsh-sbl-field">
                    <span className="dsh-sbl-label">{t('gridColumns')}</span>
                    <select
                      className="dsh-sbl-select"
                      aria-label={t('gridColumns')}
                      value={draft.gridColumns}
                      disabled={!writable}
                      onChange={(event) =>
                        commit('gridColumns', Number(event.currentTarget.value))
                      }
                    >
                      {COLUMN_OPTIONS.map((value) => (
                        <option key={value} value={value}>
                          {value}
                        </option>
                      ))}
                    </select>
                  </label>
                </>
              ) : null}
            </div>
          ) : (
            <p className="dsh-sbl-cardStatus" role="status">
              {statusMessage}
            </p>
          )}

          <p className="dsh-sbl-cardHint">{t('collapsedHint')}</p>
          {writeError ? (
            <p className="dsh-sbl-cardError" role="alert">
              {t('writeError')}
            </p>
          ) : null}
        </div>
      ) : null}
    </li>
  )
}

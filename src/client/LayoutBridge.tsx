import { useLayoutEffect, useRef } from 'react'
import type { SettingsScopeSnapshot } from '@deepseek-ai/dsh-client-runtime/client'
import type { SnapshotSelectorHook } from '@deepseek-ai/dsh-client-ui-slots'
import {
  BUTTON_HEIGHT_PX,
  normalizeSettings,
  type SidebarButtonLayoutSettings,
} from '../shared.js'

export interface LayoutBridgeProps {
  wide: boolean
  useLayoutSettings: SnapshotSelectorHook<SettingsScopeSnapshot<SidebarButtonLayoutSettings>>
}

const OWNED_DATASET_KEY = 'dshSidebarButtonLayout'
const OWNED_PROPERTIES = [
  '--dsh-sbl-gap',
  '--dsh-sbl-grid-columns',
  '--dsh-sbl-grid-max-height',
] as const

export function LayoutBridge({ wide, useLayoutSettings }: LayoutBridgeProps): JSX.Element {
  const markerRef = useRef<HTMLSpanElement>(null)
  const snapshot = useLayoutSettings((current) => current)
  const settings = normalizeSettings(snapshot.value)

  useLayoutEffect(() => {
    const anchor = markerRef.current?.parentElement
    if (anchor === undefined || anchor === null) return

    const mode = wide ? settings.mode : 'collapsed'
    const activeGap =
      mode === 'horizontal'
        ? settings.horizontalGap
        : mode === 'grid'
          ? settings.gridGap
          : settings.verticalGap
    const gridHeight =
      settings.gridRows * BUTTON_HEIGHT_PX + (settings.gridRows - 1) * settings.gridGap

    anchor.dataset[OWNED_DATASET_KEY] = mode
    anchor.style.setProperty('--dsh-sbl-gap', `${activeGap}px`)
    anchor.style.setProperty('--dsh-sbl-grid-columns', String(settings.gridColumns))
    anchor.style.setProperty('--dsh-sbl-grid-max-height', `${gridHeight}px`)

    return () => {
      delete anchor.dataset[OWNED_DATASET_KEY]
      for (const property of OWNED_PROPERTIES) anchor.style.removeProperty(property)
    }
  }, [
    settings.gridColumns,
    settings.gridGap,
    settings.gridRows,
    settings.horizontalGap,
    settings.mode,
    settings.verticalGap,
    wide,
  ])

  return <span ref={markerRef} data-dsh-sidebar-button-layout-sentinel hidden aria-hidden="true" />
}

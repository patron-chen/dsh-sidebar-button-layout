export const LOCALE_NAMESPACE = 'sidebarButtonLayout' as const

export const zh = {
  title: '侧栏按钮布局',
  description: '统一排列左侧栏底部由插件添加的按钮。',
  loading: '正在读取布局设置…',
  unavailable: '当前连接无法使用持久设置。',
  readOnly: '设置文件为只读，无法修改布局。',
  writeError: '保存失败，已恢复为上一次有效设置。',
  saving: '正在保存…',
  expand: '展开',
  collapse: '折叠',
  mode: '排列方式',
  modeVertical: '垂直排列',
  modeHorizontal: '水平排列',
  modeGrid: '网格排列',
  verticalGap: '垂直按钮间距',
  horizontalGap: '水平按钮间距',
  gridGap: '网格按钮间距',
  gridRows: '可见行数',
  gridColumns: '列数',
  collapsedHint: '侧栏收起时始终使用单列图标。',
} as const

export const en: Record<keyof typeof zh, string> = {
  title: 'Sidebar button layout',
  description: 'Arrange buttons added by plugins to the bottom of the left sidebar.',
  loading: 'Loading layout settings…',
  unavailable: 'Persistent settings are unavailable for this connection.',
  readOnly: 'The settings document is read-only, so the layout cannot be changed.',
  writeError: 'Saving failed. The last valid settings were restored.',
  saving: 'Saving…',
  expand: 'Expand',
  collapse: 'Collapse',
  mode: 'Layout',
  modeVertical: 'Vertical',
  modeHorizontal: 'Horizontal',
  modeGrid: 'Grid',
  verticalGap: 'Vertical button spacing',
  horizontalGap: 'Horizontal button spacing',
  gridGap: 'Grid button spacing',
  gridRows: 'Visible rows',
  gridColumns: 'Columns',
  collapsedHint: 'The collapsed sidebar always uses a single icon column.',
}

export type LocaleKey = keyof typeof zh

declare module '@deepseek-ai/dsh-client-ui-slots' {
  interface LocaleNamespaceMap {
    sidebarButtonLayout: LocaleKey
  }
}

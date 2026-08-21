export const STYLE_TEXT: string = `
[data-slot="sidebar.footer.action"][data-dsh-sidebar-button-layout] {
  --dsh-sbl-gap: 6px;
  --dsh-sbl-grid-columns: 2;
  --dsh-sbl-grid-max-height: 78px;
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  gap: var(--dsh-sbl-gap);
  overflow-x: hidden;
  scrollbar-gutter: stable;
}

[data-slot="sidebar.footer.action"][data-dsh-sidebar-button-layout] > :not([data-dsh-sidebar-button-layout-sentinel]) {
  box-sizing: border-box;
  min-width: 0;
  min-height: 36px;
  max-width: 100%;
}

[data-slot="sidebar.footer.action"][data-dsh-sidebar-button-layout] > :not([data-dsh-sidebar-button-layout-sentinel]) :where(button, [role="button"]),
[data-slot="sidebar.footer.action"][data-dsh-sidebar-button-layout] > :where(button, [role="button"]):not([data-dsh-sidebar-button-layout-sentinel]) {
  box-sizing: border-box;
  min-width: 0;
  min-height: 36px;
  max-width: 100%;
}

[data-slot="sidebar.footer.action"][data-dsh-sidebar-button-layout="vertical"] {
  display: flex !important;
  flex-direction: column;
  align-items: stretch;
  max-block-size: min(40vh, calc(100dvh - 180px));
  overflow-y: auto;
}

[data-slot="sidebar.footer.action"][data-dsh-sidebar-button-layout="vertical"] > :not([data-dsh-sidebar-button-layout-sentinel]),
[data-slot="sidebar.footer.action"][data-dsh-sidebar-button-layout="vertical"] > :not([data-dsh-sidebar-button-layout-sentinel]) :where(button, [role="button"]),
[data-slot="sidebar.footer.action"][data-dsh-sidebar-button-layout="vertical"] > :where(button, [role="button"]):not([data-dsh-sidebar-button-layout-sentinel]) {
  width: 100%;
}

[data-slot="sidebar.footer.action"][data-dsh-sidebar-button-layout="horizontal"] {
  display: flex !important;
  flex-flow: row wrap;
  align-items: stretch;
  max-block-size: min(40vh, calc(100dvh - 180px));
  overflow-y: auto;
}

[data-slot="sidebar.footer.action"][data-dsh-sidebar-button-layout="horizontal"] > :not([data-dsh-sidebar-button-layout-sentinel]) {
  flex: 0 1 max-content !important;
  width: max-content !important;
  min-width: 36px;
}

[data-slot="sidebar.footer.action"][data-dsh-sidebar-button-layout="horizontal"] > :not([data-dsh-sidebar-button-layout-sentinel]) :where(button, [role="button"]) {
  width: 100%;
}

[data-slot="sidebar.footer.action"][data-dsh-sidebar-button-layout="grid"] {
  display: grid !important;
  grid-template-columns: repeat(var(--dsh-sbl-grid-columns), minmax(0, 1fr));
  grid-auto-flow: row;
  grid-auto-rows: 36px;
  align-items: stretch;
  max-block-size: var(--dsh-sbl-grid-max-height);
  overflow-y: auto;
}

[data-slot="sidebar.footer.action"][data-dsh-sidebar-button-layout="grid"] > :not([data-dsh-sidebar-button-layout-sentinel]),
[data-slot="sidebar.footer.action"][data-dsh-sidebar-button-layout="grid"] > :not([data-dsh-sidebar-button-layout-sentinel]) :where(button, [role="button"]),
[data-slot="sidebar.footer.action"][data-dsh-sidebar-button-layout="grid"] > :where(button, [role="button"]):not([data-dsh-sidebar-button-layout-sentinel]) {
  width: 100%;
  height: 36px;
}

[data-slot="sidebar.footer.action"][data-dsh-sidebar-button-layout="collapsed"] {
  display: flex !important;
  flex-direction: column;
  align-items: center;
  width: 36px;
  max-block-size: min(50vh, calc(100dvh - 160px));
  overflow-y: auto;
}

[data-slot="sidebar.footer.action"][data-dsh-sidebar-button-layout="collapsed"] > :not([data-dsh-sidebar-button-layout-sentinel]),
[data-slot="sidebar.footer.action"][data-dsh-sidebar-button-layout="collapsed"] > :not([data-dsh-sidebar-button-layout-sentinel]) :where(button, [role="button"]),
[data-slot="sidebar.footer.action"][data-dsh-sidebar-button-layout="collapsed"] > :where(button, [role="button"]):not([data-dsh-sidebar-button-layout-sentinel]) {
  flex: 0 0 36px;
  width: 36px !important;
  height: 36px;
}

.dsh-sbl-card {
  box-sizing: border-box;
  border: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-3);
  border-radius: 12px;
  list-style: none;
  transition: border-color 0.16s, background 0.16s;
}

.dsh-sbl-card:hover {
  border-color: var(--dsw-alias-label-dimmed);
}

.dsh-sbl-cardOpen {
  background: var(--dsw-alias-bg-layer-2);
  border-color: var(--dsw-alias-label-dimmed);
}

.dsh-sbl-cardHeader {
  appearance: none;
  width: 100%;
  border: 0;
  border-radius: 12px;
  background: transparent;
  color: inherit;
  padding: 14px 16px;
  font: inherit;
  text-align: left;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 12px;
}

.dsh-sbl-cardHeader:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: -2px;
}

.dsh-sbl-cardHeading {
  display: flex;
  flex-direction: column;
  flex: 1;
  gap: 4px;
  min-width: 0;
}

.dsh-sbl-cardBody {
  border-top: 1px solid var(--dsw-alias-border-l2);
  margin: 0 16px;
  padding-bottom: 8px;
}

.dsh-sbl-cardTitle {
  color: var(--dsw-alias-label-primary);
  font-size: 15px;
  font-weight: 600;
  line-height: 1.4;
}

.dsh-sbl-cardDescription {
  color: var(--dsw-alias-label-tertiary);
  font-size: 13px;
  line-height: 1.5;
}

.dsh-sbl-cardSaving {
  white-space: nowrap;
  flex: none;
  border-radius: 999px;
  background: var(--dsw-alias-bg-module-platform);
  color: var(--dsw-alias-label-secondary);
  padding: 1px 8px;
  font-size: 11px;
  font-weight: 500;
  line-height: 17px;
}

.dsh-sbl-cardChevron {
  flex: none;
  color: var(--dsw-alias-label-tertiary);
  transition: transform 0.16s;
}

.dsh-sbl-cardChevronOpen {
  transform: rotate(180deg);
}

.dsh-sbl-form {
  display: flex;
  flex-direction: column;
}

.dsh-sbl-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 12px 0;
}

.dsh-sbl-field + .dsh-sbl-field {
  border-top: 1px solid var(--dsw-alias-border-l2);
}

.dsh-sbl-label {
  color: var(--dsw-alias-label-primary);
  font-size: 13px;
  font-weight: 500;
  line-height: 1.5;
}

.dsh-sbl-select {
  box-sizing: border-box;
  width: 100%;
  height: 34px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 8px;
  background: var(--dsw-alias-bg-layer-3);
  color: var(--dsw-alias-label-primary);
  padding: 0 12px;
  font: inherit;
  font-size: 13px;
  line-height: 1.5;
}

.dsh-sbl-select:focus-visible {
  border-color: var(--dsw-alias-brand-primary);
  outline: none;
}

.dsh-sbl-select:disabled {
  color: var(--dsw-alias-label-tertiary);
  cursor: default;
}

.dsh-sbl-rangeRow {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 52px;
  align-items: center;
  gap: 10px;
}

.dsh-sbl-range {
  width: 100%;
  accent-color: var(--dsw-alias-brand-primary);
}

.dsh-sbl-range:focus-visible {
  border-radius: 2px;
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: 2px;
}

.dsh-sbl-output {
  color: var(--dsw-alias-label-tertiary);
  text-align: right;
  font-variant-numeric: tabular-nums;
  font-size: 12px;
}

.dsh-sbl-cardHint {
  color: var(--dsw-alias-label-tertiary);
  margin: 14px 0 0;
  font-size: 12px;
  line-height: 1.5;
}

.dsh-sbl-cardStatus {
  color: var(--dsw-alias-label-tertiary);
  margin: 12px 0 0;
  font-size: 12px;
  line-height: 1.5;
}

.dsh-sbl-cardError {
  margin: 12px 0 0;
  color: var(--dsw-alias-label-error);
  font-size: 12px;
  line-height: 1.5;
}

@media (max-width: 720px) {
  .dsh-sbl-field {
    min-width: 0;
  }
}
`

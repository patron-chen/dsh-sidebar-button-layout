window.__ModuleLoader__.load({
	id: "dsh-sidebar-button-layout",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		let react = require("react");
		let react_jsx_runtime = require("react/jsx-runtime");
		let _deepseek_ai_dsh_client_ui_primitives = require("@deepseek-ai/dsh-client-ui-primitives");
		//#region src/shared.ts
		const SETTINGS_NAMESPACE = "dsh-sidebar-button-layout";
		const PLUGIN_ID = "dsh-sidebar-button-layout";
		const LAYOUT_MODES = [
			"vertical",
			"horizontal",
			"grid"
		];
		const DEFAULT_SETTINGS = Object.freeze({
			mode: "vertical",
			gap: 6,
			gridRows: 2,
			gridColumns: 2
		});
		function clampInteger(value, minimum, maximum, fallback) {
			if (typeof value !== "number" || !Number.isFinite(value)) return fallback;
			return Math.min(maximum, Math.max(minimum, Math.round(value)));
		}
		function normalizeSettings(value) {
			if (value === null || typeof value !== "object") return {
				...DEFAULT_SETTINGS,
				verticalGap: DEFAULT_SETTINGS.gap,
				horizontalGap: DEFAULT_SETTINGS.gap,
				gridGap: DEFAULT_SETTINGS.gap
			};
			const candidate = value;
			const legacyGap = clampInteger(candidate.gap, 0, 32, DEFAULT_SETTINGS.gap);
			return {
				mode: LAYOUT_MODES.includes(candidate.mode) ? candidate.mode : DEFAULT_SETTINGS.mode,
				gap: legacyGap,
				verticalGap: clampInteger(candidate.verticalGap, 0, 32, legacyGap),
				horizontalGap: clampInteger(candidate.horizontalGap, 0, 32, legacyGap),
				gridGap: clampInteger(candidate.gridGap, 0, 32, legacyGap),
				gridRows: clampInteger(candidate.gridRows, 1, 10, DEFAULT_SETTINGS.gridRows),
				gridColumns: clampInteger(candidate.gridColumns, 1, 6, DEFAULT_SETTINGS.gridColumns)
			};
		}
		//#endregion
		//#region src/client/LayoutBridge.tsx
		const OWNED_DATASET_KEY = "dshSidebarButtonLayout";
		const OWNED_PROPERTIES = [
			"--dsh-sbl-gap",
			"--dsh-sbl-grid-columns",
			"--dsh-sbl-grid-max-height"
		];
		function LayoutBridge({ wide, useLayoutSettings }) {
			const markerRef = (0, react.useRef)(null);
			const settings = normalizeSettings(useLayoutSettings((current) => current).value);
			(0, react.useLayoutEffect)(() => {
				const anchor = markerRef.current?.parentElement;
				if (anchor === void 0 || anchor === null) return;
				const mode = wide ? settings.mode : "collapsed";
				const activeGap = mode === "horizontal" ? settings.horizontalGap : mode === "grid" ? settings.gridGap : settings.verticalGap;
				const gridHeight = settings.gridRows * 36 + (settings.gridRows - 1) * settings.gridGap;
				anchor.dataset[OWNED_DATASET_KEY] = mode;
				anchor.style.setProperty("--dsh-sbl-gap", `${activeGap}px`);
				anchor.style.setProperty("--dsh-sbl-grid-columns", String(settings.gridColumns));
				anchor.style.setProperty("--dsh-sbl-grid-max-height", `${gridHeight}px`);
				return () => {
					delete anchor.dataset[OWNED_DATASET_KEY];
					for (const property of OWNED_PROPERTIES) anchor.style.removeProperty(property);
				};
			}, [
				settings.gridColumns,
				settings.gridGap,
				settings.gridRows,
				settings.horizontalGap,
				settings.mode,
				settings.verticalGap,
				wide
			]);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				ref: markerRef,
				"data-dsh-sidebar-button-layout-sentinel": true,
				hidden: true,
				"aria-hidden": "true"
			});
		}
		//#endregion
		//#region src/client/locales.ts
		const LOCALE_NAMESPACE = "sidebarButtonLayout";
		const zh = {
			title: "侧栏按钮布局",
			description: "统一排列左侧栏底部由插件添加的按钮。",
			loading: "正在读取布局设置…",
			unavailable: "当前连接无法使用持久设置。",
			readOnly: "设置文件为只读，无法修改布局。",
			writeError: "保存失败，已恢复为上一次有效设置。",
			saving: "正在保存…",
			expand: "展开",
			collapse: "折叠",
			mode: "排列方式",
			modeVertical: "垂直排列",
			modeHorizontal: "水平排列",
			modeGrid: "网格排列",
			verticalGap: "垂直按钮间距",
			horizontalGap: "水平按钮间距",
			gridGap: "网格按钮间距",
			gridRows: "可见行数",
			gridColumns: "列数",
			collapsedHint: "侧栏收起时始终使用单列图标。"
		};
		const en = {
			title: "Sidebar button layout",
			description: "Arrange buttons added by plugins to the bottom of the left sidebar.",
			loading: "Loading layout settings…",
			unavailable: "Persistent settings are unavailable for this connection.",
			readOnly: "The settings document is read-only, so the layout cannot be changed.",
			writeError: "Saving failed. The last valid settings were restored.",
			saving: "Saving…",
			expand: "Expand",
			collapse: "Collapse",
			mode: "Layout",
			modeVertical: "Vertical",
			modeHorizontal: "Horizontal",
			modeGrid: "Grid",
			verticalGap: "Vertical button spacing",
			horizontalGap: "Horizontal button spacing",
			gridGap: "Grid button spacing",
			gridRows: "Visible rows",
			gridColumns: "Columns",
			collapsedHint: "The collapsed sidebar always uses a single icon column."
		};
		//#endregion
		//#region src/client/SettingsCard.tsx
		const ROW_OPTIONS = Array.from({ length: 10 }, (_, index) => 1 + index);
		const COLUMN_OPTIONS = Array.from({ length: 6 }, (_, index) => 1 + index);
		function GapField({ disabled, label, value, onChange }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
				className: "dsh-sbl-field",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: "dsh-sbl-label",
					children: label
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
					className: "dsh-sbl-rangeRow",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
						className: "dsh-sbl-range",
						type: "range",
						min: 0,
						max: 32,
						step: 1,
						"aria-label": label,
						value,
						disabled,
						onChange: (event) => onChange(event.currentTarget.valueAsNumber)
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("output", {
						className: "dsh-sbl-output",
						children: [value, " px"]
					})]
				})]
			});
		}
		function SettingsCard({ t, useLayoutSettings, setSetting }) {
			const snapshot = useLayoutSettings((current) => current);
			const resolved = normalizeSettings(snapshot.value);
			const [draft, setDraft] = (0, react.useState)(() => normalizeSettings(DEFAULT_SETTINGS));
			const [pendingWrites, setPendingWrites] = (0, react.useState)(0);
			const [writeError, setWriteError] = (0, react.useState)(false);
			const [open, setOpen] = (0, react.useState)(false);
			(0, react.useEffect)(() => {
				if (snapshot.status === "ready") setDraft(resolved);
			}, [
				resolved.gridColumns,
				resolved.gridGap,
				resolved.gridRows,
				resolved.horizontalGap,
				resolved.mode,
				resolved.verticalGap,
				snapshot.revision,
				snapshot.status
			]);
			const writable = snapshot.status === "ready" && snapshot.writable;
			const commit = (field, value) => {
				setWriteError(false);
				setDraft((current) => ({
					...current,
					[field]: value
				}));
				setPendingWrites((count) => count + 1);
				setSetting(field, value).catch(() => {
					setDraft(resolved);
					setWriteError(true);
				}).finally(() => {
					setPendingWrites((count) => Math.max(0, count - 1));
				});
			};
			const statusMessage = snapshot.status === "loading" ? t("loading") : snapshot.status === "unavailable" ? t("unavailable") : snapshot.writable ? void 0 : t("readOnly");
			const title = t("title");
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("li", {
				className: `dsh-sbl-card${open ? " dsh-sbl-cardOpen" : ""}`,
				"aria-labelledby": "dsh-sbl-card-title",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
					type: "button",
					className: "dsh-sbl-cardHeader",
					"aria-expanded": open,
					"aria-label": `${t(open ? "collapse" : "expand")}: ${title}`,
					onClick: () => setOpen((current) => !current),
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: "dsh-sbl-cardHeading",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "dsh-sbl-cardTitle",
								id: "dsh-sbl-card-title",
								role: "heading",
								"aria-level": 3,
								children: title
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "dsh-sbl-cardDescription",
								children: t("description")
							})]
						}),
						pendingWrites > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "dsh-sbl-cardSaving",
							children: t("saving")
						}) : null,
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconChevronDownOutline14, { className: `dsh-sbl-cardChevron${open ? " dsh-sbl-cardChevronOpen" : ""}` })
					]
				}), open ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "dsh-sbl-cardBody",
					children: [
						statusMessage === void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "dsh-sbl-form",
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
									className: "dsh-sbl-field",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "dsh-sbl-label",
										children: t("mode")
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("select", {
										className: "dsh-sbl-select",
										"aria-label": t("mode"),
										value: draft.mode,
										disabled: !writable,
										onChange: (event) => commit("mode", event.currentTarget.value),
										children: [
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
												value: "vertical",
												children: t("modeVertical")
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
												value: "horizontal",
												children: t("modeHorizontal")
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
												value: "grid",
												children: t("modeGrid")
											})
										]
									})]
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(GapField, {
									label: t("verticalGap"),
									value: draft.verticalGap,
									disabled: !writable,
									onChange: (value) => commit("verticalGap", value)
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(GapField, {
									label: t("horizontalGap"),
									value: draft.horizontalGap,
									disabled: !writable,
									onChange: (value) => commit("horizontalGap", value)
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(GapField, {
									label: t("gridGap"),
									value: draft.gridGap,
									disabled: !writable,
									onChange: (value) => commit("gridGap", value)
								}),
								draft.mode === "grid" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
									className: "dsh-sbl-field",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "dsh-sbl-label",
										children: t("gridRows")
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("select", {
										className: "dsh-sbl-select",
										"aria-label": t("gridRows"),
										value: draft.gridRows,
										disabled: !writable,
										onChange: (event) => commit("gridRows", Number(event.currentTarget.value)),
										children: ROW_OPTIONS.map((value) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
											value,
											children: value
										}, value))
									})]
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
									className: "dsh-sbl-field",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "dsh-sbl-label",
										children: t("gridColumns")
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("select", {
										className: "dsh-sbl-select",
										"aria-label": t("gridColumns"),
										value: draft.gridColumns,
										disabled: !writable,
										onChange: (event) => commit("gridColumns", Number(event.currentTarget.value)),
										children: COLUMN_OPTIONS.map((value) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
											value,
											children: value
										}, value))
									})]
								})] }) : null
							]
						}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: "dsh-sbl-cardStatus",
							role: "status",
							children: statusMessage
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: "dsh-sbl-cardHint",
							children: t("collapsedHint")
						}),
						writeError ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: "dsh-sbl-cardError",
							role: "alert",
							children: t("writeError")
						}) : null
					]
				}) : null]
			});
		}
		//#endregion
		//#region src/client/styles.ts
		const STYLE_TEXT = `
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
`;
		//#endregion
		//#region src/client/index.tsx
		const STYLE_TAG_SELECTOR = `style[data-plugin-css="${PLUGIN_ID}"]`;
		const inject = [
			"slots",
			"locale",
			"settingsScope"
		];
		function installStyles() {
			if (document.head.querySelector(STYLE_TAG_SELECTOR) !== null) return () => void 0;
			const style = document.createElement("style");
			style.dataset.plugin = PLUGIN_ID;
			style.dataset.pluginCss = PLUGIN_ID;
			style.textContent = STYLE_TEXT;
			document.head.appendChild(style);
			return () => style.remove();
		}
		function injectedSettings(scope) {
			return {
				hooks: { layoutSettings: scope },
				setSetting: (field, value) => scope.set(field, value)
			};
		}
		function apply(ctx) {
			ctx.effect(() => ctx.locale.register(LOCALE_NAMESPACE, {
				zh,
				en
			}), "sidebar-button-layout: locale");
			ctx.effect(installStyles, "sidebar-button-layout: styles");
			const scope = ctx.settingsScope.bind({ namespace: SETTINGS_NAMESPACE });
			const injectProps = () => injectedSettings(scope);
			ctx.slots.inject("sidebar.footer.action", () => ctx.slots.register({
				name: "sidebar.footer.action",
				id: "sidebar-button-layout-controller",
				order: -1e4,
				inject: injectProps
			}, LayoutBridge));
			ctx.slots.inject("settings.plugin.item", () => ctx.slots.register({
				name: "settings.plugin.item",
				key: SETTINGS_NAMESPACE,
				locale: LOCALE_NAMESPACE,
				inject: injectProps
			}, SettingsCard));
		}
		//#endregion
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});

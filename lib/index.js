import { settingsNamespace } from "@deepseek-ai/dsh-settings";
import Schema from "@deepseek-ai/schemastery";
//#region src/shared.ts
const SETTINGS_NAMESPACE = "dsh-sidebar-button-layout";
const DEFAULT_SETTINGS = Object.freeze({
	mode: "vertical",
	gap: 6,
	gridRows: 2,
	gridColumns: 2
});
//#endregion
//#region src/settings-schema.ts
const SidebarButtonLayoutSchema = Schema.object({
	mode: Schema.union([
		Schema.const("vertical"),
		Schema.const("horizontal"),
		Schema.const("grid")
	]).default(DEFAULT_SETTINGS.mode),
	gap: Schema.number().step(1).min(0).max(32).default(DEFAULT_SETTINGS.gap),
	verticalGap: Schema.number().step(1).min(0).max(32),
	horizontalGap: Schema.number().step(1).min(0).max(32),
	gridGap: Schema.number().step(1).min(0).max(32),
	gridRows: Schema.number().step(1).min(1).max(10).default(DEFAULT_SETTINGS.gridRows),
	gridColumns: Schema.number().step(1).min(1).max(6).default(DEFAULT_SETTINGS.gridColumns)
});
//#endregion
//#region src/index.ts
const name = "dsh-sidebar-button-layout";
const inject = ["settings"];
const Config = Schema.object({});
function apply(ctx) {
	ctx.settings.register(settingsNamespace(SETTINGS_NAMESPACE), SidebarButtonLayoutSchema);
}
//#endregion
export { Config, apply, inject, name };

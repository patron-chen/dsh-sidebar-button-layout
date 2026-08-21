import type { Context } from '@deepseek-ai/cordis';
import Schema from '@deepseek-ai/schemastery';
export declare const name = "dsh-sidebar-button-layout";
export declare const inject: string[];
export declare const Config: Schema<Schemastery.ObjectS<{}>, Schemastery.ObjectT<{}>>;
export type { SidebarButtonLayoutMode, SidebarButtonLayoutSettings } from './shared.js';
export declare function apply(ctx: Context): void;

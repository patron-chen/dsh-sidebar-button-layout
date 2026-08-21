export declare const LOCALE_NAMESPACE: "sidebarButtonLayout";
export declare const zh: {
    readonly title: "侧栏按钮布局";
    readonly description: "统一排列左侧栏底部由插件添加的按钮。";
    readonly loading: "正在读取布局设置…";
    readonly unavailable: "当前连接无法使用持久设置。";
    readonly readOnly: "设置文件为只读，无法修改布局。";
    readonly writeError: "保存失败，已恢复为上一次有效设置。";
    readonly saving: "正在保存…";
    readonly expand: "展开";
    readonly collapse: "折叠";
    readonly mode: "排列方式";
    readonly modeVertical: "垂直排列";
    readonly modeHorizontal: "水平排列";
    readonly modeGrid: "网格排列";
    readonly verticalGap: "垂直按钮间距";
    readonly horizontalGap: "水平按钮间距";
    readonly gridGap: "网格按钮间距";
    readonly gridRows: "可见行数";
    readonly gridColumns: "列数";
    readonly collapsedHint: "侧栏收起时始终使用单列图标。";
};
export declare const en: Record<keyof typeof zh, string>;
export type LocaleKey = keyof typeof zh;
declare module '@deepseek-ai/dsh-client-ui-slots' {
    interface LocaleNamespaceMap {
        sidebarButtonLayout: LocaleKey;
    }
}

# dsh-sidebar-button-layout

DeepSeek Harness Web 插件：统一管理左侧栏底部 `sidebar.footer.action` 槽位中的第三方插件按钮。

## 功能

- 垂直、水平自动换行、网格三种排列方式。
- 垂直、水平、网格各自独立的 `0–32px` 按钮间距；旧版共享间距自动作为迁移回退值。
- 网格列数和无滚动可见行数；超量按钮纵向滚动。
- 侧栏收起为 56px 轨道时自动切换为单列图标。
- 统一按钮单元的尺寸和对齐，保留各插件的颜色、图标和视觉风格。
- 设置保存在 DSH 的 `dsh-sidebar-button-layout` namespace，并在“设置 → 插件 → 插件配置”中即时修改；设置卡片默认收起，配色、折叠按钮和交互状态与官方插件卡片一致。

本插件只接管官方槽位，不会重排 DSH 内置的新会话、搜索、工作区或设置按钮，也不会识别直接修改页面 DOM 的插件。

## 构建

```powershell
pnpm install
pnpm run check
```

构建产物位于 `lib/`。发布包会包含 Host 入口、DSH 浏览器模块入口、类型声明和 Cordis patch。

## 安装

从本目录的上一级执行：

```powershell
dsh plugin --profile web add ./dsh-sidebar-button-layout
```

安装后重启 `dsh web`。卸载：

```powershell
dsh plugin --profile web remove dsh-sidebar-button-layout
```

## 兼容性

面向 DeepSeek Harness `0.1.0-rc.7` 与 `0.1.0-rc.8` 的公开 Client slot/settings 契约。DSH 仍处于 developer preview，升级到后续破坏性版本时应重新运行构建和 UI 验证。

## Model Experience

无。本插件只控制浏览器侧栏呈现，不读取会话内容，不修改 prompt、模型请求或工具调用。

### KV Cache effect

无。

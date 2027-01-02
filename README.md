<div align="center">

# dsh-prd-proto

**面向 DeepSeek Harness 的 PRD 低保真交互原型与埋点漏配核对插件：解析 PRD 页面与控件流、生成零外网 CDN 的四态切换与“埋点检视模式”单文件 HTML 线框原型，并确定性交叉核对原型控件与埋点表。**

**简体中文** | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

`v0.1.3` · DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · [Apache-2.0](LICENSE) · [市场详情](docs/MARKET-zh.md)

</div>

`dsh-prd-proto`（Cordis 行 ID `perrylink-prd-proto`）面向产品经理、需求分析师与数据产品。插件从 Markdown PRD 抽取页面、交互控件与跳转流程，生成可在任意浏览器离线打开的单文件可点击 HTML 线框原型（支持 Web/小程序/App 视口及正常/空/加载/报错四态切换与悬浮埋点检视），并用确定性集合算法输出 `uninstrumented_controls`（漏埋控件）与 `orphan_events`（孤儿事件）。

## 快速上手

1. 在 DSH 工作区安装插件：

```bash
dsh plugin --profile <name> add dsh-prd-proto
```

2. 确认 profile 中已挂载 `perrylink-prd-proto`：

```powershell
dsh --profile <name> --dump-config | Select-String 'perrylink-prd-proto'
```

3. 装完后第一句试试：

> 解析 `./docs/checkout-prd.md` 的页面与按钮流程，生成一个带四态切换和埋点检视模式的单文件 App 线框原型，再生成标准埋点表并核对有没有漏埋点。

卸载请执行 `dsh plugin --profile <name> remove dsh-prd-proto`。也可在 DSH Desktop 内置市场中添加 PerryLink 社区目录源后浏览并确认安装。

## 核心能力

- **PRD 流程结构化解析**：自动识别页面节点、按钮/表单/列表控件及页面跳转关系。
- **四态 + 埋点检视交互原型**：单文件 HTML 内置正常态、空态、加载态、报错态一键切换，以及点击控件高亮对应埋点事件与参数的检视浮层。
- **多视口预设**：支持 Web 桌面端、微信小程序与移动端 App 三种线框视口布局，无需浏览器驱动或 Figma 插件。
- **确定性埋点漏配审计**：精确比对原型控件集合与埋点事件表，稳定检出漏埋控件与无宿主孤儿埋点。

## 命令、工具与界面

插件注册 4 个核心工具（产物可在任意浏览器离线打开）：

| 工具名 | 权限/风险 | 用途 |
| :--- | :--- | :--- |
| `prd_parse_flows` | R0（只读） | 从 Markdown PRD 抽取页面列表、交互控件与页面跳转流 |
| `prd_render_wireframe` | R1（本地写入） | 生成零外网依赖、带四态切换与埋点检视模式的单文件 HTML 原型 |
| `prd_generate_tracking_spec` | R0（只读） | 按页面与控件自动生成标准化埋点事件与参数规范表 |
| `prd_audit_tracking_gaps` | R0（只读） | 确定性比对原型控件与埋点表，标出 `uninstrumented_controls` 与 `orphan_events` |

## 配置

本插件无需额外配置键，安装后通过 `cordis.patch.yml` 自动挂载：

```yaml
- insert:
    - id: perrylink-prd-proto
      name: 'dsh-prd-proto'
```

## 安全边界与兼容性

- **双轴隐私边界**：轴 1 执行隔离为 `Plugin Local-Only`（解析、单文件 HTML 生成与埋点核对全在本地离线完成，产物零外网 CDN）；轴 2 端到端数据边界为 `Egress: Unknown (Host-Managed)`。
- **定位与输入边界**：定位为低保真评审原型，不替代 Figma 高保真视觉设计稿；`.docx` 或扫描件 PRD 可先经 `dsh-ingest` 转为 Markdown，可与 `dsh-ab-stat`、`dsh-officegen`、`dsh-doublecheck` 协同。
- **兼容性**：DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`（已适配 `0.4.1-alpha.1` PTC 默认模式）；Node.js `^24.22.3 || >=26.13.1`；零原生依赖。

## 开发与许可证

```bash
pnpm install
pnpm run check
```

基于 [Apache-2.0](LICENSE) 许可证发布。

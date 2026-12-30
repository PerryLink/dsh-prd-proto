# dsh-prd-proto

[![npm version](https://img.shields.io/npm/v/dsh-prd-proto?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-prd-proto)
[![License: Apache-2.0](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE)
[![dshfind downloads](https://dshfind.com/api/badge/PerryLink/dsh-prd-proto?metric=downloads)](https://dshfind.com/plugins/PerryLink/dsh-prd-proto?ref=badge)

简体中文 | [English](README-en.md)

**面向 DeepSeek Harness 的 PRD 低保真交互原型与埋点漏配核对插件：解析 PRD 流程、生成自带四态切换与“埋点检视模式”的单文件 HTML 线框原型，并确定性交叉核对原型控件与埋点表，杜绝漏埋错埋。**

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0`（已适配 `0.4.1-alpha.1` PTC 默认模式） · Node `^24.22.3 || >=26.13.1` · Apache-2.0 · Zero native deps
<!-- /automd:compat -->

> **双轴隐私边界**：轴1 执行隔离：`Plugin Local-Only`（PRD 解析、单文件 HTML 原型生成与埋点核对全在本地离线完成，产物零外网 CDN）；轴2 端到端数据边界：`Egress: Unknown (Host-Managed)`（流程结构、埋点规范与漏配清单会进入宿主 LLM 上下文，取决于宿主机模型端点）。

## 简介

`dsh-prd-proto`（Cordis 行 ID `perrylink-prd-proto`）面向产品经理、需求分析师与数据产品。PRD 评审中最常见的返工点在于“文字描述太抽象”以及“上线后才发现核心按钮忘了埋点或埋点名对不上”。本插件直接从 Markdown PRD 抽取页面、交互控件与跳转流程，生成零外网依赖的单文件可点击 HTML 线框原型（支持 Web/小程序/App 视口及正常/空/加载/报错四态切换与悬浮埋点检视），并用确定性算法交叉核对控件与埋点表，精确输出 `uninstrumented_controls`（漏埋控件）与 `orphan_events`（孤儿事件）。

## 快速上手

1. 在 DSH 工作区安装插件：

```bash
dsh plugin --profile <name> add dsh-prd-proto
```

2. 确认 profile 中已挂载 `perrylink-prd-proto`：

```powershell
dsh --profile <name> --dump-config | Select-String 'perrylink-prd-proto'
```

### 装完后第一句试试

> 解析 `./docs/checkout-prd.md` 的页面与按钮流程，生成一个带四态切换和埋点检视模式的单文件 App 线框原型，再生成标准埋点表并核对有没有漏埋点。

卸载请执行 `dsh plugin --profile <name> remove dsh-prd-proto`。


### 从 DSH Desktop 市场安装

所有 PerryLink 插件均可在 DSH Desktop 内置市场中浏览：**市场 → 来源 → 添加来源 → 粘贴** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ 选中**。安装仍需通过市场的 npm 身份校验与你的确认。

## 核心能力

- **PRD 流程结构化解析**：自动识别页面节点、按钮/表单/列表控件及跳转关系。
- **四态 + 埋点检视交互原型**：单文件 HTML 内置正常态、空态、加载态、报错态一键切换，以及点击控件高亮对应埋点事件与参数的检视浮层。
- **多视口预设**：支持 Web 桌面端、微信小程序与移动端 App 三种线框视口布局。
- **确定性埋点漏配审计**：精确交叉比对原型控件集合与埋点事件表，机器可读输出漏埋控件与无宿主孤儿埋点。

## 工作原理

`prd_parse_flows` 将 PRD 文本解析为页面与控件图谱；`prd_generate_tracking_spec` 按统一命名规范生成事件与属性表；`prd_render_wireframe` 将页面图谱与埋点绑定渲染为纯内联单文件 HTML；`prd_audit_tracking_gaps` 执行集合差集校验，确保产研数分三方评审口径一致。

## 命令、工具与界面

插件注册 4 个核心工具（产出可在任意浏览器离线打开的交互线框原型 HTML）：

| 工具名 | 权限/风险 | 用途 |
| --- | --- | --- |
| `prd_parse_flows` | R0（只读） | 从 Markdown PRD 抽取页面列表、交互控件与页面跳转流 |
| `prd_render_wireframe` | R1（本地写入） | 生成零外网依赖、带四态切换与埋点检视模式的单文件 HTML 原型 |
| `prd_generate_tracking_spec` | R0（只读） | 按页面与控件自动生成标准化埋点事件与参数规范表 |
| `prd_audit_tracking_gaps` | R0（只读） | 确定性比对原型控件与埋点表，标出 `uninstrumented_controls` 与 `orphan_events` |

## 配置

```yaml
- insert:
    - id: perrylink-prd-proto
      name: 'dsh-prd-proto'
```

## 安全边界、权限与已知限制

- **定位为低保真评审原型**：专注流程对齐与埋点核对，不替代 Figma 高保真视觉设计稿。
- **纯本地零外联**：生成的 HTML 不加载任何外部字体、图标或脚本，保障未发布产品需求保密安全。
- **Word/飞书输入**：若 PRD 为 `.docx` 或扫描件，可先经 `dsh-ingest` 转为 Markdown 后输入。

## 兼容性

- **DeepSeek Harness**：`>=0.4.0-rc.1 <0.5.0-0`（已适配 `0.4.1-alpha.1` PTC 默认模式）
- **Node.js**：`^24.22.3 || >=26.13.1`
- **Peer Dependencies**：`@deepseek-ai/dsh-tools >=0.4.0-rc.1 <0.5.0-0`、`@deepseek-ai/cordis >=4.0.5 <5.0.0`

## FAQ

- **评审会现场可以点击原型切换页面和看埋点吗？**
  可以。单文件 HTML 内置页面切换、四态模拟与悬浮埋点检视开关，双击浏览器即可演示。
- **埋点核对会像大模型口算一样漏检吗？**
  不会。`prd_audit_tracking_gaps` 使用确定性集合比对，漏埋与错名 100% 稳定检出。
- **需要安装浏览器驱动或 Figma 插件吗？**
  不需要。纯 TypeScript 离线生成。

## 生态与互操作

可与 `dsh-ab-stat`（上线后实验统计）、`dsh-officegen`（导出正式评审材料）及 `dsh-doublecheck`（需求文档逻辑复核）协同使用。

## 开发与许可证

```bash
pnpm install
pnpm run check
```

基于 Apache-2.0 许可证发布。

<!-- automd:footer -->
© PerryLink · Apache-2.0 · `dsh-prd-proto`
<!-- /automd:footer -->

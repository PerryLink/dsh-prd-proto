# dsh-prd-proto — 市场详情

**PRD 低保真交互原型与埋点漏配核对插件**：从 Markdown PRD 自动抽取页面、交互控件与跳转流，生成零外网 CDN、支持四态切换与“埋点检视模式”的单文件 HTML 线框原型，并用确定性集合算法核对控件与埋点表，精准标出 `uninstrumented_controls`（漏埋控件）与 `orphan_events`（孤儿事件）。

## 解决什么问题

需求评审中最常见的返工点是文字 PRD 过于抽象，以及上线后才发现核心按钮漏埋点或埋点名对不上。`dsh-prd-proto`（Cordis 行 ID `perrylink-prd-proto`）把流程解析、四态线框渲染、埋点规范生成与漏配审计收敛为 4 个离线本地工具，零外网依赖、无需浏览器驱动或 Figma 插件。

## 核心工具一览

| 工具名 | 风险等级 | 职责说明 |
| :--- | :---: | :--- |
| `prd_parse_flows` | R0（只读） | 从 Markdown PRD 抽取页面列表、交互控件与页面跳转流 |
| `prd_render_wireframe` | R1（本地写入） | 生成零外网依赖、支持四态切换与埋点检视模式的单文件 HTML 原型 |
| `prd_generate_tracking_spec` | R0（只读） | 按页面与控件自动生成标准化埋点事件与参数规范表 |
| `prd_audit_tracking_gaps` | R0（只读） | 确定性比对原型控件与埋点表，输出 `uninstrumented_controls` 与 `orphan_events` |

## 安全与隐私边界

- **执行隔离（Plugin Local-Only）**：PRD 解析、单文件 HTML 生成与埋点集合核对全部在本地离线运行；生成的 HTML 不加载任何外部字体、图标或脚本（零 CDN），保护未发布需求安全。
- **端到端数据边界（Host-Managed）**：流程结构、埋点规范与漏配清单会进入宿主 LLM 上下文，是否出网取决于宿主机模型端点配置。
- **定位边界**：专注低保真评审原型与埋点核对，不替代 Figma 高保真视觉设计稿；若源 PRD 为 `.docx` 或扫描件，可先经 `dsh-ingest` 转为 Markdown。

## 兼容性与生态互操作

- **DeepSeek Harness**：`>=0.4.0-rc.1 <0.5.0-0`（已适配 `0.4.1-alpha.1` PTC 默认模式）
- **Node.js**：`^24.22.3 || >=26.13.1`
- **互操作**：可与 `dsh-ab-stat`（上线后实验统计）、`dsh-officegen`（导出正式评审材料）及 `dsh-doublecheck`（需求文档逻辑复核）协同使用。
- **许可证**：[Apache-2.0](../LICENSE)

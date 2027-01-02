# dsh-prd-proto 实拍截图分镜草案

> 本文件仅记录实拍规划；在 `docs/screenshots/` 下生成真实 `1440×900` PNG 前，**严禁**在 11 语 README 中插入占位 `<img>` 路径。

## 拍摄目录与规格

- 本机落盘目录：`C:\dshcap\dsh-prd-proto\`
- 分辨率与比例：`1440×900`（PNG，使用合成结账流程 PRD 样例，不含真实业务机密）

## 3 图分镜计划

1. `01-parse-and-audit.png` — 在 DSH 会话中调用 `prd_parse_flows` 与 `prd_audit_tracking_gaps`，展示页面控件图谱及 `uninstrumented_controls` / `orphan_events` 确定性核对结果。
2. `02-wireframe-four-states.png` — 在浏览器离线打开 `prd_render_wireframe` 生成的单文件 HTML，展示 App/Web 视口与正常/空/加载/报错四态切换界面。
3. `03-tracking-inspector.png` — 开启单文件 HTML 的“埋点检视模式”，展示点击按钮后高亮显示对应埋点事件与参数的悬浮浮层。

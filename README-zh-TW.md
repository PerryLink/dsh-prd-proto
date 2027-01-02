<div align="center">

# dsh-prd-proto

**面向 DeepSeek Harness 的 PRD 低保真互動原型與埋點漏配核對外掛：解析 PRD 頁面與控制項流程、產生零外網 CDN 的四態切換與「埋點檢視模式」單檔 HTML 線框原型，並確定性比對漏埋控制項與孤兒埋點。**

[简体中文](README.md) | [English](README-en.md) | **繁體中文** | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

`v0.1.2` · DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · [Apache-2.0](LICENSE) · [市場詳情](docs/MARKET-zh.md)

</div>

`dsh-prd-proto`（Cordis 行 ID `perrylink-prd-proto`）協助產品經理與數據團隊將 Markdown PRD 轉為可離線點擊的單檔 HTML 線框原型（支援 Web/小程式/App 視埠、正常/空/載入/報錯四態與懸浮埋點檢視），並以確定性集合演算法輸出 `uninstrumented_controls` 與 `orphan_events`。

## 快速上手

1. 在 DSH 工作區安裝外掛：

```bash
dsh plugin --profile <name> add dsh-prd-proto
```

2. 確認 profile 已掛載 `perrylink-prd-proto`：

```powershell
dsh --profile <name> --dump-config | Select-String 'perrylink-prd-proto'
```

3. 安裝後第一句試試：

> 解析 `./docs/checkout-prd.md` 的頁面與按鈕流程，產生帶四態切換與埋點檢視模式的單檔 App 線框原型，再產生標準埋點表並核對是否漏埋點。

解除安裝請執行 `dsh plugin --profile <name> remove dsh-prd-proto`。

## 核心能力

- **PRD 流程結構化解析**：自動識別頁面節點、按鈕/表單/清單控制項與跳轉流程。
- **四態 + 埋點檢視互動原型**：單檔 HTML 內建四態切換與點擊控制項高亮埋點事件與參數的檢視浮層。
- **多視埠預設**：支援 Web、小程式與行動 App 視埠，免瀏覽器驅動與 Figma 外掛。
- **確定性埋點漏配稽核**：穩定檢出漏埋控制項與無宿主孤兒事件。

## 命令、工具與介面

外掛註冊 4 個核心工具：

| 工具名 | 權限/風險 | 用途 |
| :--- | :--- | :--- |
| `prd_parse_flows` | R0（唯讀） | 從 Markdown PRD 擷取頁面、控制項與跳轉流程 |
| `prd_render_wireframe` | R1（本地寫入） | 產生零外網依賴、帶四態切換與埋點檢視的單檔 HTML 原型 |
| `prd_generate_tracking_spec` | R0（唯讀） | 自動產生標準化埋點事件與參數規範表 |
| `prd_audit_tracking_gaps` | R0（唯讀） | 確定性比對並標出 `uninstrumented_controls` 與 `orphan_events` |

## 配置

本外掛無需額外配置鍵，安裝後透過 `cordis.patch.yml` 自動掛載：

```yaml
- insert:
    - id: perrylink-prd-proto
      name: 'dsh-prd-proto'
```

## 安全邊界與相容性

- **雙軸隱私邊界**：執行隔離為 `Plugin Local-Only`（全離線本地運行，產物零外網 CDN）；端到端資料邊界為 `Egress: Unknown (Host-Managed)`。
- **定位邊界**：專注低保真評審原型，不替代 Figma 高保真視覺稿；`.docx` 或掃描件可先經 `dsh-ingest` 轉換。
- **相容性**：DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`；Node.js `^24.22.3 || >=26.13.1`；零原生相依。

## 開發與授權條款

```bash
pnpm install
pnpm run check
```

採用 [Apache-2.0](LICENSE) 授權條款發布。

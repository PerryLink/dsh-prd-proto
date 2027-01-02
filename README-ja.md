<div align="center">

# dsh-prd-proto

**DeepSeek Harness 向け PRD ローファイ・インタラクティブプロトタイプ＆計測漏れ監査プラグイン：Markdown PRD の画面フローを解析し、外部 CDN ゼロ・4 状態切替と計測インスペクタ付きの単一 HTML ワイヤーフレームを生成、未計測 UI 要素と孤立イベントを決定論的に検出します。**

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | **日本語** | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

`v0.1.3` · DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · [Apache-2.0](LICENSE) · [Market Details](docs/MARKET-en.md)

</div>

`dsh-prd-proto`（Cordis 行 ID `perrylink-prd-proto`）は、PRD レビュー時の抽象的な仕様とリリース後の計測漏れを防ぎます。Markdown PRD から画面・UI 要素・遷移を抽出し、オフラインで動作する単一 HTML プロトタイプを生成するとともに、`uninstrumented_controls` と `orphan_events` を決定論的に突き合わせます。

## クイックスタート

1. DSH ワークスペースにプラグインをインストールします：

```bash
dsh plugin --profile <name> add dsh-prd-proto
```

2. プロファイルに `perrylink-prd-proto` が登録されていることを確認します：

```powershell
dsh --profile <name> --dump-config | Select-String 'perrylink-prd-proto'
```

3. 最初のプロンプト例：

> `./docs/checkout-prd.md` の画面とボタン遷移を解析し、4 状態切替と計測インスペクタ付きの単一 HTML App ワイヤーフレームを生成して、計測仕様表と漏れ監査を実行してください。

アンインストールは `dsh plugin --profile <name> remove dsh-prd-proto` です。

## 主な機能

- **PRD フロー構造化解析**：画面ノード、ボタン・フォーム・リスト要素と画面遷移を抽出します。
- **4 状態切替＋計測インスペクタ**：通常・空・読込中・エラー状態の切替と、要素クリックでイベント名・パラメータを表示するオーバーレイを内蔵。
- **マルチビューポート対応**：Web、ミニプログラム、モバイル App レイアウトをブラウザドライバ不要で出力。
- **決定論的計測漏れ監査**：UI 要素集合と計測イベント表を厳密に照合し、漏れと孤立イベントを検出します。

## コマンド・ツール・UI

オフライン閲覧可能な HTML を生成する 4 つのツールを登録します：

| ツール名 | リスク | 用途 |
| :--- | :--- | :--- |
| `prd_parse_flows` | R0（読取専用） | Markdown PRD から画面・UI 要素・遷移フローを抽出 |
| `prd_render_wireframe` | R1（ローカル書込） | 外部 CDN ゼロ・4 状態切替・計測インスペクタ付き単一 HTML を生成 |
| `prd_generate_tracking_spec` | R0（読取専用） | 画面と要素から標準計測イベント仕様表を生成 |
| `prd_audit_tracking_gaps` | R0（読取専用） | `uninstrumented_controls` と `orphan_events` を決定論的に検出 |

## 設定

追加の設定キーは不要です。`cordis.patch.yml` により自動でマウントされます：

```yaml
- insert:
    - id: perrylink-prd-proto
      name: 'dsh-prd-proto'
```

## セキュリティ境界と互換性

- **二軸プライバシー境界**：実行分離は `Plugin Local-Only`（生成 HTML も外部 CDN ゼロ）、エンドツーエンド境界は `Egress: Unknown (Host-Managed)` です。
- **適用範囲**：ローファイレビュー用途であり Figma のハイファイデザインは代替しません。`.docx` やスキャン資料は `dsh-ingest` で前処理してください。
- **互換性**：DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`、Node.js `^24.22.3 || >=26.13.1`、ネイティブ依存なし。

## 開発とライセンス

```bash
pnpm install
pnpm run check
```

[Apache-2.0](LICENSE) ライセンスで公開されています。

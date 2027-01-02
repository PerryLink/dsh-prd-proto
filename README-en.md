<div align="center">

# dsh-prd-proto

**PRD low-fidelity interactive wireframe and tracking-spec gap auditor for DeepSeek Harness: parses Markdown PRD flows, renders zero-CDN single-file HTML wireframes with 4-state toggles and tracking inspector overlay, and deterministically audits missing or orphan analytics events.**

[简体中文](README.md) | **English** | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

`v0.1.3` · DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · [Apache-2.0](LICENSE) · [Market Details](docs/MARKET-en.md)

</div>

`dsh-prd-proto` (Cordis row ID `perrylink-prd-proto`) serves product managers, analysts, and data product teams. It extracts pages, controls, and transitions from Markdown PRDs, renders offline single-file HTML wireframes (Web / Mini-Program / Mobile App viewports, 4 UI states, and tracking inspector overlay), and deterministically reports `uninstrumented_controls` and `orphan_events`.

## Quick Start

1. Install the plugin in your DSH workspace:

```bash
dsh plugin --profile <name> add dsh-prd-proto
```

2. Verify `perrylink-prd-proto` is mounted in your profile:

```powershell
dsh --profile <name> --dump-config | Select-String 'perrylink-prd-proto'
```

3. Try your first prompt:

> Parse the pages and button flows in `./docs/checkout-prd.md`, render a single-file App wireframe with 4-state toggles and tracking inspector mode, then generate a tracking spec and audit for missing events.

Uninstall with `dsh plugin --profile <name> remove dsh-prd-proto`. You can also browse and install via the PerryLink catalog source in DSH Desktop Market.

## Core Capabilities

- **Structured PRD Flow Parsing**: Extracts screens, buttons, forms, lists, and navigation transitions from Markdown PRDs.
- **4-State Wireframes + Tracking Inspector**: Single-file HTML supports Normal, Empty, Loading, and Error states plus a clickable overlay displaying each control's tracking event and properties.
- **Multi-Viewport Presets**: Supports Web desktop, WeChat Mini-Program, and Mobile App layouts offline with no browser driver or Figma plugin required.
- **Deterministic Tracking Gap Audit**: Compares wireframe controls against tracking specs via set difference to reliably flag `uninstrumented_controls` and `orphan_events`.

## Commands, Tools & UI

Registers 4 core tools producing offline-ready HTML wireframes:

| Tool | Risk Level | Purpose |
| :--- | :--- | :--- |
| `prd_parse_flows` | R0 (read-only) | Extracts screens, interactive controls, and transitions from Markdown PRDs |
| `prd_render_wireframe` | R1 (local write) | Renders a zero-CDN single-file HTML wireframe with 4-state toggles and tracking inspector |
| `prd_generate_tracking_spec` | R0 (read-only) | Generates standardized tracking event and parameter specification tables |
| `prd_audit_tracking_gaps` | R0 (read-only) | Deterministically flags `uninstrumented_controls` and `orphan_events` |

## Configuration

No extra configuration keys are required. Mounting is handled automatically by `cordis.patch.yml`:

```yaml
- insert:
    - id: perrylink-prd-proto
      name: 'dsh-prd-proto'
```

## Security Boundaries & Compatibility

- **Dual-Axis Privacy Boundary**: Axis 1 Execution Isolation is `Plugin Local-Only` (all parsing, HTML generation, and gap auditing run offline locally with zero external CDN assets). Axis 2 End-to-End Data Boundary is `Egress: Unknown (Host-Managed)`.
- **Scope & Input Boundaries**: Built for low-fidelity review prototypes rather than replacing Figma high-fidelity visual design; convert `.docx` or scanned PRDs via `dsh-ingest` first. Pairs with `dsh-ab-stat`, `dsh-officegen`, and `dsh-doublecheck`.
- **Compatibility**: DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (adapted for `0.4.1-alpha.1` PTC default mode); Node.js `^24.22.3 || >=26.13.1`; zero native dependencies.

## Development & License

```bash
pnpm install
pnpm run check
```

Released under the [Apache-2.0](LICENSE) license.

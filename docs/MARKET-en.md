# dsh-prd-proto — Market Details

**PRD Interactive Wireframe & Tracking Auditor**: Extracts pages, controls, and navigation flows from Markdown PRDs, renders zero-CDN single-file interactive HTML wireframes with 4-state toggles and a tracking inspector overlay, and deterministically audits `uninstrumented_controls` and `orphan_events`.

## Problem Solved

Requirement reviews frequently stall on abstract text PRDs or ship with missing and mismatched analytics events. `dsh-prd-proto` (Cordis row ID `perrylink-prd-proto`) provides 4 offline local tools for flow parsing, clickable low-fidelity wireframes (Web / Mini-Program / Mobile App viewports), tracking spec generation, and deterministic gap auditing with zero external CDN dependencies.

## Registered Tools

| Tool | Risk Level | Purpose |
| :--- | :---: | :--- |
| `prd_parse_flows` | R0 (read-only) | Extracts pages, interactive controls, and screen transitions from Markdown PRDs |
| `prd_render_wireframe` | R1 (local write) | Renders a zero-CDN single-file HTML wireframe with 4-state toggles and tracking inspector |
| `prd_generate_tracking_spec` | R0 (read-only) | Generates standardized tracking event and parameter tables from parsed flows |
| `prd_audit_tracking_gaps` | R0 (read-only) | Deterministically compares wireframe controls against tracking specs for gaps and orphans |

## Security & Privacy Boundaries

- **Execution Isolation (Plugin Local-Only)**: Flow parsing, HTML rendering, and set-difference auditing all run offline locally; generated HTML embeds everything inline with zero external fonts, icons, or scripts.
- **End-to-End Data Boundary (Host-Managed)**: Flow structures, tracking specs, and gap lists enter the host LLM context according to your host model endpoint.
- **Scope Boundary**: Designed for low-fidelity review prototypes and tracking alignment rather than replacing Figma high-fidelity design; convert `.docx` or scanned PRDs via `dsh-ingest` first.

## Compatibility & Interop

- **DeepSeek Harness**: `>=0.4.0-rc.1 <0.5.0-0` (adapted for `0.4.1-alpha.1` PTC default mode)
- **Node.js**: `^24.22.3 || >=26.13.1`
- **Ecosystem**: Pairs with `dsh-ab-stat`, `dsh-officegen`, and `dsh-doublecheck`.
- **License**: [Apache-2.0](../LICENSE)

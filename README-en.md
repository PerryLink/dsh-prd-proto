# dsh-prd-proto

[简体中文](README.md) | English

> PRD flow parser, low-fidelity HTML wireframe renderer, analytics tracking spec generator, and instrumentation gap auditor (`perrylink-prd-proto`).

<!-- automd:compat -->
- **DSH Compatibility**: `>=0.4.0-rc.1 <0.5.0-0`
- **Node.js**: `>=24.9.0 <25 || >=26.13.1`
- **Data Flow**: Local-only Markdown/PRD parsing and offline HTML wireframe output; zero external calls
- **License**: Apache-2.0
<!-- /automd:compat -->

## Overview

`dsh-prd-proto` bridges the gap between product requirement docs, interactive wireframes, and analytics tracking tables. It parses Markdown PRDs into structured user journeys and edge states, renders clickable offline wireframes, generates event tracking specs, and audits missing funnel instrumentation before engineering sprint kickoff.

## Quick Start

Install the plugin in DeepSeek Harness:

```bash
dsh plugin add dsh-prd-proto
```

Or configure it in `cordis.patch.yml`:

```yaml
plugins:
  perrylink-prd-proto:
    outputDir: ./prototypes
```

**First prompt to try**:

> Parse `checkout-v2-prd.md` into screen flows, render a clickable offline HTML wireframe, generate the event tracking spec, and audit whether any funnel step lacks an exposure or click event.

## Core Capabilities

- **PRD Flow Extraction**: Parses screens, user actions, branch conditions, and error/empty states from Markdown PRDs (`prd_parse_flows`).
- **Offline HTML Wireframes**: Renders clean, clickable low-fidelity prototypes with zero external dependencies (`prd_render_wireframe`).
- **Analytics Tracking Spec**: Generates structured event names, trigger conditions, and required properties (`prd_generate_tracking_spec`).
- **Tracking Gap Auditor**: Detects funnel drop-offs, orphan events, and missing attribution properties (`prd_audit_tracking_gaps`).

## How It Works

1. Extract structured screen and transition graphs via `prd_parse_flows`.
2. Render a reviewable prototype with `prd_render_wireframe`.
3. Produce the analytics event table (`prd_generate_tracking_spec`) and verify coverage (`prd_audit_tracking_gaps`).

## Tools

| Tool | Purpose | Side Effects |
| --- | --- | --- |
| `prd_parse_flows` | Parse Markdown PRD into structured screens, transitions, and edge states | Read-only |
| `prd_render_wireframe` | Render a self-contained clickable low-fidelity HTML wireframe | Writes HTML file |
| `prd_generate_tracking_spec` | Generate an analytics event tracking spec from parsed PRD flows | Writes spec or returns JSON |
| `prd_audit_tracking_gaps` | Audit a tracking spec against PRD flows for missing funnel or error events | Read-only |

## Configuration

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `outputDir` | `string` | `./prototypes` | Directory for generated wireframes and tracking specs |

## Security & Privacy Boundaries

- **Local-Only Product IP**: Unreleased PRDs, roadmap specs, and wireframes stay strictly on your machine.
- **Zero External CDNs**: Generated HTML wireframes open cleanly offline.

## Compatibility

Tested against DeepSeek Harness `0.4.0-rc.1`, `@deepseek-ai/cordis` `4.2.x`, and Node.js `24.9+`.

## FAQ

**Can I run `prd_audit_tracking_gaps` on an existing tracking sheet?**
Yes. Pass both the parsed PRD flows and your existing event list to pinpoint uninstrumented screens or dead events.

## Ecosystem

Part of the **PerryLink DSH Plugin Ecosystem**. Pairs naturally with `dsh-ab-stat` (experiment design & analysis) and `dsh-bi-canvas` (post-launch dashboards).

## Development & License

```bash
pnpm install
pnpm run check
```

Licensed under the **Apache-2.0** License.

<!-- automd:footer -->

import { defineTool } from '@deepseek-ai/dsh-tools'
import {
  auditTrackingGaps,
  generateTrackingSpec,
  parsePrdMarkdown,
  renderWireframeHtml,
} from '../core/engine.js'

function text(value: string): { type: 'text'; text: string }[] {
  return [{ type: 'text', text: value }]
}

function assertNotAborted(fiberSignal?: AbortSignal, execSignal?: AbortSignal): void {
  const signals = [fiberSignal, execSignal].filter((s): s is AbortSignal => Boolean(s))
  if (signals.length === 0) return
  const merged = signals.length === 1 ? signals[0] : AbortSignal.any(signals)
  if (merged.aborted) throw new Error('Operation cancelled')
}

export function createTools(fiberSignal?: AbortSignal) {
  const prdParseFlows = defineTool({
    name: 'prd_parse_flows',
    isConcurrencySafe: () => true,
    description:
      'Deterministically parse a Markdown PRD into screens, navigation links, interactive controls, and embedded @event() annotations.',
    parameters: {
      prd_markdown: { type: 'string', required: true, description: 'Markdown PRD text' },
    },
    output: {
      schema: {
        type: 'object',
        additionalProperties: false,
        properties: {
          title: { type: 'string', required: true },
          screen_count: { type: 'number', required: true },
          control_count: { type: 'number', required: true },
          screens_summary: { type: 'array', items: { type: 'string' }, required: true },
        },
      },
      render: (_args, value) =>
        text(`Parsed "${value.title}": ${value.screen_count} screens, ${value.control_count} controls.\n${value.screens_summary.join('\n')}`),
    },
    async execute(args, exec) {
      assertNotAborted(fiberSignal, exec?.signal)
      const prd = parsePrdMarkdown(args.prd_markdown)
      const controls = prd.screens.reduce((sum, s) => sum + s.controls.length, 0)
      return {
        title: prd.title,
        screen_count: prd.screens.length,
        control_count: controls,
        screens_summary: prd.screens.map((s) => `${s.screenId} (${s.title}): ${s.controls.length} controls`),
      }
    },
  })

  const prdRenderWireframe = defineTool({
    name: 'prd_render_wireframe',
    isConcurrencySafe: () => false,
    description:
      'Generate a zero-CDN single-file interactive HTML wireframe with 4-state switcher (normal/empty/loading/error) and floating tracking-spec inspector.',
    parameters: {
      prd_markdown: { type: 'string', required: true, description: 'Markdown PRD text' },
      output_path: { type: 'string', required: true, description: 'Destination HTML file path' },
      viewport: { type: 'string', enum: ['web', 'miniprogram', 'app'], description: 'Viewport preset (default app)' },
    },
    output: {
      schema: {
        type: 'object',
        additionalProperties: false,
        properties: {
          output_path: { type: 'string', required: true },
          screen_count: { type: 'number', required: true },
          size_bytes: { type: 'number', required: true },
        },
      },
      render: (_args, value) =>
        text(`Rendered 4-state wireframe (${value.screen_count} screens, ${value.size_bytes} bytes): ${value.output_path}`),
    },
    async execute(args, exec) {
      assertNotAborted(fiberSignal, exec?.signal)
      const prd = parsePrdMarkdown(args.prd_markdown)
      const res = await renderWireframeHtml({ prd, outputPath: args.output_path, viewport: args.viewport })
      return { output_path: res.outputPath, screen_count: res.screenCount, size_bytes: res.sizeBytes }
    },
  })

  const prdGenerateTrackingSpec = defineTool({
    name: 'prd_generate_tracking_spec',
    isConcurrencySafe: () => true,
    description:
      'Extract a structured analytics tracking specification table from PRD controls.',
    parameters: {
      prd_markdown: { type: 'string', required: true, description: 'Markdown PRD text' },
    },
    output: {
      schema: {
        type: 'object',
        additionalProperties: false,
        properties: {
          event_count: { type: 'number', required: true },
          rows: { type: 'array', items: { type: 'string' }, required: true },
        },
      },
      render: (_args, value) => text(`Extracted ${value.event_count} tracking event(s):\n${value.rows.join('\n')}`),
    },
    async execute(args, exec) {
      assertNotAborted(fiberSignal, exec?.signal)
      const prd = parsePrdMarkdown(args.prd_markdown)
      const spec = generateTrackingSpec(prd)
      return {
        event_count: spec.length,
        rows: spec.map((r) => `${r.eventName} | ${r.screenId} | ${r.trigger} | params=[${r.params.join(', ')}]`),
      }
    },
  })

  const prdAuditTrackingGaps = defineTool({
    name: 'prd_audit_tracking_gaps',
    isConcurrencySafe: () => true,
    description:
      'Deterministically cross-audit prototype controls against a declared tracking event list to report uninstrumented_controls[] and orphan_events[].',
    parameters: {
      prd_markdown: { type: 'string', required: true, description: 'Markdown PRD text' },
      declared_events: { type: 'array', items: { type: 'string' }, required: true, description: 'Declared event names from the analytics spec' },
    },
    output: {
      schema: {
        type: 'object',
        additionalProperties: false,
        properties: {
          coverage_pct: { type: 'number', required: true },
          uninstrumented_controls: { type: 'array', items: { type: 'string' }, required: true },
          orphan_events: { type: 'array', items: { type: 'string' }, required: true },
        },
      },
      render: (_args, value) =>
        text(
          `Tracking coverage: ${value.coverage_pct}% | Uninstrumented: ${value.uninstrumented_controls.length} | Orphan events: ${value.orphan_events.length}`,
        ),
    },
    async execute(args, exec) {
      assertNotAborted(fiberSignal, exec?.signal)
      const prd = parsePrdMarkdown(args.prd_markdown)
      const audit = auditTrackingGaps(prd, args.declared_events)
      return {
        coverage_pct: audit.coveragePct,
        uninstrumented_controls: audit.uninstrumented_controls.map((c) => `${c.controlId} (${c.screenId}: [${c.kind}] ${c.label})`),
        orphan_events: audit.orphan_events,
      }
    },
  })

  return [prdParseFlows, prdRenderWireframe, prdGenerateTrackingSpec, prdAuditTrackingGaps]
}

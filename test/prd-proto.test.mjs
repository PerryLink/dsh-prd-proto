import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, readFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { auditTrackingGaps, parsePrdMarkdown, renderWireframeHtml } from '../lib/core/engine.js'

test('dsh-prd-proto: parse PRD, 4-state wireframe HTML & tracking gap audit', async () => {
  const md = `# 会员续费改版
## 会员中心
- [button] 立即开通 -> 支付确认 @event(click_subscribe: plan_id, price)
- [link] 查看权益说明
## 支付确认
- [button] 确认支付 @event(click_pay: order_id)
`
  const prd = parsePrdMarkdown(md)
  assert.equal(prd.screens.length, 2)

  const audit = auditTrackingGaps(prd, ['click_subscribe', 'click_pay', 'legacy_unused_event'])
  assert.equal(audit.uninstrumented_controls.length, 1)
  assert.equal(audit.uninstrumented_controls[0].label, '查看权益说明')
  assert.deepEqual(audit.orphan_events, ['legacy_unused_event'])

  const dir = mkdtempSync(path.join(tmpdir(), 'dsh-prd-proto-test-'))
  const out = path.join(dir, 'proto.html')
  await renderWireframeHtml({ prd, outputPath: out, viewport: 'app' })
  const html = readFileSync(out, 'utf8')
  assert.ok(html.includes('埋点检视模式'))
  assert.ok(html.includes('data-state="empty"'))
})

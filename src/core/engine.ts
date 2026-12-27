import { randomBytes } from 'node:crypto'
import { mkdir, rename, writeFile } from 'node:fs/promises'
import path from 'node:path'

export type ControlKind = 'button' | 'input' | 'link' | 'tab' | 'toggle'

export interface PrdControl {
  controlId: string
  screenId: string
  kind: ControlKind
  label: string
  targetScreen?: string
  eventName?: string
  eventParams: string[]
}

export interface PrdScreen {
  screenId: string
  title: string
  notes: string[]
  controls: PrdControl[]
}

export interface ParsedPrd {
  title: string
  screens: PrdScreen[]
}

export interface TrackingSpecRow {
  eventName: string
  screenId: string
  controlId: string
  trigger: string
  params: string[]
}

export interface TrackingGapAudit {
  uninstrumented_controls: Array<{ controlId: string; screenId: string; kind: ControlKind; label: string }>
  orphan_events: string[]
  coveragePct: number
}

function slugify(raw: string, fallback: string): string {
  const ascii = raw
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\u4e00-\u9fa5]+/g, '_')
    .replace(/^_+|_+$/g, '')
  return ascii || fallback
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

async function atomicWrite(targetPath: string, content: string): Promise<void> {
  await mkdir(path.dirname(targetPath), { recursive: true })
  const tmp = `${targetPath}.${process.pid}.${randomBytes(4).toString('hex')}.tmp`
  await writeFile(tmp, content, 'utf8')
  await rename(tmp, targetPath)
}

/**
 * Deterministic Markdown PRD parser.
 * Syntax examples:
 *   # Product Title
 *   ## 首页 (screen)
 *   - [button] 立即购买 -> 结算页 @event(click_buy: sku_id, price)
 *   - [input] 手机号 @event(input_phone)
 */
export function parsePrdMarkdown(markdown: string): ParsedPrd {
  const lines = markdown.split(/\r?\n/)
  let title = 'PRD 原型'
  const screens: PrdScreen[] = []
  let current: PrdScreen | null = null
  let controlSeq = 0

  for (const rawLine of lines) {
    const line = rawLine.trim()
    if (!line) continue
    const h1 = /^#\s+(.+)$/.exec(line)
    if (h1 && screens.length === 0) {
      title = h1[1].trim()
      continue
    }
    const h2 = /^##\s+(.+)$/.exec(line)
    if (h2) {
      const screenTitle = h2[1].trim()
      current = {
        screenId: `scr_${screens.length + 1}_${slugify(screenTitle, 'page')}`,
        title: screenTitle,
        notes: [],
        controls: [],
      }
      screens.push(current)
      continue
    }
    if (!current) {
      current = { screenId: 'scr_1_main', title: '主页面', notes: [], controls: [] }
      screens.push(current)
    }

    const ctrlMatch = /^[-*]\s+\[(button|input|link|tab|toggle)\]\s*(.+)$/i.exec(line)
    if (ctrlMatch) {
      controlSeq += 1
      const kind = ctrlMatch[1].toLowerCase() as ControlKind
      let rest = ctrlMatch[2].trim()

      let eventName: string | undefined
      let eventParams: string[] = []
      const evMatch = /@event\(([^)]+)\)/i.exec(rest)
      if (evMatch) {
        const [evRaw, paramsRaw] = evMatch[1].split(':')
        eventName = evRaw.trim()
        if (paramsRaw) {
          eventParams = paramsRaw
            .split(/[,，]/)
            .map((p) => p.trim())
            .filter(Boolean)
        }
        rest = rest.replace(evMatch[0], '').trim()
      }

      let targetScreen: string | undefined
      const arrowMatch = /(?:->|→)\s*(.+)$/.exec(rest)
      if (arrowMatch) {
        targetScreen = arrowMatch[1].trim()
        rest = rest.replace(arrowMatch[0], '').trim()
      }

      current.controls.push({
        controlId: `ctl_${controlSeq}`,
        screenId: current.screenId,
        kind,
        label: rest || `${kind}_${controlSeq}`,
        ...(targetScreen ? { targetScreen } : {}),
        ...(eventName ? { eventName } : {}),
        eventParams,
      })
    } else if (/^[-*]\s+/.test(line)) {
      current.notes.push(line.replace(/^[-*]\s+/, '').trim())
    }
  }

  return { title, screens }
}

export function generateTrackingSpec(prd: ParsedPrd): TrackingSpecRow[] {
  const rows: TrackingSpecRow[] = []
  for (const scr of prd.screens) {
    for (const ctl of scr.controls) {
      if (!ctl.eventName) continue
      rows.push({
        eventName: ctl.eventName,
        screenId: scr.screenId,
        controlId: ctl.controlId,
        trigger: `${ctl.kind}:${ctl.label}`,
        params: ctl.eventParams,
      })
    }
  }
  return rows
}

export function auditTrackingGaps(prd: ParsedPrd, declaredSpecEvents: string[]): TrackingGapAudit {
  const allControls = prd.screens.flatMap((s) => s.controls)
  const declaredSet = new Set(declaredSpecEvents.map((e) => e.trim()).filter(Boolean))
  const usedInProto = new Set<string>()
  const uninstrumented_controls: TrackingGapAudit['uninstrumented_controls'] = []

  for (const ctl of allControls) {
    if (!ctl.eventName) {
      uninstrumented_controls.push({
        controlId: ctl.controlId,
        screenId: ctl.screenId,
        kind: ctl.kind,
        label: ctl.label,
      })
    } else {
      usedInProto.add(ctl.eventName)
    }
  }

  const orphan_events = [...declaredSet].filter((ev) => !usedInProto.has(ev))
  const covered = allControls.length - uninstrumented_controls.length
  const coveragePct = allControls.length > 0 ? Number(((covered / allControls.length) * 100).toFixed(1)) : 100

  return { uninstrumented_controls, orphan_events, coveragePct }
}

export async function renderWireframeHtml(params: {
  prd: ParsedPrd
  outputPath: string
  viewport?: 'web' | 'miniprogram' | 'app'
}): Promise<{ outputPath: string; sizeBytes: number; screenCount: number }> {
  const viewport = params.viewport ?? 'app'
  const widthPx = viewport === 'web' ? 980 : 390
  const payload = JSON.stringify(params.prd).replace(/</g, '\\u003c')

  const html = `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>${escapeHtml(params.prd.title)} — 低保真交互原型</title>
<style>
  body { margin:0; font-family:system-ui,-apple-system,sans-serif; background:#f3f4f6; color:#111827; padding:20px; }
  .toolbar { max-width:1040px; margin:0 auto 16px; background:#fff; border:1px solid #e5e7eb; border-radius:10px; padding:12px 16px; display:flex; gap:10px; flex-wrap:wrap; align-items:center; }
  .toolbar button, .toolbar select { padding:6px 10px; border:1px solid #d1d5db; border-radius:6px; background:#fff; cursor:pointer; font-size:13px; }
  .toolbar button.active { background:#2563eb; color:#fff; border-color:#2563eb; }
  .stage { max-width:${widthPx}px; margin:0 auto; background:#fff; border:2px solid #1f2937; border-radius:14px; padding:18px; min-height:460px; box-shadow:0 8px 24px rgba(0,0,0,.06); }
  .ctrl { display:block; width:100%; text-align:left; margin:8px 0; padding:10px 12px; border:1px dashed #6b7280; border-radius:8px; background:#f9fafb; cursor:pointer; }
  .ctrl.inspect-ok { border:2px solid #16a34a; background:#f0fdf4; }
  .ctrl.inspect-miss { border:2px solid #dc2626; background:#fef2f2; }
  .badge { font-size:11px; padding:2px 6px; border-radius:4px; margin-left:6px; background:#e5e7eb; }
  .state-box { padding:36px 16px; text-align:center; border:1px dashed #9ca3af; border-radius:8px; color:#6b7280; }
  #inspector { max-width:1040px; margin:12px auto 0; background:#111827; color:#f9fafb; border-radius:8px; padding:10px 14px; font-size:12px; display:none; }
</style>
</head>
<body>
<div class="toolbar">
  <strong>${escapeHtml(params.prd.title)}</strong>
  <select id="screenSel"></select>
  <button data-state="normal" class="active">正常态</button>
  <button data-state="empty">空态</button>
  <button data-state="loading">加载态</button>
  <button data-state="error">报错态</button>
  <button id="inspectBtn">埋点检视模式: 关</button>
</div>
<div class="stage" id="stage"></div>
<div id="inspector"></div>
<script>
const PRD = ${payload};
let activeScreen = 0, uiState = 'normal', inspectMode = false;
const sel = document.getElementById('screenSel');
const stage = document.getElementById('stage');
const inspector = document.getElementById('inspector');
PRD.screens.forEach((s, i) => { const o = document.createElement('option'); o.value = i; o.textContent = s.title; sel.appendChild(o); });
sel.addEventListener('change', () => { activeScreen = Number(sel.value); render(); });
document.querySelectorAll('[data-state]').forEach(btn => btn.addEventListener('click', () => {
  document.querySelectorAll('[data-state]').forEach(b => b.classList.remove('active'));
  btn.classList.add('active'); uiState = btn.dataset.state; render();
}));
document.getElementById('inspectBtn').addEventListener('click', (e) => {
  inspectMode = !inspectMode;
  e.target.textContent = '埋点检视模式: ' + (inspectMode ? '开' : '关');
  e.target.classList.toggle('active', inspectMode);
  inspector.style.display = inspectMode ? 'block' : 'none';
  render();
});
function render() {
  const s = PRD.screens[activeScreen] || { title: '空', notes: [], controls: [] };
  if (uiState !== 'normal') {
    const msg = uiState === 'empty' ? '暂无数据（空态占位）' : uiState === 'loading' ? '骨架屏加载中…' : '网络异常，点击重试（报错态）';
    stage.innerHTML = '<h2>' + s.title + '</h2><div class="state-box">' + msg + '</div>';
    return;
  }
  stage.innerHTML = '<h2>' + s.title + '</h2>' +
    (s.notes.length ? '<ul>' + s.notes.map(n => '<li>' + n + '</li>').join('') + '</ul>' : '') +
    s.controls.map((c, idx) => {
      const cls = inspectMode ? (c.eventName ? 'ctrl inspect-ok' : 'ctrl inspect-miss') : 'ctrl';
      const tag = inspectMode ? '<span class="badge">' + (c.eventName || '未埋点') + '</span>' : '';
      return '<button class="' + cls + '" data-idx="' + idx + '">[' + c.kind + '] ' + c.label + (c.targetScreen ? ' → ' + c.targetScreen : '') + tag + '</button>';
    }).join('');
  stage.querySelectorAll('.ctrl').forEach(el => el.addEventListener('click', () => {
    const c = s.controls[Number(el.dataset.idx)];
    if (inspectMode) {
      inspector.textContent = c.eventName ? ('埋点: ' + c.eventName + ' | 参数: [' + c.eventParams.join(', ') + '] | 控件: ' + c.controlId) : ('警告: 控件 ' + c.controlId + ' (' + c.label + ') 尚未配置埋点！');
      return;
    }
    if (c.targetScreen) {
      const targetIdx = PRD.screens.findIndex(x => x.title.includes(c.targetScreen));
      if (targetIdx >= 0) { activeScreen = targetIdx; sel.value = String(targetIdx); render(); }
    }
  }));
}
render();
</script>
</body>
</html>
`
  const resolved = path.resolve(params.outputPath)
  await atomicWrite(resolved, html)
  return {
    outputPath: resolved,
    sizeBytes: Buffer.byteLength(html, 'utf8'),
    screenCount: params.prd.screens.length,
  }
}

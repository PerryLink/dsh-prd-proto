<div align="center">

# dsh-prd-proto

**Low-Fidelity-Wireframe-Generator und Tracking-Lücken-Auditor für DeepSeek Harness: parst Markdown-PRD-Flows, erzeugt eine Zero-CDN-Einzeldatei-HTML mit 4 Zuständen und Tracking-Inspektor und prüft deterministisch fehlende und verwaiste Events.**

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | **Deutsch** | [Русский](README-ru.md)

`v0.1.2` · DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · [Apache-2.0](LICENSE) · [Market Details](docs/MARKET-en.md)

</div>

`dsh-prd-proto` (Cordis-Zeilen-ID `perrylink-prd-proto`) extrahiert Screens, Steuerelemente und Übergänge aus Markdown-PRDs, rendert offline lauffähige Einzeldatei-HTML-Wireframes (Web / Mini-Program / Mobile App, 4 Zustände, Tracking-Inspektor) und meldet deterministisch `uninstrumented_controls` sowie `orphan_events`.

## Schnellstart

1. Plugin im DSH-Workspace installieren:

```bash
dsh plugin --profile <name> add dsh-prd-proto
```

2. Prüfen, ob `perrylink-prd-proto` im Profil eingebunden ist:

```powershell
dsh --profile <name> --dump-config | Select-String 'perrylink-prd-proto'
```

3. Erster Test-Prompt:

> Parse die Screens und Button-Flows in `./docs/checkout-prd.md`, erstelle ein Einzeldatei-App-Wireframe mit 4 Zuständen und Tracking-Inspektor, generiere die Tracking-Spezifikation und prüfe auf Lücken.

Deinstallation: `dsh plugin --profile <name> remove dsh-prd-proto`.

## Kernfunktionen

- **Strukturiertes PRD-Flow-Parsing**: Extrahiert Screens, Buttons, Formulare, Listen und Navigation aus Markdown.
- **4-Zustände-Wireframe + Tracking-Inspektor**: Schaltet zwischen Normal, Leer, Laden und Fehler um und zeigt beim Klick Event und Parameter.
- **Multi-Viewport-Presets**: Web, Mini-Program und Mobile App komplett offline ohne Browser-Treiber oder Figma-Plugin.
- **Deterministisches Tracking-Audit**: Vergleicht UI-Elemente und Tracking-Tabelle per Mengendifferenz.

## Befehle, Tools und UI

Registriert 4 Kern-Tools für Offline-HTML-Wireframes:

| Tool | Risiko | Zweck |
| :--- | :--- | :--- |
| `prd_parse_flows` | R0 (schreibgeschützt) | Extrahiert Screens, Steuerelemente und Übergänge aus Markdown-PRDs |
| `prd_render_wireframe` | R1 (lokales Schreiben) | Erzeugt Zero-CDN-Einzeldatei-HTML mit 4 Zuständen und Tracking-Inspektor |
| `prd_generate_tracking_spec` | R0 (schreibgeschützt) | Erstellt standardisierte Tracking-Event- und Parameter-Tabellen |
| `prd_audit_tracking_gaps` | R0 (schreibgeschützt) | Erkennt deterministisch `uninstrumented_controls` und `orphan_events` |

## Konfiguration

Keine zusätzlichen Konfigurationsschlüssel erforderlich. Die Einbindung erfolgt automatisch über `cordis.patch.yml`:

```yaml
- insert:
    - id: perrylink-prd-proto
      name: 'dsh-prd-proto'
```

## Sicherheitsgrenzen und Kompatibilität

- **Zwei-Achsen-Datenschutzgrenze**: Ausführungsisolation `Plugin Local-Only` (generiertes HTML ohne externes CDN); Ende-zu-Ende-Grenze `Egress: Unknown (Host-Managed)`.
- **Abgrenzung**: Für Low-Fidelity-Reviews gedacht, ersetzt kein Figma-High-Fidelity-Design; `.docx` vorab über `dsh-ingest` konvertieren.
- **Kompatibilität**: DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`; Node.js `^24.22.3 || >=26.13.1`; keine nativen Abhängigkeiten.

## Entwicklung und Lizenz

```bash
pnpm install
pnpm run check
```

Veröffentlicht unter der [Apache-2.0](LICENSE)-Lizenz.

<div align="center">

# dsh-prd-proto

**Plugin de prototipos interactivos de baja fidelidad y auditoría de analítica para DeepSeek Harness: analiza flujos PRD en Markdown, genera wireframes HTML de un solo archivo sin CDN con 4 estados e inspector de eventos, y detecta de forma determinista controles sin instrumentar y eventos huérfanos.**

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | **Español** | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

`v0.1.2` · DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · [Apache-2.0](LICENSE) · [Market Details](docs/MARKET-en.md)

</div>

`dsh-prd-proto` (ID de fila Cordis `perrylink-prd-proto`) extrae pantallas, controles y transiciones desde PRD en Markdown, genera wireframes HTML interactivos offline (Web / Mini-Program / Mobile App, 4 estados e inspector de tracking) y detecta de forma determinista `uninstrumented_controls` y `orphan_events`.

## Inicio rápido

1. Instala el plugin en tu espacio de trabajo DSH:

```bash
dsh plugin --profile <name> add dsh-prd-proto
```

2. Verifica que `perrylink-prd-proto` esté montado en tu perfil:

```powershell
dsh --profile <name> --dump-config | Select-String 'perrylink-prd-proto'
```

3. Prueba tu primer prompt:

> Analiza las pantallas y botones de `./docs/checkout-prd.md`, genera un wireframe HTML de un solo archivo para App con 4 estados e inspector de eventos, y audita si faltan eventos en la tabla de tracking.

Para desinstalar, ejecuta `dsh plugin --profile <name> remove dsh-prd-proto`.

## Capacidades principales

- **Análisis estructurado de flujos PRD**: Extrae pantallas, botones, formularios, listas y transiciones desde Markdown.
- **Wireframe de 4 estados + inspector de tracking**: Alterna entre Normal, Vacío, Cargando y Error y muestra al hacer clic el evento y sus propiedades.
- **Varios viewports**: Web, Mini-Program y Mobile App sin drivers de navegador ni plugins de Figma.
- **Auditoría determinista de huecos**: Compara controles y especificación de tracking mediante diferencia de conjuntos.

## Comandos, herramientas e interfaz

Registra 4 herramientas principales que generan wireframes HTML offline:

| Herramienta | Riesgo | Propósito |
| :--- | :--- | :--- |
| `prd_parse_flows` | R0 (solo lectura) | Extrae pantallas, controles y transiciones desde PRD en Markdown |
| `prd_render_wireframe` | R1 (escritura local) | Genera HTML de un solo archivo sin CDN con 4 estados e inspector de tracking |
| `prd_generate_tracking_spec` | R0 (solo lectura) | Genera tablas estandarizadas de eventos y parámetros de tracking |
| `prd_audit_tracking_gaps` | R0 (solo lectura) | Detecta de forma determinista `uninstrumented_controls` y `orphan_events` |

## Configuración

No se requieren claves de configuración adicionales. `cordis.patch.yml` monta el plugin automáticamente:

```yaml
- insert:
    - id: perrylink-prd-proto
      name: 'dsh-prd-proto'
```

## Límites de seguridad y compatibilidad

- **Límite de privacidad de doble eje**: Aislamiento `Plugin Local-Only` (HTML generado sin CDN externo); frontera extremo a extremo `Egress: Unknown (Host-Managed)`.
- **Alcance**: Prototipos de baja fidelidad para revisión, no sustituye diseños de alta fidelidad en Figma; convierte `.docx` con `dsh-ingest` primero.
- **Compatibilidad**: DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`; Node.js `^24.22.3 || >=26.13.1`; cero dependencias nativas.

## Desarrollo y licencia

```bash
pnpm install
pnpm run check
```

Publicado bajo la licencia [Apache-2.0](LICENSE).

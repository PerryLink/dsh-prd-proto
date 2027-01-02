<div align="center">

# dsh-prd-proto

**Плагин генерации интерактивных low-fidelity прототипов и аудита разметки событий по PRD для DeepSeek Harness: разбирает Markdown PRD, создаёт автономный HTML-прототип без CDN с 4 состояниями и инспектором событий, и детерминированно выявляет пропущенные и осиротевшие события.**

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | **Русский**

`v0.1.3` · DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · [Apache-2.0](LICENSE) · [Market Details](docs/MARKET-en.md)

</div>

`dsh-prd-proto` (ID строки Cordis `perrylink-prd-proto`) извлекает экраны, элементы управления и переходы из Markdown PRD, рендерит автономный кликабельный HTML-прототип (Web / Mini-Program / Mobile App, 4 состояния и инспектор трекинга) и детерминированно находит `uninstrumented_controls` и `orphan_events`.

## Быстрый старт

1. Установите плагин в рабочую область DSH:

```bash
dsh plugin --profile <name> add dsh-prd-proto
```

2. Проверьте, что `perrylink-prd-proto` подключён в профиле:

```powershell
dsh --profile <name> --dump-config | Select-String 'perrylink-prd-proto'
```

3. Первый запрос для проверки:

> Разбери экраны и кнопки в `./docs/checkout-prd.md`, сгенерируй автономный HTML-прототип App с 4 состояниями и режимом инспектора событий, затем создай таблицу трекинга и проверь пропуски.

Удаление: `dsh plugin --profile <name> remove dsh-prd-proto`.

## Основные возможности

- **Структурированный парсинг PRD**: Извлекает экраны, кнопки, формы, списки и переходы из Markdown.
- **Прототип с 4 состояниями и инспектором событий**: Переключение Normal / Empty / Loading / Error и всплывающая карточка события при клике.
- **Несколько вьюпортов**: Web, Mini-Program и Mobile App офлайн без драйверов браузера и плагинов Figma.
- **Детерминированный аудит трекинга**: Точное сравнение множеств элементов и таблицы событий.

## Команды, инструменты и интерфейс

Регистрирует 4 инструмента для автономных HTML-прототипов:

| Инструмент | Риск | Назначение |
| :--- | :--- | :--- |
| `prd_parse_flows` | R0 (только чтение) | Извлекает экраны, элементы управления и переходы из Markdown PRD |
| `prd_render_wireframe` | R1 (локальная запись) | Генерирует автономный HTML без CDN с 4 состояниями и инспектором |
| `prd_generate_tracking_spec` | R0 (только чтение) | Создаёт стандартную таблицу событий и параметров трекинга |
| `prd_audit_tracking_gaps` | R0 (только чтение) | Детерминированно выявляет `uninstrumented_controls` и `orphan_events` |

## Конфигурация

Дополнительные ключи конфигурации не требуются. Подключение выполняется автоматически через `cordis.patch.yml`:

```yaml
- insert:
    - id: perrylink-prd-proto
      name: 'dsh-prd-proto'
```

## Границы безопасности и совместимость

- **Двухосевая граница приватности**: Изоляция — `Plugin Local-Only` (HTML без внешних CDN); сквозная граница — `Egress: Unknown (Host-Managed)`.
- **Границы применения**: Low-fidelity прототипы для ревью, не заменяют Figma; `.docx` предварительно конвертируйте через `dsh-ingest`.
- **Совместимость**: DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`; Node.js `^24.22.3 || >=26.13.1`; без нативных зависимостей.

## Разработка и лицензия

```bash
pnpm install
pnpm run check
```

Распространяется под лицензией [Apache-2.0](LICENSE).

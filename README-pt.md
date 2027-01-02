<div align="center">

# dsh-prd-proto

**Plugin de protótipos interativos de baixa fidelidade e auditoria de tracking para DeepSeek Harness: analisa fluxos PRD em Markdown, gera wireframes HTML de arquivo único sem CDN com 4 estados e inspetor de eventos, e audita deterministicamente controles sem tracking e eventos órfãos.**

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | **Português** | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

`v0.1.3` · DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · [Apache-2.0](LICENSE) · [Market Details](docs/MARKET-en.md)

</div>

`dsh-prd-proto` (ID Cordis `perrylink-prd-proto`) extrai telas, controles e transições de PRDs em Markdown, gera wireframes HTML clicáveis offline (Web / Mini-Program / Mobile App, 4 estados e inspetor de tracking) e identifica deterministicamente `uninstrumented_controls` e `orphan_events`.

## Início rápido

1. Instale o plugin no seu workspace DSH:

```bash
dsh plugin --profile <name> add dsh-prd-proto
```

2. Verifique se `perrylink-prd-proto` está montado no perfil:

```powershell
dsh --profile <name> --dump-config | Select-String 'perrylink-prd-proto'
```

3. Experimente o primeiro comando:

> Analise as telas e fluxos de botões de `./docs/checkout-prd.md`, gere um wireframe App em arquivo único HTML com 4 estados e modo inspetor de tracking, depois gere a tabela de eventos e audite lacunas.

Para desinstalar, execute `dsh plugin --profile <name> remove dsh-prd-proto`.

## Recursos principais

- **Análise estruturada de fluxos PRD**: Extrai telas, botões, formulários, listas e transições a partir de Markdown.
- **Wireframe de 4 estados + inspetor de tracking**: Alterna entre Normal, Vazio, Carregando e Erro e exibe eventos/parâmetros ao clicar nos controles.
- **Múltiplos viewports**: Web, Mini-Program e Mobile App offline sem driver de navegador ou plugin do Figma.
- **Auditoria determinista de lacunas**: Compara controles e especificação de tracking por diferença de conjuntos.

## Comandos, ferramentas e interface

Registra 4 ferramentas principais que geram wireframes HTML offline:

| Ferramenta | Risco | Finalidade |
| :--- | :--- | :--- |
| `prd_parse_flows` | R0 (somente leitura) | Extrai telas, controles interativos e transições de PRDs em Markdown |
| `prd_render_wireframe` | R1 (escrita local) | Gera HTML de arquivo único sem CDN com 4 estados e inspetor de tracking |
| `prd_generate_tracking_spec` | R0 (somente leitura) | Gera tabela padronizada de eventos e parâmetros de tracking |
| `prd_audit_tracking_gaps` | R0 (somente leitura) | Detecta deterministicamente `uninstrumented_controls` e `orphan_events` |

## Configuração

Nenhuma chave adicional é necessária. A montagem é feita automaticamente via `cordis.patch.yml`:

```yaml
- insert:
    - id: perrylink-prd-proto
      name: 'dsh-prd-proto'
```

## Limites de segurança e compatibilidade

- **Fronteira de privacidade em dois eixos**: Isolamento `Plugin Local-Only` (HTML gerado sem CDN externo); fronteira ponta a ponta `Egress: Unknown (Host-Managed)`.
- **Escopo**: Protótipos de baixa fidelidade para revisão, sem substituir Figma de alta fidelidade; converta `.docx` com `dsh-ingest` antes.
- **Compatibilidade**: DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`; Node.js `^24.22.3 || >=26.13.1`; zero dependências nativas.

## Desenvolvimento e licença

```bash
pnpm install
pnpm run check
```

Distribuído sob a licença [Apache-2.0](LICENSE).

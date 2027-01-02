<div align="center">

# dsh-prd-proto

**DeepSeek Harness용 PRD 저충실도 인터랙티브 와이어프레임 및 트래킹 누락 감사 플러그인: Markdown PRD 흐름을 파싱하고 외부 CDN 없는 4상태 전환·트래킹 인스펙터 단일 HTML 와이어프레임을 생성하며 누락 컨트롤과 고아 이벤트를 결정론적으로 점검합니다.**

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | **한국어** | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

`v0.1.3` · DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · [Apache-2.0](LICENSE) · [Market Details](docs/MARKET-en.md)

</div>

`dsh-prd-proto`(Cordis 행 ID `perrylink-prd-proto`)는 추상적인 PRD 문서와 배포 후 트래킹 누락 문제를 해결합니다. Markdown PRD에서 화면·컨트롤·전환 흐름을 추출해 오프라인 단일 HTML 와이어프레임을 생성하고 `uninstrumented_controls`와 `orphan_events`를 결정론적으로 감사합니다.

## 빠른 시작

1. DSH 워크스페이스에 플러그인을 설치합니다:

```bash
dsh plugin --profile <name> add dsh-prd-proto
```

2. 프로필에 `perrylink-prd-proto`가 마운트되었는지 확인합니다:

```powershell
dsh --profile <name> --dump-config | Select-String 'perrylink-prd-proto'
```

3. 설치 후 첫 프롬프트 예시:

> `./docs/checkout-prd.md`의 화면과 버튼 흐름을 파싱하고 4상태 전환과 트래킹 인스펙터가 포함된 단일 파일 App 와이어프레임을 생성한 뒤, 트래킹 명세표와 누락 여부를 감사해 주세요.

제거는 `dsh plugin --profile <name> remove dsh-prd-proto`로 실행합니다.

## 핵심 기능

- **PRD 흐름 구조화 파싱**: 화면 노드, 버튼·폼·목록 컨트롤 및 전환 관계를 추출합니다.
- **4상태 + 트래킹 인스펙터 프로토타입**: 정상·빈 상태·로딩·오류 전환과 컨트롤 클릭 시 이벤트/속성을 보여주는 오버레이를 내장합니다.
- **다중 뷰포트 프리셋**: Web, 미니프로그램, 모바일 App 레이아웃을 브라우저 드라이버 없이 생성합니다.
- **결정론적 트래킹 갭 감사**: 컨트롤 집합과 이벤트 표를 비교해 누락 컨트롤과 고아 이벤트를 정확히 탐지합니다.

## 명령어, 도구 및 UI

오프라인 HTML 와이어프레임을 생성하는 4개 도구를 등록합니다:

| 도구 이름 | 위험도 | 용도 |
| :--- | :--- | :--- |
| `prd_parse_flows` | R0 (읽기 전용) | Markdown PRD에서 화면, 컨트롤, 전환 흐름 추출 |
| `prd_render_wireframe` | R1 (로컬 쓰기) | 외부 CDN 없는 4상태·트래킹 인스펙터 단일 HTML 생성 |
| `prd_generate_tracking_spec` | R0 (읽기 전용) | 표준 트래킹 이벤트 및 파라미터 명세표 생성 |
| `prd_audit_tracking_gaps` | R0 (읽기 전용) | `uninstrumented_controls` 및 `orphan_events` 결정론적 감사 |

## 설정

별도의 설정 키가 필요하지 않으며 `cordis.patch.yml`을 통해 자동 마운트됩니다:

```yaml
- insert:
    - id: perrylink-prd-proto
      name: 'dsh-prd-proto'
```

## 보안 경계 및 호환성

- **이중 축 프라이버시 경계**: 실행 격리는 `Plugin Local-Only`(생성 HTML도 외부 CDN 없음), 종단 간 데이터 경계는 `Egress: Unknown (Host-Managed)`입니다.
- **적용 범위**: 저충실도 리뷰용 프로토타입이며 Figma 고충실도 디자인을 대체하지 않습니다. `.docx` 등은 `dsh-ingest`로 먼저 변환하세요.
- **호환성**: DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`, Node.js `^24.22.3 || >=26.13.1`, 네이티브 의존성 없음.

## 개발 및 라이선스

```bash
pnpm install
pnpm run check
```

[Apache-2.0](LICENSE) 라이선스로 배포됩니다.

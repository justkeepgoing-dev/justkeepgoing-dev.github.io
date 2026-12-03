# AGENTS.md — KnowledgeHub 작업 규칙

이 파일은 이 저장소를 수정하는 모든 AI 에이전트(ChatGPT, Hermes, Codex 등)와 사람이 따라야 하는 규칙입니다. 작업 전에 끝까지 읽습니다.

## 1. 저장소 목적

AI와의 대화에서 얻은 학습 지식을 Markdown으로 축적하고, GitHub Pages의 `/knowledge-hub/`에 게시합니다. 원본은 특정 서비스에 종속되지 않는 Markdown + YAML입니다.

저장소의 Pages 워크플로가 문서 검증과 빌드를 실행합니다. 공개 저장소이므로 커밋하기 전에 문서, 이미지, 커밋 메시지에 직업·경력·연락처·회사 내부 정보가 없는지 확인합니다.

## 2. 폴더 구조

```text
KnowledgeHub/
├── AGENTS.md                  # 이 파일 (작업 규칙)
├── README.md                  # 사람용 개요, 운영·복구 방법
├── docs/                      # ★ 콘텐츠 작성 에이전트가 수정하는 곳
│   ├── index.md               # 홈 (수정 불필요)
│   ├── recent.md              # 최근 변경 화면 (수정 불필요)
│   ├── <카테고리>/index.md     # 카테고리 소개. 폴더 + index.md 가 있으면 메뉴 자동 생성
│   ├── <카테고리>/<문서>.md
│   ├── public/images/<카테고리>/   # 이미지
│   └── .vitepress/            # 사이트 코드 (명시 요청 없이는 수정 금지)
├── schemas/                   # front matter·시각화 블록 JSON Schema (코드 취급)
├── scripts/                   # 검증 스크립트 (코드 취급)
```

현재 카테고리: `ax-pi`(AX), `programming`(프로그래밍), `ai-ml`(AI/ML), `guide`(사이트 가이드).

## 3. 변경 범위와 배포 정책 (가장 중요)

- 지식허브에 올려 달라는 요청은 공개 저장소 `justkeepgoing-dev/justkeepgoing-dev.github.io`의 `knowledgehub-source/`에 반영합니다. `main` 반영 후 GitHub Pages 배포 결과를 확인합니다.
- 콘텐츠 작성 에이전트는 **`docs/**/*.md`와 `docs/public/` 이미지만** 변경합니다.
- 코드·스키마·스크립트·의존성·배포 설정은 사용자가 **명시적으로 요청한 경우에만** 수정합니다.
- `AGENTS.md`는 사용자가 요청한 경우에만 수정합니다.
- Markdown 안에 `<script>`, `<style>` 태그를 쓰지 않습니다(검증 실패).
- 사용자가 요청하지 않은 문서 삭제, 파일 이동, 대규모 재편을 하지 않습니다.
- 비밀키, 토큰, 비밀번호, 개인 식별 정보, 로그, 회사 내부 데이터(실제 테이블명·시스템 정보·기밀 문서)를 저장하지 않습니다.

## 4. 작업 절차

1. **기존 문서부터 찾습니다.** 같은 주제의 문서가 있으면 새로 만들지 말고 그 문서를 보완합니다. `docs/` 아래 파일명, front matter의 `title`·`aliases`·`tags`, 각 카테고리의 `glossary.md`를 확인합니다.
2. 기존 내용을 보존하면서 수정합니다. 틀린 내용을 고칠 때만 기존 문장을 바꿉니다.
3. 수정한 문서의 `updated`를 오늘 날짜(YYYY-MM-DD, 한국 시간)로 바꿉니다.
4. 새 용어가 나오면 해당 카테고리의 용어 사전에 한 줄을 추가합니다.
5. 관련 문서끼리 `related`로 연결합니다.
6. 가능하면 검증 명령(8절)을 실행합니다. 실행할 수 없는 환경이면 커밋 메시지나 답변에 "검증 미실행"이라고 명시합니다.
7. 커밋 메시지는 한국어로 무엇을 바꿨는지 적습니다. 예: `ax-pi: 온톨로지 문서에 SHACL 비교 추가`

## 5. 문서 형식

### 5.1 파일명

- 소문자 영문 kebab-case: `docs/ax-pi/knowledge-graph.md` (규칙: `^[a-z0-9]+(-[a-z0-9]+)*\.md$`)
- 새 카테고리는 폴더를 만들고 `index.md`를 둡니다. 설정 파일 수정은 필요 없습니다.

### 5.2 front matter (필수)

스키마: `schemas/frontmatter.schema.json`. 정의되지 않은 키를 넣으면 검증이 실패합니다.

| 키 | 필수 | 형식 | 설명 |
| --- | --- | --- | --- |
| `id` | 필수 | 소문자·숫자·`-`, 구분자 `.` (예: `ax-pi.ontology`) | 안정적 문서 ID. 한 번 정하면 바꾸지 않음. 저장소 전체에서 유일 |
| `title` | 필수 | 문자열 | 문서 제목 |
| `category` | 필수 | 소문자·숫자·`-` | 문서가 있는 폴더 이름과 같아야 함 (루트 문서는 `home`) |
| `tags` | 필수 | 문자열 배열 (중복 불가, 없으면 `[]`) | 주제 태그 |
| `summary` | 필수 | 문자열, 1~200자 | 홈·목록·관련 문서 카드에 표시 |
| `updated` | 필수 | `YYYY-MM-DD` | 마지막 수정일 (한국 시간) |
| `related` | 선택 | 문서 id 배열 | 존재하는 id만. 상대 문서에는 역링크가 자동 표시됨 |
| `aliases` | 선택 | 문자열 배열 | 검색용 별칭 (약어, 영문명, 다른 표기) |
| `order` | 선택 | 숫자 | 사이드바·목록 정렬 (작을수록 위) |
| `status` | 선택 | `draft` 또는 `stable` | `draft`면 메뉴·목록에서 숨김 |
| `icon` | 선택 | 6.1절 아이콘 이름 | 카테고리 `index.md`에서 홈 카드 아이콘으로 사용 |
| `pageClass` | 선택 | `kh-glossary-page` | 용어 사전 문서 전용 (모바일 카드 배치) |
| `sources` | 선택 | `{title, url, checked}` 배열 | 실제로 열어 확인한 출처만. `url`은 http(s), `checked`는 `YYYY-MM-DD` |

```yaml
---
id: ax-pi.knowledge-graph
title: 지식 그래프(Knowledge Graph)
category: ax-pi
tags: [지식그래프, SPARQL]
summary: 지식 그래프의 구성 요소와 구현 방식 비교
updated: 2026-12-01
related: [ax-pi.ontology]
aliases: [KG, 지식그래프]
order: 3
sources:
  - title: W3C SPARQL 1.1 Query Language
    url: https://www.w3.org/TR/sparql11-query/
    checked: 2026-12-01
---
```

카테고리 `index.md` 예시:

```markdown
---
id: data-eng
title: 데이터 엔지니어링
category: data-eng
tags: [데이터]
summary: 데이터 파이프라인, 모델링, 품질 관리 학습 정리
updated: 2026-12-01
icon: database
order: 4
---

# 데이터 엔지니어링

카테고리 소개 한두 문장.

<KhCategory />
```

`<KhCategory />`는 카테고리 문서 카드 목록을 자동으로 만드는 태그이며 카테고리 `index.md`에서만 사용합니다. 그 밖의 Vue 컴포넌트 태그나 HTML은 쓰지 않습니다.

### 5.3 본문 작성 규칙

- 한국어가 기본입니다. 약어는 **문서에서 처음 나올 때** 영문 풀네임을 함께 씁니다. 예: `KG(Knowledge Graph, 지식 그래프)`
- 첫 줄은 `# 제목` 하나. 이후 `##`, `###`로 구조화합니다(오른쪽 목차 자동 생성).
- 간결하고 정확하게 씁니다. **실제 사례와 가상의 예시를 구분**하고, 가상 예시는 "가상 예시"라고 밝힙니다.
- 문서와 학습 설명, 코드·시각화·퀴즈의 예시는 쇼핑몰 주문, 구매 요청, 발주·납품, 정산 등 여러 회사에서 통하는 가상의 업무로 작성합니다. 설비·공정·부품을 중심으로 한 예시는 사용하지 않습니다.
- **검증된 사실과 추정을 구분**합니다. 확인하지 못한 내용은 "확인 필요" 또는 "일반적으로 알려진 내용"이라고 표시합니다. 출처를 꾸며내지 않습니다.
- 내부 링크는 상대 경로: `[온톨로지](./ontology.md)`, 다른 카테고리: `[RAG](../ai-ml/rag.md)`. 없는 문서로 링크하면 검증 실패.
- 이미지: `docs/public/images/<카테고리>/이름.png`에 저장하고 `![설명](/images/<카테고리>/이름.png)`로 참조합니다. 대체 텍스트 필수.
- 콜아웃: `> [!NOTE]`, `> [!TIP]`, `> [!WARNING]` 또는 `::: tip 제목` … `:::`, `::: warning`, `::: danger`, `::: details 제목`.
- 코드 블록에는 언어를 지정합니다: ` ```sql `, ` ```python `, ` ```yaml ` 등.
- **굵게 표시 주의**: 닫는 `**` 바로 앞이 괄호·따옴표·마침표 같은 문장부호이고 바로 뒤에 한글이 붙으면 굵게가 적용되지 않습니다(CommonMark 규칙). 검증 스크립트가 오류로 잡습니다.
  - 잘못: `**규칙(스키마)**입니다`, `**"주문이다"**가`
  - 올바름: `**규칙**(스키마)입니다`, `"**주문이다**"가`
- 문서는 시각화 없이도 의미가 통해야 합니다. 그래프·다이어그램 앞이나 뒤에 핵심을 **문장으로도** 설명합니다.

### 5.4 용어 사전

- 각 카테고리의 `glossary.md`에 Markdown 표로 관리합니다. 열 순서 고정: `용어 | 약어 | 영문 풀네임 | 한 줄 정의 | 상세`
- 용어당 **한 줄 정의**만 씁니다. 자세한 설명은 별도 문서를 만들고 `상세` 열에서 링크합니다.
- 약어가 없으면 `—`를 씁니다. 용어 사전 문서는 `tags`에 `용어사전`, front matter에 `pageClass: kh-glossary-page`를 넣습니다.

## 6. 시각화 블록

Vue 코드나 HTML을 직접 쓰지 않습니다. 언어 이름이 `kh-<종류>`인 코드 블록 안에 YAML 데이터를 씁니다. 각 블록은 `schemas/viz/<종류>.schema.json`으로 검증되며, **스키마에 없는 속성을 쓰거나 필수 속성이 빠지면 빌드가 실패**합니다(기존 사이트는 유지). 렌더링 예시는 사이트의 "사이트 가이드 → 시각화 컴포넌트 문법"(`docs/guide/components.md`)에서 볼 수 있습니다.

| 블록 | 컴포넌트 | 용도 |
| --- | --- | --- |
| `kh-cards` | ConceptCard / CardGrid | 핵심 개념, 기술 소개 |
| `kh-flow` | FlowChart | 단계형 프로세스, 업무 흐름 |
| `kh-architecture` | Architecture | 계층형 시스템 구성 + 데이터 흐름 |
| `kh-graph` | KnowledgeGraph | 노드·관계 그래프 (선택 시 상세) |
| `kh-compare` | CompareTable | 기술별 비교표 |
| `kh-tree` | TreeView | 분류·계층 구조 |
| `kh-quiz` | Quiz | 객관식 문제, 정답·해설 |
| `kh-chart` | Chart | 수치 비교 가로 막대 차트 |
| `mermaid` | Mermaid | 범용 다이어그램 (시퀀스, 상태도 등) |

### 6.1 공통 규칙

- 모든 `kh-*` 블록은 선택 속성 `title`(블록 제목, 문자열)을 가질 수 있습니다.
- `tone` 허용값: `neutral` `blue` `green` `amber` `red` `purple`
- `icon` 허용값: `network` `code` `brain` `book` `database` `workflow` `layers` `search` `shield` `users` `git-branch` `boxes` `file` `lightbulb` `target` `check` `alert` `compass` `puzzle` `cpu` `server` `tree` `scale` `bot` `factory` `wrench` `bell` `share` `clock` `sparkles` `bookmark` `folder` `chat` `clipboard` `table` `settings` `zap` `link` `tag`
- 텍스트 값 안에서는 `**굵게**`와 `` `코드` ``만 적용됩니다. Markdown 링크는 표시되지 않으니 `link` 속성을 씁니다.
- `link` 값: 사이트 내부 경로(`/ax-pi/ontology`, `./ontology.md`) 또는 `https://` 주소. 내부 경로는 존재해야 합니다.
- YAML 값에 `:` `#` `[` `{` 가 들어가거나 `예: ...`처럼 콜론이 포함되면 반드시 큰따옴표로 감쌉니다.

### 6.2 kh-cards — 개념 카드

| 속성 | 필수 | 형식 | 제약·설명 |
| --- | --- | --- | --- |
| `columns` | 선택 | 정수 1~4 | 고정 열 수. 생략 시 자동. 모바일은 항상 1열 |
| `cards` | **필수** | 배열 (1개 이상) | |
| `cards[].title` | **필수** | 문자열 | |
| `cards[].subtitle` | 선택 | 문자열 | |
| `cards[].icon` | 선택 | 6.1 아이콘 이름 | 목록 외 값은 검증 실패 |
| `cards[].body` | 선택 | 문자열 | |
| `cards[].points` | 선택 | 문자열 배열 | 글머리표 목록 |
| `cards[].tags` | 선택 | 문자열 배열 | |
| `cards[].link` | 선택 | 경로/URL | 카드 전체가 링크가 됨 |
| `cards[].tone` | 선택 | 6.1 tone | 아이콘 배경색 |

```kh-cards
columns: 2
cards:
  - title: Ontology
    subtitle: 개념 수준
    icon: layers
    tone: purple
    body: 개념과 관계 **규칙**을 정의합니다.
    points: ["예: 주문, 상품, 배송 클래스"]
  - title: Knowledge Graph
    subtitle: 데이터 수준
    icon: network
    tone: blue
    body: 실제 개체를 연결합니다.
    link: /ax-pi/knowledge-graph
```

### 6.3 kh-flow — 단계형 프로세스

| 속성 | 필수 | 형식 | 제약·설명 |
| --- | --- | --- | --- |
| `direction` | 선택 | `vertical`(기본) / `horizontal` | horizontal도 760px 이하 화면에서는 세로로 재배치 |
| `steps` | **필수** | 배열 (1개 이상) | 순서대로 번호 표시 |
| `steps[].title` | **필수** | 문자열 | |
| `steps[].body` | 선택 | 문자열 | |
| `steps[].owner` | 선택 | 문자열 | 담당자 배지 |
| `steps[].output` | 선택 | 문자열 | "산출물" 표시 |
| `steps[].tone` | 선택 | 6.1 tone | |

```kh-flow
direction: horizontal
steps:
  - title: 질문 정의
    owner: 현업
    body: Agent가 답할 질문을 정합니다.
    output: 질문 목록
  - title: 검증
    tone: green
    body: 실제 질문으로 시험합니다.
```

### 6.4 kh-architecture — 시스템 구성도

| 속성 | 필수 | 형식 | 제약·설명 |
| --- | --- | --- | --- |
| `layers` | **필수** | 배열 (1개 이상) | 위에서 아래로 쌓임 |
| `layers[].title` | **필수** | 문자열 | |
| `layers[].tone` | 선택 | 6.1 tone | 계층 배경색 |
| `layers[].nodes` | **필수** | 배열 (1개 이상) | |
| `layers[].nodes[].id` | **필수** | 문자열 | 블록 전체에서 유일 |
| `layers[].nodes[].title` | **필수** | 문자열 | |
| `layers[].nodes[].body` | 선택 | 문자열 | |
| `flows` | 선택 | 배열 | 데이터 흐름 목록. 노드를 누르면 관련 흐름 강조 |
| `flows[].from` / `flows[].to` | **필수** | 노드 id | 존재하는 id만 |
| `flows[].label` | 선택 | 문자열 | |

```kh-architecture
layers:
  - title: 사용자
    tone: blue
    nodes:
      - { id: phone, title: 스마트폰·PC, body: 주문 조회 }
  - title: 서버
    tone: green
    nodes:
      - { id: web, title: 주문 조회 서비스 }
flows:
  - { from: phone, to: web, label: HTTPS }
```

### 6.5 kh-graph — 관계 그래프

| 속성 | 필수 | 형식 | 제약·설명 |
| --- | --- | --- | --- |
| `layout` | 선택 | `force`(기본) / `columns` | columns는 그룹별 열 배치, `groups` 필수 |
| `height` | 선택 | 정수 200~900 | 최대 표시 높이(px) |
| `groups` | 선택 | 배열 | 범례·색상. `layout: columns`이면 필수 |
| `groups[].id` / `groups[].label` | **필수** | 문자열 | |
| `groups[].tone` | 선택 | 6.1 tone | |
| `nodes` | **필수** | 배열 1~80개 | |
| `nodes[].id` / `nodes[].label` | **필수** | 문자열 | id는 블록 안에서 유일 |
| `nodes[].group` | 선택 | 그룹 id | `groups`가 있으면 존재하는 id만 |
| `nodes[].description` | 선택 | 문자열 | 노드 선택 시 표시 |
| `nodes[].link` | 선택 | 경로/URL | 상세 패널에 "문서 보기" |
| `edges` | **필수** | 배열 | |
| `edges[].source` / `edges[].target` | **필수** | 노드 id | 존재하는 id만 |
| `edges[].label` | 선택 | 문자열 | 관계 이름 |
| `edges[].dashed` | 선택 | `true`/`false` | 점선 (예: instance of) |

```kh-graph
layout: columns
groups:
  - { id: onto, label: "Ontology (개념)", tone: purple }
  - { id: kg, label: "Knowledge Graph (개체)", tone: blue }
nodes:
  - { id: Order, label: 주문, group: onto, description: 주문 클래스 }
  - { id: ord1001, label: ORD-1001, group: kg, description: 가상 예시 }
edges:
  - { source: ord1001, target: Order, label: instance of, dashed: true }
```

### 6.6 kh-compare — 비교표

| 속성 | 필수 | 형식 | 제약·설명 |
| --- | --- | --- | --- |
| `criterionLabel` | 선택 | 문자열 | 첫 열 머리글 (기본 "구분") |
| `items` | **필수** | 문자열 배열 2~6개 | 비교 대상 |
| `highlight` | 선택 | 정수 ≥ 0 | 강조할 `items` 인덱스 (0부터) |
| `rows` | **필수** | 배열 (1개 이상) | |
| `rows[].criterion` | **필수** | 문자열 | 비교 기준 |
| `rows[].values` | **필수** | 문자열 배열 | **개수가 `items`와 같아야 함** |

```kh-compare
items: [RDF, OWL]
highlight: 1
rows:
  - criterion: 역할
    values: [데이터 모델, 온톨로지 언어]
  - criterion: 추론
    values: [없음, "**논리 추론**"]
```

### 6.7 kh-tree — 계층 구조

| 속성 | 필수 | 형식 | 제약·설명 |
| --- | --- | --- | --- |
| `open` | 선택 | 정수 ≥ 0 (기본 2) | 기본으로 펼칠 깊이 |
| `nodes` | **필수** | 배열 (1개 이상) | |
| `nodes[].label` | **필수** | 문자열 | |
| `nodes[].description` | 선택 | 문자열 | |
| `nodes[].children` | 선택 | 같은 형식의 배열 (재귀) | |

```kh-tree
open: 2
nodes:
  - label: 상품
    description: 최상위 클래스
    children:
      - label: 주방용품
      - label: 음료 용기
        children:
          - label: 보온병
```

### 6.8 kh-quiz — 객관식 퀴즈

| 속성 | 필수 | 형식 | 제약·설명 |
| --- | --- | --- | --- |
| `questions` | **필수** | 배열 (1개 이상) | |
| `questions[].question` | **필수** | 문자열 | |
| `questions[].options` | **필수** | 문자열 배열 2~6개 | |
| `questions[].answer` | **필수** | 정수 ≥ 0 | 정답 `options` 인덱스 (**0부터**) |
| `questions[].explanation` | 선택 | 문자열 | 정답 확인 후 표시 |

```kh-quiz
questions:
  - question: RDF의 최소 진술 단위는?
    options: [트리플, 테이블, 문서]
    answer: 0
    explanation: 주어–술어–목적어 트리플입니다.
```

### 6.9 kh-chart — 막대 차트

| 속성 | 필수 | 형식 | 제약·설명 |
| --- | --- | --- | --- |
| `type` | 선택 | `bar` | 현재 가로 막대만 지원 |
| `unit` | 선택 | 문자열 | 값 뒤에 붙는 단위 |
| `max` | 선택 | 숫자 | 막대 최대값 (생략 시 최댓값) |
| `items` | **필수** | 배열 1~30개 | |
| `items[].label` | **필수** | 문자열 | |
| `items[].value` | **필수** | 숫자 | |
| `items[].note` | 선택 | 문자열 | |
| `items[].tone` | 선택 | 6.1 tone | 기본 blue |

실측값이 아닌 개념적 비교라면 `title`에 그 사실을 밝힙니다.

```kh-chart
title: 문서 수 (예시)
type: bar
unit: 건
items:
  - { label: 용어 사전, value: 14 }
  - { label: 개념 문서, value: 4, tone: green }
```

### 6.10 mermaid — 범용 다이어그램

위 블록으로 표현하기 어려운 시퀀스 다이어그램, 상태도 등에 사용합니다. 브라우저에서 SVG로 그리며 원문은 "다이어그램 원문 보기"로 항상 볼 수 있습니다.

- 단순한 `flowchart TD/LR`, `sequenceDiagram`, `stateDiagram-v2`를 우선 사용합니다.
- 노드 텍스트에 괄호·콜론 등 특수문자가 있으면 `A["텍스트(설명)"]`처럼 큰따옴표로 감쌉니다.
- 다이어그램 바로 앞이나 뒤에 내용을 문장으로도 설명합니다.
- 현재 Mermaid 문법 오류는 빌드에서 걸러지지 않습니다. 커밋 후 사이트에서 "Mermaid 렌더링 실패" 표시가 없는지 확인합니다.

```mermaid
flowchart LR
  A[질문 정의] --> B[모델링] --> C[검증]
  C -->|개념 누락| B
```

## 7. 하지 말 것

- 지원 목록에 없는 블록(`kh-timeline` 등), Vue 컴포넌트 태그(`<KhCategory />` 제외), HTML 레이아웃 코드 생성
- 출처 URL을 추측해서 작성
- 회사 실제 데이터·내부 시스템 정보·기밀 문서 저장
- 기존 문서의 `id` 변경, 중복 문서 생성, 요청 없는 삭제
- `main` 이력 강제 덮어쓰기(force push)

## 8. 검증 명령

```bash
npm ci --ignore-scripts      # 최초 1회 (Node.js 22 이상)
npm run validate             # front matter, id 중복, related, 내부 링크, 시각화 블록 스키마, 비밀정보 패턴, 굵게 오류
npm run build                # 실제 사이트 빌드 (시각화 블록 오류가 있으면 실패)
npm run dev                  # 로컬 미리보기 http://127.0.0.1:5173
```

GitHub 웹 편집기나 ChatGPT처럼 명령을 실행할 수 없는 환경에서는 위 규칙을 직접 점검하고 "검증 미실행"을 명시합니다. 커밋 후 배포 결과는 사이트의 "최근 변경" 화면 또는 GitHub Actions의 Pages 배포 실행로 확인합니다.

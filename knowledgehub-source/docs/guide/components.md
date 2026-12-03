---
id: guide.components
title: 시각화 컴포넌트 문법
category: guide
tags: [가이드, 시각화, 문법]
summary: kh-cards, kh-flow, kh-architecture, kh-graph, kh-compare, kh-tree, kh-quiz, kh-chart, mermaid 블록 작성법과 예제
updated: 2026-12-03
order: 2
related: [guide.writing]
---

# 시각화 컴포넌트 문법

이 문서의 쇼핑몰 예시는 모두 가상입니다.

시각화는 Vue 코드를 직접 쓰지 않고, Markdown 안에 **언어 이름이 `kh-<종류>`인 코드 블록**을 넣고 내용을 YAML로 적습니다.

- 지원 종류: `kh-cards`, `kh-flow`, `kh-architecture`, `kh-graph`, `kh-compare`, `kh-tree`, `kh-quiz`, `kh-chart`, 그리고 범용 다이어그램용 `mermaid`
- 각 블록은 `schemas/viz/<종류>.schema.json`으로 검증됩니다. 정의되지 않은 속성을 쓰면 **빌드가 실패**하고 기존 사이트가 유지됩니다.
- Obsidian, GitHub 등 다른 도구에서는 YAML 코드 블록으로 보이므로 내용 자체를 읽을 수 있습니다. 그래도 핵심 설명은 블록 앞뒤 **본문 문장으로도** 적습니다.
- 텍스트 값에는 `**굵게**`와 `` `코드` ``만 사용할 수 있습니다. 링크·HTML은 표시되지 않습니다(카드·노드의 `link` 속성 사용).
- `tone` 값: `neutral`, `blue`, `green`, `amber`, `red`, `purple`
- `icon` 값: `network`, `code`, `brain`, `book`, `database`, `workflow`, `layers`, `search`, `shield`, `users`, `git-branch`, `boxes`, `file`, `lightbulb`, `target`, `check`, `alert`, `compass`, `puzzle`, `cpu`, `server`, `tree`, `scale`, `bot`, `factory`, `wrench`, `bell`, `share`, `clock`, `sparkles`, `bookmark`, `folder`, `chat`, `clipboard`, `table`, `settings`, `zap`, `link`, `tag`
- 문자열에 `:`, `#`, `[`, `{` 등이 들어가면 큰따옴표로 감쌉니다.

## kh-cards — ConceptCard / CardGrid

- 용도: 핵심 개념, 기술 소개 카드 묶음
- 필수: `cards[]`, 각 카드의 `title`
- 선택: `columns`(1~4, 좁은 화면에서는 1열), 카드별 `subtitle`, `icon`, `body`, `points[]`, `tags[]`, `link`, `tone`
- 공통 선택: `title`(블록 제목)

````md
```kh-cards
columns: 2
cards:
  - title: Ontology
    subtitle: 개념 수준
    icon: layers
    tone: purple
    body: 개념과 관계 **규칙**을 정의합니다.
    points: [클래스, 관계 유형]
    tags: [스키마]
  - title: Knowledge Graph
    subtitle: 데이터 수준
    icon: network
    tone: blue
    body: 실제 개체를 연결합니다.
    link: /ax-pi/knowledge-graph
```
````

렌더링 결과:

```kh-cards
columns: 2
cards:
  - title: Ontology
    subtitle: 개념 수준
    icon: layers
    tone: purple
    body: 개념과 관계 **규칙**을 정의합니다.
    points: [클래스, 관계 유형]
    tags: [스키마]
  - title: Knowledge Graph
    subtitle: 데이터 수준
    icon: network
    tone: blue
    body: 실제 개체를 연결합니다.
    link: /ax-pi/knowledge-graph
```

## kh-flow — FlowChart

- 용도: 구축 프로세스, 업무 흐름 같은 단계형 절차
- 필수: `steps[]`, 각 단계의 `title`
- 선택: `direction`(vertical 기본 / horizontal: 760px 이하에서 세로로 재배치), 단계별 `body`, `owner`, `output`, `tone`
- 공통 선택: `title`(블록 제목)

````md
```kh-flow
direction: horizontal
steps:
  - title: 질문 정의
    owner: 현업
    body: Agent가 답할 질문을 정합니다.
    output: 질문 목록
  - title: 모델링
    body: 필요한 개념만 정의합니다.
  - title: 검증
    tone: green
    body: 실제 질문으로 시험합니다.
```
````

렌더링 결과:

```kh-flow
direction: horizontal
steps:
  - title: 질문 정의
    owner: 현업
    body: Agent가 답할 질문을 정합니다.
    output: 질문 목록
  - title: 모델링
    body: 필요한 개념만 정의합니다.
  - title: 검증
    tone: green
    body: 실제 질문으로 시험합니다.
```

## kh-architecture — Architecture

- 용도: 시스템 구성과 데이터 흐름. 위에서 아래로 계층을 쌓음
- 필수: `layers[]`(`title`, `nodes[]`), 노드의 `id`, `title`
- 선택: 계층별 `tone`, 노드 `body`, `flows[]`(`from`, `to`, `label`: 노드 id 참조). 노드를 누르면 관련 흐름만 강조
- 공통 선택: `title`(블록 제목)

````md
```kh-architecture
layers:
  - title: 사용자
    tone: blue
    nodes:
      - { id: customer, title: 고객, body: 주문 내역 확인 }
  - title: 가상 온라인 쇼핑몰
    tone: green
    nodes:
      - { id: storefront, title: 주문 내역 화면 }
      - { id: orders, title: 주문 조회 서비스 }
  - title: 원천 데이터
    tone: neutral
    nodes:
      - { id: database, title: 주문 데이터베이스 }
flows:
  - { from: customer, to: storefront, label: 주문 내역 열기 }
  - { from: storefront, to: orders, label: 주문 조회 }
  - { from: orders, to: database, label: 주문 번호로 조회 }
```
````

렌더링 결과:

```kh-architecture
layers:
  - title: 사용자
    tone: blue
    nodes:
      - { id: customer, title: 고객, body: 주문 내역 확인 }
  - title: 가상 온라인 쇼핑몰
    tone: green
    nodes:
      - { id: storefront, title: 주문 내역 화면 }
      - { id: orders, title: 주문 조회 서비스 }
  - title: 원천 데이터
    tone: neutral
    nodes:
      - { id: database, title: 주문 데이터베이스 }
flows:
  - { from: customer, to: storefront, label: 주문 내역 열기 }
  - { from: storefront, to: orders, label: 주문 조회 }
  - { from: orders, to: database, label: 주문 번호로 조회 }
```

## kh-graph — KnowledgeGraph

- 용도: 개념·개체 간 관계. 노드 선택 시 상세 설명과 연결 관계 표시
- 필수: `nodes[]`(`id`, `label`), `edges[]`(`source`, `target`)
- 선택: `layout`(force 기본 / columns: 그룹별 열 배치, `groups` 필수), `groups[]`, 노드 `group`·`description`·`link`, 엣지 `label`·`dashed`, `height`. 노드 최대 80개
- 공통 선택: `title`(블록 제목)

````md
```kh-graph
layout: force
groups:
  - { id: c, label: 개념, tone: purple }
  - { id: i, label: 개체, tone: blue }
nodes:
  - { id: order, label: 주문, group: c, description: 주문 클래스 }
  - { id: shipment, label: 배송, group: c }
  - { id: ord1001, label: ORD-1001, group: i, link: /ax-pi/ontology }
edges:
  - { source: shipment, target: order, label: 대상 주문 }
  - { source: ord1001, target: order, label: instance of, dashed: true }
```
````

렌더링 결과:

```kh-graph
layout: force
groups:
  - { id: c, label: 개념, tone: purple }
  - { id: i, label: 개체, tone: blue }
nodes:
  - { id: order, label: 주문, group: c, description: 주문 클래스 }
  - { id: shipment, label: 배송, group: c }
  - { id: ord1001, label: ORD-1001, group: i, link: /ax-pi/ontology }
edges:
  - { source: shipment, target: order, label: 대상 주문 }
  - { source: ord1001, target: order, label: instance of, dashed: true }
```

## kh-compare — CompareTable

- 용도: 기술·개념별 비교
- 필수: `items[]`(2~6개), `rows[]`(`criterion`, `values[]`)
- 선택: `criterionLabel`, `highlight`(강조할 items 인덱스). `values` 개수는 `items` 개수와 같아야 함. 좁은 화면에서 첫 열 고정 + 가로 스크롤
- 공통 선택: `title`(블록 제목)

````md
```kh-compare
criterionLabel: 구분
items: [RDF, OWL]
highlight: 1
rows:
  - criterion: 역할
    values: [데이터 모델, 온톨로지 언어]
  - criterion: 추론
    values: [없음, "**논리 추론**"]
```
````

렌더링 결과:

```kh-compare
criterionLabel: 구분
items: [RDF, OWL]
highlight: 1
rows:
  - criterion: 역할
    values: [데이터 모델, 온톨로지 언어]
  - criterion: 추론
    values: [없음, "**논리 추론**"]
```

## kh-tree — TreeView

- 용도: 분류·계층 구조
- 필수: `nodes[]`, 각 노드의 `label`
- 선택: `open`(기본 펼침 깊이, 기본 2), 노드 `description`, `children[]`(재귀)
- 공통 선택: `title`(블록 제목)

````md
```kh-tree
open: 1
nodes:
  - label: 상품
    description: 최상위 클래스
    children:
      - label: 주방용품
      - label: 음료 용기
        children:
          - label: 보온병
```
````

렌더링 결과:

```kh-tree
open: 1
nodes:
  - label: 상품
    description: 최상위 클래스
    children:
      - label: 주방용품
      - label: 음료 용기
        children:
          - label: 보온병
```

## kh-quiz — Quiz (P1)

- 용도: 객관식 문제, 정답 확인과 해설
- 필수: `questions[]`(`question`, `options[]` 2~6개, `answer`: 0부터 시작하는 정답 인덱스)
- 선택: `explanation`
- 공통 선택: `title`(블록 제목)

````md
```kh-quiz
questions:
  - question: RDF의 최소 진술 단위는?
    options: [트리플, 테이블, 문서]
    answer: 0
    explanation: 주어–술어–목적어 트리플입니다.
```
````

렌더링 결과:

```kh-quiz
questions:
  - question: RDF의 최소 진술 단위는?
    options: [트리플, 테이블, 문서]
    answer: 0
    explanation: 주어–술어–목적어 트리플입니다.
```

## kh-chart — Chart (P1)

- 용도: 수치 비교 막대 차트
- 필수: `items[]`(`label`, `value`)
- 선택: `type`(현재 bar만 지원), `unit`, `max`, 항목별 `note`, `tone`. 항목 최대 30개
- 공통 선택: `title`(블록 제목)

````md
```kh-chart
type: bar
unit: 건
items:
  - { label: 용어 사전, value: 14 }
  - { label: 개념 문서, value: 4, tone: green }
```
````

렌더링 결과:

```kh-chart
type: bar
unit: 건
items:
  - { label: 용어 사전, value: 14 }
  - { label: 개념 문서, value: 4, tone: green }
```

## mermaid — 범용 다이어그램

시퀀스 다이어그램, 상태도처럼 위 컴포넌트로 표현하기 어려운 그림에 사용합니다. 브라우저에서 SVG로 그리며, 원문은 "다이어그램 원문 보기"로 항상 확인할 수 있습니다. Mermaid 문법 오류는 빌드에서 걸러지지 않으므로 화면에서 "Mermaid 렌더링 실패" 표시가 없는지 확인합니다.

````md
```mermaid
sequenceDiagram
  participant C as 고객
  participant S as 쇼핑몰
  participant D as 배송 조회 서비스
  C->>S: 주문 배송 상태 조회
  S->>D: 주문 번호로 배송 조회
  D-->>S: 배송 상태 반환
  S-->>C: 배송 상태 표시
```
````

렌더링 결과:

```mermaid
sequenceDiagram
  participant C as 고객
  participant S as 쇼핑몰
  participant D as 배송 조회 서비스
  C->>S: 주문 배송 상태 조회
  S->>D: 주문 번호로 배송 조회
  D-->>S: 배송 상태 반환
  S-->>C: 배송 상태 표시
```

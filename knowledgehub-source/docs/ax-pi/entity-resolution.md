---
id: ax-pi.entity-resolution
title: Entity Resolution (개체 식별 및 통합)
category: ax-pi
tags: [EntityResolution, 데이터매핑, 기준정보, 지식그래프]
summary: 구매·발주·쇼핑몰의 상품 식별자를 연결하는 방법과 매칭 규칙, 검증 및 지식그래프 활용
updated: 2026-12-03
related: [ax-pi.ontology, ax-pi.knowledge-graph, ax-pi.ai-ready-data, ax-pi.glossary]
aliases: [ER, 개체 식별, Record Linkage, Entity Matching]
order: 5
---

# Entity Resolution (개체 식별 및 통합)

ER(Entity Resolution)은 서로 다른 레코드가 현실 세계의 동일한 개체를 나타내는지 판단하고 연결하는 기술입니다. 온톨로지가 개념의 의미를 정의한다면 ER은 실제 개체의 동일성을 판단합니다. 아래 데이터는 모두 가상 예시입니다.

## 1. 시스템마다 다른 상품 식별자

| 시스템 | 원천 상품 ID | 상품명 | 관련 정보 |
| --- | --- | --- | --- |
| 구매 | PUR-001 | 보온병 500ml 검정 | 구매 단가 12000원 |
| 발주 | PO-ITEM-01 | 검정 보온병 0.5L | 발주 수량 100개 |
| 쇼핑몰 | SKU-A01 | 500ml 블랙 보온병 | 판매 수량 80개 |

세 레코드가 동일 상품인지 확인하지 않으면 구매 단가, 발주 수량, 판매 이력을 정확히 연결하기 어렵습니다. 상품명이 유사하다는 사실만으로 동일성을 확정하지 않습니다.

```kh-graph
title: 적용 전 — 시스템별 분리
layout: columns
groups:
  - { id: buy, label: 구매, tone: blue }
  - { id: po, label: 발주, tone: purple }
  - { id: shop, label: 쇼핑몰, tone: green }
nodes:
  - { id: p, label: PUR-001, group: buy }
  - { id: cost, label: 구매 단가, group: buy }
  - { id: o, label: PO-ITEM-01, group: po }
  - { id: qty, label: 발주 수량, group: po }
  - { id: s, label: SKU-A01, group: shop }
  - { id: sales, label: 판매 이력, group: shop }
edges:
  - { source: p, target: cost, label: 단가 }
  - { source: o, target: qty, label: 수량 }
  - { source: s, target: sales, label: 판매 }
```

```kh-graph
title: 적용 후 — 공통 상품 개체 연결
layout: force
groups:
  - { id: source, label: 원천 식별자, tone: blue }
  - { id: core, label: 공통 개체, tone: amber }
  - { id: info, label: 업무 정보, tone: green }
nodes:
  - { id: p, label: PUR-001, group: source }
  - { id: o, label: PO-ITEM-01, group: source }
  - { id: s, label: SKU-A01, group: source }
  - { id: c, label: PRODUCT-0001, group: core, description: 검증된 공통 상품 식별자 }
  - { id: cost, label: 구매 단가, group: info }
  - { id: qty, label: 발주 수량, group: info }
  - { id: sales, label: 판매 이력, group: info }
edges:
  - { source: p, target: c, label: 매핑 }
  - { source: o, target: c, label: 매핑 }
  - { source: s, target: c, label: 매핑 }
  - { source: c, target: cost, label: 구매 정보 }
  - { source: c, target: qty, label: 발주 정보 }
  - { source: c, target: sales, label: 판매 정보 }
```

원천 ID를 변경하지 않고 검증된 공통 식별자로 연결합니다. 단가와 수량은 실제 거래별 시점과 단위를 유지합니다.

## 2. 매칭 방법

```kh-cards
columns: 3
cards:
  - title: Deterministic Matching
    subtitle: 규칙 기반
    icon: check
    tone: green
    body: 검증된 상품 바코드 또는 브랜드와 상품 코드 조합을 비교합니다. 코드의 유일성과 유효 기간을 확인합니다.
  - title: Probabilistic Matching
    subtitle: 확률 기반
    icon: scale
    tone: blue
    body: 브랜드, 상품명, 용량, 색상 등 속성의 일치 여부와 식별력을 종합합니다.
  - title: ML / AI Matching
    subtitle: 머신러닝 및 AI 기반
    icon: brain
    tone: purple
    body: 텍스트 임베딩이나 학습 모델로 유사 후보를 찾습니다. 유사성이 동일성을 보장하지는 않습니다.
```

신뢰할 수 있는 기준정보와 고유 식별자가 있다면 규칙 기반을 우선 적용하고 미해결 사례에 확률 기반 또는 머신러닝을 활용합니다. 세 방식은 서로 배타적이지 않습니다.

## 3. 매칭 점수 예시

```kh-chart
title: 가상 가중치 배분 (실측값 아님)
max: 100
unit: 점
items:
  - { label: 상품 바코드, value: 40 }
  - { label: 브랜드, value: 25 }
  - { label: 모델 코드, value: 20 }
  - { label: 용량, value: 10 }
  - { label: 색상, value: 5 }
```

각 속성이 일치하면 해당 점수를 더하는 단순 학습용 모델입니다. 예를 들어 색상 정보만 누락되고 나머지가 일치하면 95점입니다. 90점 이상은 자동 매칭 후보, 60~89점은 검토 후보, 60점 미만은 보류로 설정할 수 있습니다. 점수는 실제 확률이 아니며 임계값은 검증 데이터로 조정해야 합니다. 색상이나 바코드가 명시적으로 충돌하면 점수와 별개로 제외하거나 검토합니다. 누락과 불일치는 구분합니다.

## 4. 대표 개체와 매핑 테이블

| Entity_ID | 개체 유형 | 상품명 |
| --- | --- | --- |
| PRODUCT-0001 | Product | 보온병 500ml 검정 |
| PRODUCT-0002 | Product | 보온병 750ml 검정 |

| Entity_ID | Source | Source_ID |
| --- | --- | --- |
| PRODUCT-0001 | 구매 | PUR-001 |
| PRODUCT-0001 | 발주 | PO-ITEM-01 |
| PRODUCT-0001 | 쇼핑몰 | SKU-A01 |
| PRODUCT-0002 | 쇼핑몰 | SKU-A02 |

Canonical ID(대표 식별자)와 원천 식별자의 매핑을 관리하면 관계형 데이터베이스에서도 조인으로 업무 데이터를 연결할 수 있습니다. 매칭 근거, 점수, 승인 상태, 출처, 유효 기간, 변경 이력을 함께 관리합니다. 원천 시스템과 ID의 조합 및 유효 기간을 고려하고, 잘못된 통합을 되돌릴 수 있어야 합니다.

## 5. 동일성과 관계의 구분

```kh-graph
title: 상품과 상품 옵션은 별도 개체
nodes:
  - { id: product, label: 보온병 상품군 }
  - { id: black, label: 500ml 검정 }
  - { id: white, label: 500ml 흰색 }
  - { id: large, label: 750ml 검정 }
edges:
  - { source: product, target: black, label: hasVariant }
  - { source: product, target: white, label: hasVariant }
  - { source: product, target: large, label: hasVariant }
```

상품군과 판매 옵션은 관리 단위가 다르므로 동일 개체로 합치지 않습니다. 상품 코드 재사용, 이름 변경, 포장 단위 차이, 단종 후 신규 상품 등록, 동일 브랜드의 유사 상품도 주의합니다. 발주서와 발주 항목 역시 별개 개체입니다.

## 6. 구축 절차

```kh-flow
steps:
  - title: 개체 정의
    body: 상품군, 판매 옵션, 공급업체 등 식별 단위를 결정합니다.
  - title: 원천 데이터 수집
    body: 구매·발주·쇼핑몰의 식별자와 비교 속성을 확보합니다.
  - title: Data Normalization
    body: 공백, 대소문자, 용량 단위 및 코드 형식을 표준화합니다.
  - title: Candidate Generation
    body: 브랜드나 상품 코드 등을 활용해 비교 후보를 줄입니다.
  - title: Entity Matching
    body: 규칙, 확률 또는 학습 모델로 동일성 후보를 판정합니다.
  - title: Validation
    body: 오매칭과 미매칭을 검증하고 애매한 사례는 사람이 승인합니다.
  - title: Canonical ID Mapping
    body: 대표 식별자와 원천 식별자를 연결하고 이력을 기록합니다.
  - title: Knowledge Graph 연계
    body: 공통 개체를 중심으로 구매·발주·판매 관계를 연결합니다.
    tone: green
```

검증된 정답 쌍으로 Precision(정밀도)과 Recall(재현율)을 평가합니다. 잘못된 병합의 영향이 큰 업무는 정밀도를 우선하고 미확정 후보를 별도로 관리합니다. 기존 MDM(Master Data Management, 기준정보 관리) 체계가 있다면 먼저 재사용 가능성을 확인합니다.

## 7. AI Ready Data에서의 위치

```kh-architecture
layers:
  - title: 업무별 Agent
    nodes:
      - { id: agent, title: 구매·발주·판매 분석 }
  - title: 지식 그래프
    tone: green
    nodes:
      - { id: kg, title: 공통 상품과 업무 관계 }
  - title: 의미 정의 및 개체 연결
    nodes:
      - { id: onto, title: Ontology, body: 개념과 관계 정의 }
      - { id: er, title: Entity Resolution, body: 동일 개체 식별 }
  - title: 데이터 기반
    nodes:
      - { id: catalog, title: Catalog · Metadata · Master Data }
  - title: 원천 시스템
    nodes:
      - { id: buy, title: 구매 }
      - { id: po, title: 발주 }
      - { id: shop, title: 쇼핑몰 }
flows:
  - { from: buy, to: catalog }
  - { from: po, to: catalog }
  - { from: shop, to: catalog }
  - { from: catalog, to: onto }
  - { from: catalog, to: er }
  - { from: onto, to: kg, label: 의미 정의 }
  - { from: er, to: kg, label: 개체 연결 }
  - { from: kg, to: agent, label: 지식 제공 }
```

위 그림은 논리적 역할을 설명하며 모든 데이터가 카탈로그에 적재된다는 뜻은 아닙니다.

## 8. 핵심 개념 비교

```kh-compare
items: [Ontology, Entity Resolution, Ontology Mapping, Knowledge Graph]
rows:
  - criterion: 핵심 질문
    values: [무엇을 의미하는가, 동일한 대상인가, 어떤 개념에 연결하는가, 실제 개체는 어떻게 연결되는가]
  - criterion: 예시
    values: [상품과 발주의 관계 정의, 서로 다른 상품 ID 연결, 상품 코드 컬럼을 상품 식별자로 매핑, 상품과 발주 및 판매 이력 연결]
```

## 9. 이해도 확인

```kh-quiz
questions:
  - question: 구매 상품 ID와 쇼핑몰 상품 ID가 동일 상품인지 판단하는 기술은?
    options: [Ontology Modeling, Entity Resolution, GraphRAG, SHACL]
    answer: 1
    explanation: 서로 다른 레코드가 동일한 개체를 나타내는지 판정합니다.
  - question: 보온병 상품군과 500ml 검정 옵션은 어떻게 처리해야 할까요?
    options: [무조건 통합, 이름이 비슷하면 통합, 별도 개체로 유지하고 관계 연결, 옵션 삭제]
    answer: 2
    explanation: 관리 단위가 다르므로 별도 개체로 유지합니다.
  - question: 검증된 고유 상품 식별자가 있다면 우선 적용할 방법은?
    options: [언어 모델 매칭, 규칙 기반 매칭, 벡터 검색, 무조건 수동 매칭]
    answer: 1
    explanation: 신뢰할 수 있는 식별자를 활용하면 비용과 설명 가능성 측면에서 유리합니다.
```

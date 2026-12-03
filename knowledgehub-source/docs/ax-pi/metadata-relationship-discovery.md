---
id: ax-pi.metadata-relationship-discovery
title: AI 기반 전사 데이터 관계 분석 및 온톨로지 구축 전략
category: ax-pi
tags: [AIReadyData, Metadata, SQL, 데이터레이크, 지식그래프, 온톨로지]
summary: 메타데이터와 실제 SQL 사용 이력을 분석해 대규모 데이터 관계 지도를 만들고 온톨로지 구축 범위를 선별하는 전략
updated: 2026-12-04
related: [ax-pi.ai-ready-data, ax-pi.ontology, ax-pi.knowledge-graph, ax-pi.entity-resolution, ax-pi.glossary]
aliases: [Metadata Knowledge Graph, SQL Parsing, Relationship Discovery, 테이블 관계 분석, Hybrid 전략]
order: 6
---

# AI 기반 전사 데이터 관계 분석 및 온톨로지 구축 전략

대규모 데이터레이크의 모든 테이블을 처음부터 업무 온톨로지로 변환하기보다는, 메타데이터와 실제 질의 사용 패턴을 분석해 데이터 관계 지도를 먼저 구축하는 전략입니다. AI(Artificial Intelligence, 인공지능)가 전체 분석을 보조하거나 도구를 실행하되, 구조적 사실의 추출과 검증은 결정적 도구와 규칙을 활용합니다.

> 이 문서는 학습용 참조 전략입니다. 테이블 수, SQL, 업무 사례, 점수와 초기 검증 범위는 모두 가상 예시 또는 제안이며 특정 조직의 실제 정보가 아닙니다.

## 1. 관계 발견에 사용할 데이터

```kh-cards
columns: 2
cards:
  - title: Metadata
    subtitle: 구조적 관계
    icon: database
    tone: blue
    body: 테이블명, 컬럼명, 데이터 타입, 기본키 및 외래키
  - title: Description
    subtitle: 의미적 관계
    icon: book
    tone: purple
    body: 테이블·컬럼 설명과 업무 용어
  - title: SQL Query History
    subtitle: 실제 활용 관계
    icon: code
    tone: green
    body: JOIN, WHERE, GROUP BY, 서브쿼리, 실행 및 사용 패턴
  - title: Data Profiling
    subtitle: 데이터 수준 검증
    icon: search
    tone: amber
    body: 고유값, 중복률, 결측률, 값의 포함 관계 및 카디널리티
  - title: Data Lineage
    subtitle: 생성 및 의존 관계
    icon: git-branch
    tone: neutral
    body: 원천 테이블과 변환 로직, 파생 테이블의 생성 경로
```

SQL(Structured Query Language)은 관계형 데이터의 조회 및 조작에 사용하는 언어입니다. 메타데이터는 데이터의 정의를 설명하고 SQL은 실제 활용 방식에 대한 증거를 제공합니다. 두 정보는 서로 보완합니다.

## 2. Metadata와 Description을 통한 관계 후보 발견

| 테이블 | 컬럼 | 설명 |
| --- | --- | --- |
| TB_001 | CUST_ID | 고객 식별번호 |
| TB_002 | CUSTOMER_NO | 주문 고객 번호 |
| TB_003 | ORD_ID | 주문 식별번호 |
| TB_004 | ORDER_NO | 배송 대상 주문 번호 |
| TB_005 | ITEM_CD | 상품 식별코드 |

```kh-graph
title: 설명 기반 관계 후보 (미검증)
groups:
  - { id: source, label: 원천 컬럼, tone: blue }
  - { id: concept, label: 의미 후보, tone: purple }
nodes:
  - { id: c1, label: TB_001.CUST_ID, group: source }
  - { id: c2, label: TB_002.CUSTOMER_NO, group: source }
  - { id: o1, label: TB_003.ORD_ID, group: source }
  - { id: o2, label: TB_004.ORDER_NO, group: source }
  - { id: cust, label: 고객 식별자, group: concept }
  - { id: order, label: 주문 식별자, group: concept }
edges:
  - { source: c1, target: cust, label: 의미 후보, dashed: true }
  - { source: c2, target: cust, label: 의미 후보, dashed: true }
  - { source: o1, target: order, label: 의미 후보, dashed: true }
  - { source: o2, target: order, label: 의미 후보, dashed: true }
```

| 분석 항목 | 가능성 (설명이 충분한 경우의 개념적 평가) |
| --- | --- |
| 업무 도메인 및 컬럼 의미 분류 | 비교적 높음 |
| 유사 테이블·공통 개념 후보 | 비교적 높음 |
| 조인 가능 컬럼 후보 | 가능 |
| 정확한 조인 조건 및 복합키 | 제한적 |
| 업무 판단 규칙 | 제한적 |
| 실제 카디널리티 및 참조 무결성 | 추가 검증 필요 |

동일한 컬럼명이라도 시스템별 식별자 범위, 행의 단위(Grain), 코드 체계가 다를 수 있습니다. 설명이 같다는 이유로 관계를 확정하지 않습니다.

## 3. 실제 SQL을 이용한 관계 추출

다음은 완료된 주문의 상품과 배송 정보를 조회하는 가상 SQL입니다. 예시에서는 주문당 상품 하나를 가정하며, 실제 쇼핑몰에서는 주문 항목 테이블을 별도로 사용하는 경우가 많습니다.

```sql
SELECT c.customer_name, p.product_name,
       o.order_date, d.delivery_status
FROM orders o
JOIN customers c ON o.customer_id = c.customer_id
JOIN products p ON o.product_id = p.product_id
LEFT JOIN deliveries d ON o.order_id = d.order_id
WHERE o.order_status = 'COMPLETED';
```

```kh-graph
title: SQL에 명시된 테이블 관계
nodes:
  - { id: o, label: orders, description: 완료 주문을 조회하는 중심 테이블 }
  - { id: c, label: customers }
  - { id: p, label: products }
  - { id: d, label: deliveries }
edges:
  - { source: o, target: c, label: INNER JOIN customer_id }
  - { source: o, target: p, label: INNER JOIN product_id }
  - { source: o, target: d, label: LEFT JOIN order_id }
```

파서로 조인 컬럼, 조인 종류, 필터, 집계, 별칭, 공통 테이블 표현식(CTE, Common Table Expression) 등을 추출합니다. LLM(Large Language Model, 대규모 언어 모델)은 추출 결과와 메타데이터를 결합해 업무 목적과 개념 관계의 후보를 제안합니다.

```kh-flow
title: 물리적 조인에서 업무 관계 후보로
direction: horizontal
steps:
  - title: SQL 조건 추출
    body: orders.customer_id = customers.customer_id
    tone: blue
  - title: 업무 의미 해석
    body: 고객과 고객이 생성한 주문의 관계 후보
    tone: purple
  - title: 온톨로지 관계 후보
    body: Customer placesOrder Order
    tone: green
```

실제 조인은 사용 증거이지 업무 의미의 확정이나 조인의 정당성을 보증하는 증거가 아닙니다. WHERE 필터도 특정 화면의 조회 조건일 수 있으므로 전사 공통 규칙으로 승격하기 전에 확인합니다. 동적 SQL, 뷰, 복합 조인, 시간 조건과 방언 차이도 고려합니다.

## 4. 대규모 테이블 분석의 확장성

가상의 데이터레이크에 10000개 테이블이 있다면 모든 테이블 쌍의 수는 N(N-1)/2 = 49995000개입니다. 각 테이블에서 유사 후보 20개만 선정하면 중복 제거 전 최대 200000개 후보가 됩니다.

```kh-chart
title: 가상 10000개 테이블의 비교 후보 수
unit: 개
items:
  - { label: 전수 쌍 비교, value: 49995000, tone: red }
  - { label: 상위 20개 후보 방식, value: 200000, tone: green }
```

이 비교는 계산량을 설명하기 위한 예시이지 관계 발견 정확도나 실제 비용의 측정값이 아닙니다. 후보 수를 제한하면 중요한 연결을 누락할 수 있으므로 SQL에서 관측된 조인, 명시된 키 관계, 계보 등은 임베딩 상위 후보와 별개로 포함합니다.

## 5. AI 자동 분석 파이프라인

메타데이터와 실제 SQL 이력을 병렬로 분석하고, 두 경로의 관계 후보를 합친 후 의미 해석과 검증을 진행합니다.

```kh-architecture
title: AI 기반 대규모 테이블 관계 분석 파이프라인
layers:
  - title: 원천 정보 수집
    tone: blue
    nodes:
      - { id: metadata, title: Metadata 수집, body: 테이블·컬럼·설명·키·계보 }
      - { id: sql, title: SQL 수집, body: 시스템 질의 및 실행 로그 }
  - title: 병렬 분석
    tone: blue
    nodes:
      - { id: embed, title: Embedding 및 유사 후보 검색, body: 업무 의미와 컬럼 유사도 }
      - { id: parse, title: SQL Parsing, body: 조인 조건·컬럼·필터·사용 패턴 추출 }
  - title: 관계 후보 통합
    nodes:
      - { id: candidate, title: Relationship Candidate Generation, body: 후보 합집합 및 중복 제거 }
  - title: 업무 의미 해석
    tone: purple
    nodes:
      - { id: semantic, title: LLM Semantic Analysis, body: 관계 유형·업무 의미·근거·불확실성 기록 }
  - title: 데이터 검증
    tone: amber
    nodes:
      - { id: validate, title: Data Profiling and Validation, body: 값 포함률·고유성·카디널리티·복합키 검증 }
  - title: 데이터 관계 지도
    tone: green
    nodes:
      - { id: graph, title: Metadata Knowledge Graph, body: 테이블·컬럼·쿼리·증거의 관계 저장 }
  - title: 도메인 탐색
    tone: blue
    nodes:
      - { id: cluster, title: Graph Clustering, body: 업무 그룹·공통 테이블·핵심 후보 발견 }
  - title: 온톨로지 설계
    tone: purple
    nodes:
      - { id: ontology, title: Ontology Generation, body: 공통 및 도메인 모델 초안 생성 }
  - title: 검토 및 승인
    tone: amber
    nodes:
      - { id: review, title: 현업 검증 및 승인, body: 업무 의미와 규칙 확정 및 수정 이력 관리 }
flows:
  - { from: metadata, to: embed }
  - { from: sql, to: parse }
  - { from: metadata, to: candidate, label: 명시된 키·계보 }
  - { from: embed, to: candidate, label: 의미 후보 }
  - { from: parse, to: candidate, label: 관측된 조인 }
  - { from: candidate, to: semantic }
  - { from: semantic, to: validate }
  - { from: validate, to: graph }
  - { from: graph, to: cluster }
  - { from: cluster, to: ontology }
  - { from: ontology, to: review }
```

AI는 분석 계획, 도구 호출, 결과 해석, 후보 생성 및 검토 대상 선별을 수행할 수 있습니다. SQL 파싱과 통계 계산은 재현 가능한 도구로 실행하고, LLM 결과에는 반드시 근거와 불확실성을 남깁니다. 검증 실패나 승인 보류는 이전 단계로 환류하며, 미검증 후보를 확정 관계와 분리합니다.

## 6. Metadata Knowledge Graph 구축

Metadata Knowledge Graph는 상품·고객 같은 실제 업무 개체가 아니라 테이블, 컬럼, 질의, 데이터 자산, 업무 용어 등의 메타데이터를 그래프로 연결한 모델입니다. 업무 개체를 담는 Business Knowledge Graph와 구별합니다.

```kh-graph
title: 가상 구매·발주·판매 도메인의 메타데이터 관계 지도
layout: force
height: 420
groups:
  - { id: buy, label: 구매, tone: blue }
  - { id: po, label: 발주, tone: purple }
  - { id: sale, label: 판매, tone: green }
  - { id: common, label: 공통 후보, tone: amber }
nodes:
  - { id: req, label: 구매 요청, group: buy }
  - { id: history, label: 구매 이력, group: buy }
  - { id: approval, label: 승인, group: buy }
  - { id: price, label: 단가, group: buy }
  - { id: po, label: 발주, group: po }
  - { id: delivery, label: 납품, group: po }
  - { id: contract, label: 계약, group: po }
  - { id: supplier, label: 업체, group: po }
  - { id: product, label: 상품 Master, group: common, description: 여러 도메인에서 참조하는 공통 개념 후보 }
  - { id: order, label: 주문, group: sale }
  - { id: payment, label: 결제, group: sale }
  - { id: shipping, label: 배송, group: sale }
  - { id: customer, label: 고객, group: sale }
edges:
  - { source: req, target: history, label: 조인 후보 }
  - { source: req, target: approval, label: 조인 후보 }
  - { source: history, target: price, label: 조인 후보 }
  - { source: po, target: delivery, label: 조인 후보 }
  - { source: po, target: contract, label: 조인 후보 }
  - { source: contract, target: supplier, label: 조인 후보 }
  - { source: history, target: product, label: 상품 ID }
  - { source: po, target: product, label: 상품 ID }
  - { source: order, target: product, label: 상품 ID }
  - { source: order, target: payment, label: 주문 ID }
  - { source: order, target: shipping, label: 주문 ID }
  - { source: order, target: customer, label: 고객 ID }
```

Graph Clustering 또는 Community Detection(커뮤니티 탐지)으로 연관성이 높은 데이터 자산을 묶고, 중심성과 사용 통계를 활용해 핵심 테이블, 공통 참조 후보, 유사·중복 후보 및 고립 자산을 탐색합니다. 업무 도메인과 그래프 군집이 반드시 일치하는 것은 아니며, 공통 코드나 로그 테이블의 높은 연결성도 업무 핵심 개념을 의미하지는 않습니다.

## 7. 관계 유형과 증거 관리

| 관계 유형 | 의미 | 근거 |
| --- | --- | --- |
| HAS_COLUMN | 테이블이 컬럼을 포함 | 메타데이터 |
| JOINS_WITH | SQL에 나타난 조인 | 쿼리 파싱 |
| REFERENCES | 다른 개체를 참조 | 외래키 또는 검증된 참조 |
| CO_USED_WITH | 동일 질의에서 함께 사용 | 질의 이력 |
| DERIVED_FROM | 다른 데이터에서 파생 | 데이터 계보 |
| SEMANTICALLY_SIMILAR | 업무 의미 유사 | 임베딩 및 LLM |
| BELONGS_TO_DOMAIN | 업무 영역 소속 | 분류 및 검토 |

관계별로 출처, 관측 시점, 조인 컬럼과 조건, 쿼리 패턴 수, 사용 기간, 검증 결과 및 승인 상태를 보관합니다. 원문 쿼리는 승인된 환경에서만 관리하고 민감한 값은 마스킹합니다. SQL에서 직접 관측된 관계와 의미적으로 추론된 관계는 구별합니다.

## 8. 신뢰도와 검증

```kh-chart
title: 관계 증거 가중치 예시 (실측값 아님)
unit: 점
max: 100
items:
  - { label: 컬럼명 유사성, value: 10, tone: blue }
  - { label: 설명 의미 일치, value: 20, tone: purple }
  - { label: 데이터 타입 일치, value: 10, tone: blue }
  - { label: SQL JOIN 관측, value: 30, tone: green }
  - { label: 값·카디널리티 검증, value: 30, tone: amber }
```

위 가중치를 단순 합산하면 마지막 항목이 미확인일 때 나머지 증거의 합은 70점입니다. 이는 학습용 우선순위 점수이지 실제 관계가 참일 확률이 아닙니다. 서로 연관된 증거의 중복 계산, 상충하는 증거 및 데이터 유형 차이를 고려하고 필수 제외 조건을 적용합니다.

조인 빈도만으로 신뢰도를 높이지 않습니다. 반복 실행 배치의 영향을 줄이기 위해 정규화된 쿼리 패턴, 독립적인 사용 시스템 수 및 관측 기간도 고려합니다. 데이터 검증은 키 고유성, 값 포함률, 결측률, 조인 전후 행 수 및 카디널리티, 시점 및 복합키를 확인합니다. 표본 검증에는 한계가 있으므로 고위험 관계는 별도 승인합니다.

## 9. 구현 기술 후보

| 작업 | 기술 후보 |
| --- | --- |
| 메타데이터 전처리 | Python, Pandas, Polars |
| SQL 구조 분석 | SQLGlot 등 방언 지원 파서 |
| 의미 유사도 분석 | Embedding Model |
| 유사 후보 검색 | pgvector, FAISS |
| 업무 의미 해석 | LLM |
| 관계 그래프 저장 | Neo4j 또는 기존 카탈로그 그래프 |
| 도메인 군집 탐색 | Leiden, Louvain |
| 데이터 검증 | SQL, Data Profiling |
| 온톨로지 초안 | LLM, RDFLib |

DataHub와 OpenMetadata 같은 카탈로그 도구의 질의 이력 및 계보 기능도 재사용 후보입니다. 구체적 기능과 지원 방언은 도입 버전에서 확인합니다. 기존 카탈로그의 관계 정보를 먼저 점검하며 별도 그래프 DB는 필요할 때 선택합니다. 민감한 데이터는 승인된 환경에서 최소 권한과 읽기 전용 접근을 적용하고, 로그의 민감한 리터럴 및 식별 정보를 보호합니다.

## 10. 전사 추진 로드맵

전사 관계 탐색은 Bottom-up(데이터 기반)으로 수행하되 업무 의미와 판단 규칙은 Top-down(목적 기반)으로 확정하는 Hybrid 전략을 제안합니다.

```kh-flow
title: 전사 AI Ready Data 추진 순서
direction: vertical
steps:
  - title: 전사 Metadata 분석
    body: 테이블·컬럼·설명·키를 수집하고 업무 의미를 분류합니다.
    output: 데이터 자산 목록 및 의미 분류 후보
    tone: blue
  - title: 실제 SQL 분석
    body: JOIN 조건과 사용 패턴, 업무 필터 및 계보를 추출합니다.
    output: 관측된 관계와 질의 패턴
    tone: blue
  - title: Metadata Knowledge Graph 구축
    body: 테이블과 컬럼 간 관계 및 근거를 연결하고 검증 상태를 관리합니다.
    output: 전사 데이터 관계 지도
    tone: green
  - title: 업무 도메인 및 핵심 테이블 발굴
    body: 그래프 군집과 사용 통계, AI 분석으로 공통 및 업무별 후보를 선정합니다.
    output: 도메인 지도와 구축 우선순위
    tone: green
  - title: Core Ontology 구축
    body: 공유할 상품·고객·조직 등의 개념과 식별 기준을 현업과 검증합니다.
    output: 재사용 가능한 공통 개념 모델
    tone: purple
  - title: Domain Ontology 구축
    body: 구매·발주·판매 업무의 개념·관계·판단 규칙을 대표 업무 질문으로 검증합니다.
    output: 업무별 온톨로지 및 데이터 매핑
    tone: purple
  - title: Agent 활용 및 검증
    body: 실제 업무 질문으로 답변과 조인 경로를 평가하고 모델을 지속 개선합니다.
    output: 업무 검증 결과 및 개선 백로그
    tone: amber
```

초기 PoC(Proof of Concept, 개념 검증)는 가상의 권장 범위로 사용 빈도가 높은 100~300개 테이블과 최근 1~3개월의 SQL 이력을 제안합니다. 실제 범위는 로그 보존 기간, 접근 권한, 도메인 대표성 및 비용에 따라 조정합니다. 사용 빈도가 낮지만 중요한 데이터도 일부 포함합니다.

평가 지표는 관계 후보 정밀도·재현율(검증된 정답 집합 기준), SQL 파싱 성공률, 도메인 분류 적합성, 조인으로 인한 행 중복 및 업무 질문 답변 정확도 등을 사용합니다. 온톨로지 구축과 관계 지도 갱신은 반복적으로 진행할 수 있으며, 모든 테이블 분석 완료가 Agent 개발의 필수 선행 조건은 아닙니다.

## 핵심 정리

**전사 데이터 관계 지도를 먼저 만들고, 그 지도를 근거로 온톨로지 구축 대상을 선별합니다.** 메타데이터 그래프는 업무 온톨로지와 별개로 테이블 탐색, Text-to-SQL의 조인 경로 후보, 데이터 검색 및 변경 영향도 분석에 재사용할 수 있습니다. 다만 업무 의미와 규칙을 확정하려면 사용 목적과 현업 검증이 필요합니다.

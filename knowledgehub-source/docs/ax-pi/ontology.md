---
id: ax-pi.ontology
title: Ontology와 Knowledge Graph의 차이
category: ax-pi
tags: [온톨로지, 지식그래프, 온라인쇼핑몰, 개념비교]
summary: 가상 쇼핑몰 주문·상품·배송·반품 예시로 개념 수준(Ontology)과 실제 데이터 수준(Knowledge Graph)을 비교
updated: 2026-12-03
order: 2
related: [ax-pi.glossary, ax-pi.knowledge-graph, ax-pi.rdf-rdfs-owl, ax-pi.ai-ready-data]
aliases: [온톨로지, 온톨로지와 지식그래프 차이]
---

# Ontology와 Knowledge Graph의 차이

## 한 줄 요약

- **Ontology(온톨로지)**: "주문에는 상품이 포함되고, 배송 건은 주문에 연결된다"처럼 **무엇이 존재하고 어떻게 관계 맺는지에 대한 규칙**(스키마)입니다.
- **Knowledge Graph(KG, 지식 그래프)**: "주문 ORD-1001에는 상품 SKU-101이 포함되고 배송 SHP-2001이 해당 주문에 연결된다"처럼 **규칙에 맞춰 실제 개체를 연결한 데이터**입니다.

비유하면 온톨로지는 설계도, 지식 그래프는 설계도에 따라 채워진 실제 건물입니다.

```kh-cards
columns: 2
cards:
  - title: Ontology
    subtitle: 개념 수준 · 스키마
    icon: layers
    tone: purple
    body: 분야의 개념(클래스)과 관계, 제약 규칙을 정의합니다. 데이터가 없어도 존재할 수 있습니다.
    points:
      - "예: 주문, 상품, 배송, 반품 클래스"
      - "예: 이 쇼핑몰 모델에서 배송 건은 반드시 하나의 주문에 연결된다"
      - 변경 빈도 낮음, 도메인 전문가 합의 필요
  - title: Knowledge Graph
    subtitle: 데이터 수준 · 인스턴스
    icon: network
    tone: blue
    body: 온톨로지의 개념에 속하는 실제 개체(인스턴스)와 관계를 연결한 그래프입니다.
    points:
      - "예: ORD-1001, SKU-101, SHP-2001"
      - "예: SHP-2001 → 대상 주문 → ORD-1001"
      - 운영 데이터에 따라 계속 늘어나고 변경됨
```

## 가상 온라인 쇼핑몰 예시로 비교

아래 그래프의 주문·상품·배송·반품은 모두 **가상 예시**입니다. 왼쪽 열은 온톨로지(개념), 오른쪽 열은 지식 그래프(실제 데이터)이며, 점선은 "이 개체가 어떤 개념의 인스턴스인지(instance of)"를 나타냅니다.

```kh-graph
title: 개념 수준(Ontology)과 실제 데이터 수준(KG) 비교
layout: columns
groups:
  - id: onto
    label: Ontology (개념·클래스)
    tone: purple
  - id: kg
    label: Knowledge Graph (실제 개체)
    tone: blue
nodes:
  - id: Order
    label: 주문(Order)
    group: onto
    description: 고객이 구매한 상품을 묶는 클래스. 하나 이상의 상품을 포함한다.
  - id: Shipment
    label: 배송(Shipment)
    group: onto
    description: 상품 발송 건을 나타내는 클래스. 이 예시에서 한 배송 건은 정확히 하나의 주문에 연결된다.
  - id: Product
    label: 상품(Product)
    group: onto
    description: 쇼핑몰에서 판매하는 상품을 나타내는 클래스.
  - id: ReturnRequest
    label: 반품(ReturnRequest)
    group: onto
    description: 주문에서 구매한 상품을 돌려보내는 반품 요청 클래스.
  - id: ord1001
    label: 주문 ORD-1001
    group: kg
    description: "가상 예시. 주문 클래스의 인스턴스."
  - id: shp2001
    label: 배송 SHP-2001
    group: kg
    description: "가상 예시. 주문 ORD-1001에 연결된 배송 건."
  - id: sku101
    label: 보온병 SKU-101
    group: kg
    description: "가상 예시. ORD-1001에서 구매한 보온병 상품의 인스턴스."
  - id: ret3001
    label: 반품 RET-3001
    group: kg
    description: "가상 예시. ORD-1001에서 구매한 SKU-101에 대한 반품 요청."
edges:
  - { source: Order, target: Product, label: 포함 상품 }
  - { source: Shipment, target: Order, label: 대상 주문 }
  - { source: ReturnRequest, target: Product, label: 대상 상품 }
  - { source: ReturnRequest, target: Order, label: 대상 주문 }
  - { source: ord1001, target: sku101, label: 포함 상품 }
  - { source: shp2001, target: ord1001, label: 대상 주문 }
  - { source: ret3001, target: sku101, label: 대상 상품 }
  - { source: ret3001, target: ord1001, label: 대상 주문 }
  - { source: ord1001, target: Order, label: instance of, dashed: true }
  - { source: sku101, target: Product, label: instance of, dashed: true }
  - { source: shp2001, target: Shipment, label: instance of, dashed: true }
  - { source: ret3001, target: ReturnRequest, label: instance of, dashed: true }
```

그래프 해석:

1. 온톨로지는 "주문–포함 상품–상품", "배송–대상 주문–주문" 같은 **관계의 종류**를 정의합니다.
2. 지식 그래프는 같은 관계 이름을 사용해 **ORD-1001, SKU-101, SHP-2001** 같은 실제 개체를 연결합니다.
3. 실제 개체는 instance of 관계로 자신이 속한 클래스를 가리키므로, "배송 건별 대상 주문" 같은 질문을 개념 단위로 던질 수 있습니다.

## 비교표

```kh-compare
items: [Ontology, Knowledge Graph]
rows:
  - criterion: 다루는 대상
    values: ["개념(클래스), 관계 유형, 규칙", "실제 개체(인스턴스)와 관계"]
  - criterion: 예시
    values: ["배송은 주문에 연결된다", "SHP-2001은 ORD-1001에 연결된다"]
  - criterion: 변경 빈도
    values: ["낮음 (도메인 합의 후 변경)", "높음 (운영 데이터 유입마다 증가)"]
  - criterion: 주요 작성자
    values: ["도메인 전문가 + 데이터 모델러", "데이터 파이프라인, 일부 자동 추출"]
  - criterion: 대표 표현 수단
    values: ["RDFS, OWL, 개념 모델 문서", "RDF 트리플 저장소, 속성 그래프 DB(예: Neo4j)"]
  - criterion: 검증 관점
    values: ["개념 정의가 명확하고 모순이 없는가", "데이터가 규칙을 지키고 최신·정확한가"]
```

## 자주 하는 오해

- **"지식 그래프를 만들면 온톨로지는 필요 없다"**: 온톨로지 없이도 그래프는 만들 수 있지만, 관계 이름과 의미가 제각각이 되어 질의와 추론, 데이터 통합이 어려워집니다.
- **"온톨로지는 거대하고 완벽해야 한다"**: 실무에서는 Agent가 답해야 할 질문에 필요한 개념부터 작게 정의하고 점진적으로 확장하는 방식이 일반적으로 권장됩니다.
- **"그래프 DB를 쓰면 지식 그래프다"**: 저장 기술보다 **공유된 의미(온톨로지)에 맞춰 연결되어 있는지**가 핵심입니다.

```kh-quiz
questions:
  - question: "다음 중 온톨로지(개념 수준)에 해당하는 진술은?"
    options:
      - 배송 SHP-2001은 주문 ORD-1001에 연결된다
      - 이 쇼핑몰 모델에서 배송 건은 반드시 하나의 주문에 연결된다
      - 반품 RET-3001은 상품 SKU-101을 대상으로 한다
    answer: 1
    explanation: 특정 개체가 아니라 '배송'이라는 개념 전체에 적용되는 규칙이므로 온톨로지에 해당합니다.
  - question: "ORD-1001 —instance of→ 주문(Order) 관계가 의미하는 것은?"
    options:
      - ORD-1001이 주문 클래스의 하위 클래스다
      - ORD-1001이 주문 클래스에 속하는 실제 개체다
      - ORD-1001이 주문 클래스를 정의한다
    answer: 1
    explanation: instance of(RDF의 rdf:type)는 개체가 어떤 클래스의 인스턴스인지를 나타냅니다. 하위 클래스 관계(rdfs:subClassOf)와 구분합니다.
```


## 테이블 구조와 업무 개념의 차이

온톨로지는 테이블·컬럼 관계의 정의에 한정되지 않습니다. 서로 다른 시스템에서 주문을 가리키는 컬럼명이 달라도 업무적으로 동일한 개념이라면 공통 개념에 매핑할 수 있습니다. 반대로 같은 이름의 컬럼이라도 의미가 다르면 구분해야 합니다.

```kh-graph
title: 원천 데이터와 공통 개념 매핑 (가상 예시)
layout: columns
groups:
  - { id: source, label: 원천 컬럼, tone: neutral }
  - { id: concept, label: 업무 개념, tone: purple }
nodes:
  - { id: orderId, label: ORDER_ID, group: source, description: 가상 주문 시스템의 주문 식별자 }
  - { id: purchaseNo, label: PURCHASE_NO, group: source, description: 가상 결제 시스템이 보관한 원주문 번호 }
  - { id: sourceOrderRef, label: SOURCE_ORDER_REF, group: source, description: 가상 물류 시스템이 보관한 원주문 참조값 }
  - { id: orderKey, label: 주문 식별자, group: concept, description: 업무적으로 동일한 개념인지 확인 후 매핑 }
edges:
  - { source: orderId, target: orderKey, label: 의미 매핑 }
  - { source: purchaseNo, target: orderKey, label: 의미 매핑 }
  - { source: sourceOrderRef, target: orderKey, label: 의미 매핑 }
```

이 예시는 세 식별자가 동일한 단위의 주문를 가리킨다고 가정한 것입니다. 실제 매핑에는 값의 유일성, 식별 범위, 주문 번호와 배송 번호의 구분 등을 확인해야 합니다.

```kh-compare
items: [관계형 DB, 객체지향 프로그래밍, 지식 모델]
rows:
  - criterion: 구조 정의
    values: [Schema, Class, Ontology]
  - criterion: 실제 데이터
    values: [Record, Instance, KG의 개체]
  - criterion: 연결 방식
    values: [Foreign Key, 객체 참조, 의미가 정의된 관계]
```

위 비교는 이해를 위한 비유이며 세 기술이 정확히 일대일로 대응하지는 않습니다.

## 온톨로지는 AI에 학습시키는 것인가?

일반적인 Agent 시스템에서는 온톨로지를 외부 지식으로 관리하고 실행 시 필요한 부분을 조회합니다. LLM(Large Language Model)의 모델 가중치를 변경하는 학습 과정이 반드시 필요한 것은 아닙니다.

```kh-compare
items: [실행 시 지식 활용, 모델 추가 학습]
rows:
  - criterion: 지식 위치
    values: [외부 지식 저장소 및 도구, 모델 가중치]
  - criterion: 갱신
    values: [정의나 데이터 수정 후 재조회, 추가 학습 및 평가 필요]
  - criterion: 적용
    values: [최신 업무 지식과 근거 조회, 응답 행동·특정 작업 능력 개선]
  - criterion: 한계
    values: [검색·도구 선택과 권한 관리 필요, 사실 갱신·근거 추적이 어려울 수 있음]
```

```kh-flow
steps:
  - title: 사용자 질문
    body: 주문 ORD-1001의 배송·반품 상태를 확인해 달라는 요청
  - title: 관련 업무 의미 확인
    body: 주문·상품·배송·반품의 정의와 관계를 조회
    tone: purple
  - title: 데이터 조회
    body: 그래프 질의 또는 SQL로 필요한 실제 이력 조회
  - title: 결과 종합
    body: 조회한 근거를 문맥에 넣고 답변 생성
    tone: green
```

위 흐름은 가상 예시입니다. 온톨로지는 질의 생성과 검색 범위 선택에 사용하거나 사전에 추론·매핑에 활용할 수도 있습니다. 모든 요청에서 온톨로지 전체를 LLM에 넣을 필요는 없습니다. 학습과 외부 지식 활용을 결합하는 것도 가능합니다.

## 온톨로지 설계 도구와 표현 언어

```kh-cards
columns: 2
cards:
  - title: Protégé
    subtitle: 온톨로지 편집
    icon: layers
    tone: purple
    body: 클래스·속성·논리 규칙을 설계하고 추론기로 검토하는 도구
  - title: WebProtégé
    subtitle: 협업 편집
    icon: users
    body: 브라우저에서 여러 사람이 온톨로지를 편집하고 논의하는 도구
  - title: Owlready2 · RDFLib
    subtitle: Python 라이브러리
    icon: code
    body: 프로그램으로 OWL 온톨로지나 RDF 그래프를 다루는 라이브러리
  - title: OWL · RDF
    subtitle: 표현 표준
    icon: file
    tone: green
    body: 온톨로지와 지식을 표현하는 언어 및 데이터 모델로 편집 도구 자체와 구분
```

Neo4j와 같은 그래프 데이터베이스는 저장 및 조회를 담당합니다. OWL 기반 모델을 속성 그래프에 적용하려면 별도의 매핑과 추론 전략이 필요할 수 있습니다. 지식그래프에 개념 정의를 함께 포함하는 구현도 가능하며, 명시적인 OWL 온톨로지가 모든 지식그래프의 필수 조건은 아닙니다.

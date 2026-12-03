---
id: ax-pi.rdf-rdfs-owl
title: RDF, RDFS, OWL
category: ax-pi
tags: [RDF, RDFS, OWL, 시맨틱웹, 추론]
summary: 트리플(RDF), 클래스 계층(RDFS), 논리적 추론(OWL)을 단계별로 설명
updated: 2026-12-03
order: 4
related: [ax-pi.glossary, ax-pi.ontology, ax-pi.knowledge-graph]
aliases: [시맨틱 웹 표준, semantic web]
sources:
  - title: W3C RDF 1.1 Concepts and Abstract Syntax
    url: https://www.w3.org/TR/rdf11-concepts/
    checked: 2026-12-01
  - title: W3C RDF Schema 1.1
    url: https://www.w3.org/TR/rdf11-schema/
    checked: 2026-12-01
  - title: W3C OWL 2 Web Ontology Language Primer
    url: https://www.w3.org/TR/owl2-primer/
    checked: 2026-12-01
---

# RDF, RDFS, OWL

세 표준은 서로 경쟁하는 관계가 아니라 **아래층 위에 표현력을 하나씩 더 쌓는 관계**입니다.

```kh-tree
title: 시맨틱 웹 표준의 층
open: 3
nodes:
  - label: OWL
    description: 논리 제약과 추론 (동치, 배제, 역관계, 카디널리티 등)
    children:
      - label: RDFS
        description: 클래스·속성 어휘 (subClassOf, domain, range)
        children:
          - label: RDF
            description: 데이터 모델 (주어–술어–목적어 트리플)
```

## 1. RDF — 트리플로 사실 표현

RDF(Resource Description Framework)는 모든 사실을 **트리플(Triple)** 하나로 표현합니다. 트리플은 주어(Subject), 술어(Predicate), 목적어(Object)로 구성되고, 자원은 IRI(Internationalized Resource Identifier)로 식별합니다.

아래는 배송 건과 상품이 하나의 주문에 연결된 가상 쇼핑몰 예시입니다. 아래 코드에서 `ex:`는 `https://example.org/shop#`를 뜻합니다.

| 주어 | 술어 | 목적어 |
| --- | --- | --- |
| ex:SHP-2001 | ex:forOrder | ex:ORD-1001 |
| ex:ORD-1001 | ex:includesProduct | ex:SKU-101 |
| ex:SKU-101 | ex:sku | "SKU-101" (리터럴) |

트리플이 모이면 주어와 목적어가 노드, 술어가 엣지인 그래프가 됩니다. (가상 예시)

```kh-graph
title: RDF 트리플을 그래프로 본 모습
nodes:
  - { id: shipment, label: "ex:SHP-2001" }
  - { id: order, label: "ex:ORD-1001" }
  - { id: product, label: "ex:SKU-101" }
  - { id: sku, label: "\"SKU-101\"", description: 리터럴(문자열 값). 리터럴은 트리플의 주어가 될 수 없습니다. }
edges:
  - { source: shipment, target: order, label: "ex:forOrder" }
  - { source: order, target: product, label: "ex:includesProduct" }
  - { source: product, target: sku, label: "ex:sku" }
```

## 2. RDFS — 클래스 계층과 속성 정의

RDFS(RDF Schema)는 RDF로 **스키마를 표현하는 어휘**를 제공합니다.

- `rdfs:Class`, `rdf:type`: 클래스 선언과 인스턴스 소속
- `rdfs:subClassOf`: 클래스 계층 (예: 온라인 주문 ⊂ 주문)
- `rdfs:domain`, `rdfs:range`: 속성의 주어·목적어가 속하는 클래스

```turtle
@prefix ex: <https://example.org/shop#> .
@prefix rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#> .
@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .

ex:OnlineOrder rdfs:subClassOf ex:Order .
ex:forOrder rdfs:domain ex:Shipment ;
              rdfs:range  ex:Order .
ex:ORD-1001 rdf:type ex:OnlineOrder .
ex:SHP-2001 ex:forOrder ex:ORD-1001 .
```

이 정의만으로도 간단한 추론이 가능합니다. `ex:ORD-1001`은 온라인 주문이고 온라인 주문은 주문의 하위 클래스이므로, "**ORD-1001은 주문이다**"가 도출됩니다. 또한 `ex:SHP-2001 ex:forOrder ex:ORD-1001`이 있으면 domain 정의에 따라 "**SHP-2001은 배송 건이다**"도 도출됩니다.

## 3. OWL — 논리 제약과 추론

OWL(Web Ontology Language)은 RDFS보다 풍부한 논리 표현을 제공합니다. 현재 W3C 권고안은 OWL 2입니다.

```kh-cards
columns: 2
cards:
  - title: 동치·배제
    subtitle: equivalentClass / disjointWith
    body: "이 모델에서는 어떤 개체도 '주문'과 '상품' 클래스에 동시에 속할 수 없다고 선언할 수 있습니다."
  - title: 역관계
    subtitle: inverseOf
    body: "'배송의 대상 주문(forOrder)'의 역관계를 '주문에 연결된 배송(hasShipment)'으로 선언하면 한쪽만 적어도 반대 방향이 추론됩니다."
  - title: 속성 특성
    subtitle: Transitive / Functional
    body: 이행 속성은 A→B, B→C 에서 A→C를 도출합니다. 함수 속성은 값이 하나뿐임을 뜻합니다.
  - title: 카디널리티 제약
    subtitle: Cardinality restriction
    body: "'이 모델에서 배송 건은 정확히 하나의 대상 주문을 가진다' 같은 개수 조건을 표현합니다."
```

OWL 추론기(Reasoner)는 이런 규칙을 바탕으로 숨은 사실을 도출하거나 **모순을 찾아냅니다.** 예를 들어 어떤 개체가 서로 배제(disjoint)인 주문과 상품 클래스에 동시에 속하도록 입력되면, 추론기는 이를 불일치로 보고합니다. Protégé 같은 도구에서 추론기를 실행해 확인할 수 있습니다.

## 단계별 비교

```kh-compare
items: [RDF, RDFS, OWL]
highlight: 2
rows:
  - criterion: 역할
    values: ["데이터 모델", "기본 스키마 어휘", "온톨로지 언어"]
  - criterion: 표현 예
    values: ["SHP-2001 forOrder ORD-1001", "온라인 주문 subClassOf 주문", "주문과 상품은 서로 배제"]
  - criterion: 추론 수준
    values: ["없음 (사실 나열)", "클래스·속성 계층, domain/range 기반", "동치·배제·역관계·제약 기반 논리 추론, 모순 탐지"]
  - criterion: 주의점
    values: ["의미 규칙이 없어 해석이 제각각일 수 있음", "제약(금지 조건) 표현이 약함", "표현력이 높을수록 추론 계산 비용 증가"]
```

> 참고: RDFS·OWL의 추론은 기본적으로 **열린 세계 가정**(Open World Assumption)을 따릅니다. 데이터에 없다고 해서 거짓으로 보지 않으므로, "필수 값 누락" 같은 데이터 검증에는 SHACL(Shapes Constraint Language) 같은 별도 도구를 함께 쓰는 경우가 많습니다.

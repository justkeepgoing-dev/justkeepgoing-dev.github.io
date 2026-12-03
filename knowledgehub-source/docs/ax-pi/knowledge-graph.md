---
id: ax-pi.knowledge-graph
title: 지식 그래프(Knowledge Graph)
category: ax-pi
tags: [지식그래프, 그래프DB, SPARQL, Neo4j]
summary: 지식 그래프의 구성 요소, RDF 방식과 속성 그래프 방식의 차이, 질의 언어 비교
updated: 2026-12-03
order: 3
related: [ax-pi.ontology, ax-pi.rdf-rdfs-owl, ax-pi.glossary]
aliases: [KG, 지식그래프]
sources:
  - title: W3C SPARQL 1.1 Query Language
    url: https://www.w3.org/TR/sparql11-query/
    checked: 2026-12-01
  - title: Neo4j — What is a graph database
    url: https://neo4j.com/docs/getting-started/graph-database/
    checked: 2026-12-01
---

# 지식 그래프(Knowledge Graph)

Knowledge Graph(KG, 지식 그래프)는 실제 개체(노드)와 개체 사이의 관계(엣지)를 그래프로 연결한 데이터입니다. 관계 자체가 데이터로 저장되므로 "이 주문에 포함된 상품 중 반품 요청이 접수된 상품"처럼 여러 단계를 건너는 질문에 강합니다.

## 구성 요소

```kh-cards
cards:
  - title: 노드
    subtitle: Node · Entity
    icon: boxes
    body: 주문, 상품, 배송, 반품 요청처럼 식별 가능한 개체입니다.
  - title: 엣지
    subtitle: Edge · Relation
    icon: share
    body: "개체 간 관계입니다. 방향과 이름(예: 대상 주문)을 가집니다."
  - title: 속성
    subtitle: Property · Literal
    icon: tag
    body: 이름, 날짜, 수치처럼 개체나 관계에 붙는 값입니다.
  - title: 스키마
    subtitle: Ontology
    icon: layers
    body: 어떤 노드·관계가 허용되는지 정의한 규칙입니다. 카드를 누르면 비교 문서로 이동합니다.
    link: ./ontology.md
```

## 두 가지 구현 방식

지식 그래프는 크게 **RDF 기반**과 **속성 그래프(Property Graph) 기반**으로 구현합니다.

```kh-compare
items: ["RDF 트리플 저장소", "속성 그래프 DB"]
rows:
  - criterion: 데이터 모델
    values: ["모든 것을 주어–술어–목적어 트리플로 표현", "노드와 관계에 키–값 속성을 직접 부착"]
  - criterion: 표준
    values: ["W3C 표준 (RDF, RDFS, OWL, SPARQL)", "제품별 모델 (예: Neo4j). 질의 언어 GQL은 ISO 표준"]
  - criterion: 질의 언어
    values: ["SPARQL", "Cypher(Neo4j), GQL 등"]
  - criterion: 강점
    values: ["전역 식별자(IRI)로 데이터 통합, 표준 기반 추론", "직관적인 모델링, 경로 탐색 질의와 개발 편의성"]
  - criterion: 고려 사항
    values: ["모델링·도구 학습 부담", "OWL 수준의 표준 추론은 기본 제공되지 않음"]
```

> GQL(Graph Query Language)의 ISO 표준화(ISO/IEC 39075, 2024)는 일반적으로 알려진 내용이며, 이 문서에서는 별도 출처로 재확인하지 않았습니다.

## 질의 예시

같은 질문 — "ORD-1001에 포함된 상품 중 반품 요청이 접수된 상품과 반품 요청 번호는?" — 을 두 방식으로 표현하면 다음과 같습니다. (가상 데이터, 이해를 위한 예시)

```sparql
PREFIX ex: <https://example.org/shop#>
SELECT ?returnId ?sku WHERE {
  ex:ORD-1001 ex:includesProduct ?product .
  ?request a ex:ReturnRequest ;
          ex:returnForOrder ex:ORD-1001 ;
          ex:forProduct ?product ;
          ex:returnId ?returnId .
  ?product ex:sku ?sku .
}
```

```cypher
MATCH (o:Order {id: 'ORD-1001'})-[:INCLUDES_PRODUCT]->(p:Product),
      (r:ReturnRequest)-[:RETURN_FOR_ORDER]->(o),
      (r)-[:FOR_PRODUCT]->(p)
RETURN r.id AS returnId, p.sku AS sku
```

가상 예시의 결과는 반품 요청 `RET-3001`과 상품 `SKU-101`입니다. 반품이 해당 주문과 상품 모두에 연결돼 있으므로, 다른 주문에서 같은 상품을 반품한 사례는 결과에 섞이지 않습니다.

## 구축 흐름

```mermaid
flowchart LR
  A[업무 질문 정의] --> B[온톨로지 설계]
  B --> C[원천 데이터 매핑]
  C --> D[그래프 적재]
  D --> E[질의·검증]
  E -->|개념 누락 발견| B
```

텍스트 설명: 업무 질문을 먼저 정하고, 필요한 개념만 온톨로지로 설계한 뒤 원천 데이터를 매핑해 적재합니다. 질의 검증에서 개념 누락이 발견되면 온톨로지 설계로 돌아가 보완합니다.

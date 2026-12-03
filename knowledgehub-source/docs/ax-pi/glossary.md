---
id: ax-pi.glossary
title: AX 용어 사전
category: ax-pi
tags: [용어사전, 온톨로지, 지식그래프, 시맨틱웹]
summary: Ontology, KG, RDF, RDFS, OWL, SPARQL, Protégé, Neo4j 등 핵심 용어의 한 줄 정의
updated: 2026-12-04
order: 0
related: [ax-pi.ontology, ax-pi.knowledge-graph, ax-pi.rdf-rdfs-owl, ax-pi.ai-ready-data]
aliases: [용어집, glossary]
pageClass: kh-glossary-page
sources:
  - title: W3C RDF 1.1 Concepts and Abstract Syntax
    url: https://www.w3.org/TR/rdf11-concepts/
    checked: 2026-12-01
  - title: W3C RDF Schema 1.1
    url: https://www.w3.org/TR/rdf11-schema/
    checked: 2026-12-01
  - title: W3C OWL 2 Web Ontology Language Document Overview
    url: https://www.w3.org/TR/owl2-overview/
    checked: 2026-12-01
  - title: W3C SPARQL 1.1 Query Language
    url: https://www.w3.org/TR/sparql11-query/
    checked: 2026-12-01
  - title: Protégé (Stanford University)
    url: https://protege.stanford.edu/
    checked: 2026-12-01
  - title: Neo4j — What is a graph database
    url: https://neo4j.com/docs/getting-started/graph-database/
    checked: 2026-12-01
---

# AX 용어 사전

용어마다 **한 줄 정의**만 둡니다. 자세한 설명은 오른쪽 열의 상세 문서에서 확인하세요.

| 용어 | 약어 | 영문 풀네임 | 한 줄 정의 | 상세 |
| --- | --- | --- | --- | --- |
| 온톨로지 | — | Ontology | 특정 분야의 개념(클래스), 속성, 관계와 규칙을 명시적으로 정의한 공유 개념 모델 | [Ontology vs KG](./ontology.md) |
| 지식 그래프 | KG | Knowledge Graph | 실제 개체(인스턴스)와 그 관계를 노드와 엣지로 연결해 저장한 데이터 | [지식 그래프](./knowledge-graph.md) |
| RDF | RDF | Resource Description Framework | 모든 정보를 주어–술어–목적어 트리플로 표현하는 W3C 데이터 모델 | [RDF/RDFS/OWL](./rdf-rdfs-owl.md) |
| RDFS | RDFS | RDF Schema | RDF 위에 클래스, 하위 클래스, 속성의 정의역·치역 같은 기본 어휘를 더한 W3C 스키마 언어 | [RDF/RDFS/OWL](./rdf-rdfs-owl.md) |
| OWL | OWL | Web Ontology Language | 클래스 간 동치·배제, 속성 제약 등 풍부한 논리 표현과 추론을 지원하는 W3C 온톨로지 언어 | [RDF/RDFS/OWL](./rdf-rdfs-owl.md) |
| SPARQL | SPARQL | SPARQL Protocol and RDF Query Language | RDF 그래프를 트리플 패턴으로 조회·갱신하는 W3C 표준 질의 언어 | [지식 그래프](./knowledge-graph.md) |
| 프로테제 | — | Protégé | Stanford 대학이 개발한 오픈소스 온톨로지 편집 도구로 OWL 온톨로지 작성과 추론기 실행을 지원 | [RDF/RDFS/OWL](./rdf-rdfs-owl.md) |
| Neo4j | — | Neo4j | 노드·관계에 속성을 붙이는 속성 그래프(Property Graph) 모델의 그래프 데이터베이스로 Cypher 질의 언어를 사용 | [지식 그래프](./knowledge-graph.md) |
| 트리플 | — | Triple | 주어(Subject)–술어(Predicate)–목적어(Object) 세 요소로 이루어진 RDF의 최소 진술 단위 | [RDF/RDFS/OWL](./rdf-rdfs-owl.md) |
| 추론 | — | Reasoning / Inference | 명시된 사실과 온톨로지 규칙으로부터 명시되지 않은 사실을 논리적으로 도출하는 과정 | [RDF/RDFS/OWL](./rdf-rdfs-owl.md) |
| AI Ready Data | — | AI Ready Data | AI Agent가 업무 맥락 안에서 정확히 찾고 해석하고 활용할 수 있도록 의미·품질·연결이 정리된 데이터 | [AI Ready Data 구축](./ai-ready-data.md) |
| AX | AX | AI Transformation | AI를 업무와 조직 운영 전반에 적용해 일하는 방식을 전환하는 활동 | [AX 개요](./index.md) |
| PI | PI | Process Innovation | 업무 프로세스를 근본적으로 재설계해 성과를 개선하는 활동 | — |
| LLM | LLM | Large Language Model | 대규모 텍스트로 학습해 자연어를 이해·생성하는 대형 언어 모델 | [AI Ready Data 구축](./ai-ready-data.md) |
| 시맨틱 | — | Semantics | 데이터와 개념이 업무 맥락에서 무엇을 뜻하는지 나타내는 의미 | [상세](./ontology.md) |
| 시맨틱 레이어 | — | Semantic Layer | 원천 데이터 구조를 업무 용어·지표·관계로 추상화하여 일관되게 활용하게 하는 계층 | [상세](./ai-ready-data.md) |
| 데이터 카탈로그 | — | Data Catalog | 데이터 자산의 위치·설명·소유자 등의 메타데이터를 검색하고 관리하는 체계 | [상세](./ai-ready-data.md) |
| 메타데이터 | — | Metadata | 데이터의 구조·의미·출처·형식 등을 설명하는 데이터 | [상세](./ai-ready-data.md) |
| 업무 검증 질문 | CQ | Competency Question | 온톨로지가 답할 수 있어야 하는 질문으로 설계 범위와 검증 기준을 정하는 수단 | [상세](./ai-ready-data.md) |
| 데이터 계보 | — | Data Lineage | 데이터가 어디에서 생성되어 어떤 변환을 거쳐 어디에 사용되는지 나타내는 이력 | [상세](./ai-ready-data.md) |
| RAG | RAG | Retrieval-Augmented Generation | 외부 지식을 검색하여 언어 모델의 답변 생성 문맥으로 제공하는 방식 | [상세](./ai-ready-data.md) |
| GraphRAG | — | Graph-based Retrieval-Augmented Generation | 그래프 구조와 관계를 활용하여 검색 증강 생성의 근거를 확보하는 방식 | [상세](./ai-ready-data.md) |
| MCP | MCP | Model Context Protocol | AI 애플리케이션이 외부 도구 및 데이터 자원과 연결되도록 하는 프로토콜 | [상세](./ai-ready-data.md) |
| 사람 참여 검증 | HITL | Human-in-the-loop | 자동화 과정에 사람의 검토·판단·승인을 포함하는 방식 | [상세](./ai-ready-data.md) |
| 지식 엔지니어 | — | Knowledge Engineer | 업무 지식을 구조화하고 의미 모델과 온톨로지를 설계하는 역할 | [상세](./ai-ready-data.md) |
| SHACL | SHACL | Shapes Constraint Language | RDF 그래프가 지정된 형태와 데이터 제약조건을 만족하는지 검증하는 표준 | [상세](./rdf-rdfs-owl.md) |
| 속성 그래프 | — | Property Graph | 노드와 관계에 키와 값 형태의 속성을 부여하는 그래프 데이터 모델 | [상세](./knowledge-graph.md) |
| Cypher | — | Cypher | 그래프 패턴을 표현하여 속성 그래프를 조회하고 갱신하는 질의 언어 | [상세](./knowledge-graph.md) |
| IRI | IRI | Internationalized Resource Identifier | 국제화된 문자열을 사용하여 자원 등을 식별하는 식별자 | [상세](./rdf-rdfs-owl.md) |
| 열린 세계 가정 | OWA | Open World Assumption | 명시되지 않은 사실을 곧바로 거짓으로 간주하지 않는 지식 표현의 가정 | [상세](./rdf-rdfs-owl.md) |
| 임베딩 | — | Embedding | 텍스트나 개체 등을 수치 벡터로 표현하여 유사도 계산 등에 활용하는 방식 | [상세](./ai-ready-data.md) |
| 벡터 검색 | — | Vector Search | 벡터 표현 사이의 거리 또는 유사도를 이용해 관련 데이터를 찾는 방식 | [상세](./ai-ready-data.md) |
| 도구 호출 | — | Tool Calling | 모델이 정의된 외부 함수 또는 도구의 실행을 요청하는 방식 | [상세](./ai-ready-data.md) |
| Text-to-SQL | — | Text-to-SQL | 자연어 질문을 SQL 질의로 변환하는 기술 | [상세](./ai-ready-data.md) |
| 공통 온톨로지 | — | Core Ontology | 여러 업무에서 공유하는 핵심 개념과 관계의 모델 | [상세](./ai-ready-data.md) |
| 도메인 온톨로지 | — | Domain Ontology | 특정 업무 영역의 개념과 관계를 정의하는 온톨로지 | [상세](./ai-ready-data.md) |
| 모듈형 온톨로지 | — | Modular Ontology | 온톨로지를 재사용 가능한 모듈로 분리하는 설계 방식 | [상세](./ai-ready-data.md) |
| 지식 접근 계층 | — | Knowledge Access Layer | 업무 목적과 권한에 맞춰 지식 검색 및 질의를 제공하는 논리적 계층 | [상세](./ai-ready-data.md) |
| 부분 그래프 | — | Subgraph | 전체 그래프의 일부 노드와 관계로 구성된 그래프 | [상세](./ai-ready-data.md) |
| 개체 식별 및 통합 | ER | Entity Resolution | 서로 다른 레코드가 동일한 현실 개체를 나타내는지 판단하고 연결하는 기술 | [상세](./entity-resolution.md) |
| 규칙 기반 매칭 | — | Deterministic Matching | 명시적인 식별자와 규칙을 이용한 개체 매칭 | [상세](./entity-resolution.md) |
| 확률 기반 매칭 | — | Probabilistic Matching | 속성별 일치 증거와 식별력을 종합하는 개체 매칭 | [상세](./entity-resolution.md) |
| 대표 식별자 | — | Canonical ID | 동일 개체를 일관되게 참조하기 위한 대표 식별자 | [상세](./entity-resolution.md) |
| 후보 생성 | — | Candidate Generation | 전체 비교 대신 매칭 가능성이 있는 후보를 선별하는 단계 | [상세](./entity-resolution.md) |
| 데이터 정규화 | — | Data Normalization | 비교를 위해 데이터 표현 형식과 단위를 일관되게 변환하는 과정 | [상세](./entity-resolution.md) |
| 기준정보 관리 | MDM | Master Data Management | 핵심 업무 개체의 기준정보를 일관되게 관리하는 체계 | [상세](./entity-resolution.md) |
| 온톨로지 매핑 | — | Ontology Mapping | 원천 데이터와 온톨로지 개념 및 속성의 대응 관계를 정의하는 작업 | [상세](./entity-resolution.md) |
| 메타데이터 지식 그래프 | — | Metadata Knowledge Graph | 테이블·컬럼·쿼리 등 데이터 자산과 관계 및 근거를 그래프로 표현한 모델 | [상세](./metadata-relationship-discovery.md) |
| 관계 발견 | — | Relationship Discovery | 데이터 자산 간 구조·사용·의미 관계의 후보를 탐색하는 작업 | [상세](./metadata-relationship-discovery.md) |
| SQL 파싱 | — | SQL Parsing | SQL 구문을 구조화해 테이블·컬럼·조인 조건 등을 추출하는 과정 | [상세](./metadata-relationship-discovery.md) |
| 질의 이력 | — | Query History | 실행된 질의와 관련 사용 정보를 기록한 이력 | [상세](./metadata-relationship-discovery.md) |
| 데이터 프로파일링 | — | Data Profiling | 데이터의 고유성·결측률·분포·값 포함 관계 등을 조사하는 작업 | [상세](./metadata-relationship-discovery.md) |
| 카디널리티 | — | Cardinality | 관계에서 한 개체가 연결되는 상대 개체 수의 특성 | [상세](./metadata-relationship-discovery.md) |
| 커뮤니티 탐지 | — | Community Detection | 그래프에서 연결 패턴을 기반으로 연관성이 높은 노드 집단을 찾는 기법 | [상세](./metadata-relationship-discovery.md) |
| 그래프 군집화 | — | Graph Clustering | 그래프의 구조나 속성에 따라 노드를 그룹화하는 방법 | [상세](./metadata-relationship-discovery.md) |
| 행의 단위 | — | Grain | 테이블의 한 행이 나타내는 업무 개체 또는 사건의 수준 | [상세](./metadata-relationship-discovery.md) |
| 혼합 구축 전략 | — | Hybrid Strategy | 데이터 기반 탐색과 업무 목적 기반 설계를 결합하는 접근 방식 | [상세](./metadata-relationship-discovery.md) |
| 개념 검증 | PoC | Proof of Concept | 제한된 범위에서 기술 및 업무 적용 가능성을 검증하는 활동 | [상세](./relationship-discovery-poc.md) |
| 테이블 목록 | — | Table Inventory | 분석 범위에 포함되는 테이블과 뷰 등 데이터 자산의 목록 | [상세](./relationship-discovery-poc.md) |
| 기본키 | PK | Primary Key | 테이블 내 행을 고유하게 식별하는 키 | [상세](./relationship-discovery-poc.md) |
| 외래키 | FK | Foreign Key | 다른 테이블 또는 같은 테이블의 참조 키를 가리키는 제약 | [상세](./relationship-discovery-poc.md) |
| 개체 관계 다이어그램 | ERD | Entity Relationship Diagram | 개체와 속성 및 관계를 시각적으로 표현하는 모델 | [상세](./relationship-discovery-poc.md) |
| 추출·변환·적재 | ETL | Extract, Transform, Load | 원천 데이터를 추출하고 변환하여 대상 저장소에 적재하는 과정 | [상세](./relationship-discovery-poc.md) |
| 데이터 정의 언어 | DDL | Data Definition Language | 테이블 등 데이터베이스 객체의 구조를 정의하는 언어 | [상세](./relationship-discovery-poc.md) |
| JSON Lines | JSONL | JSON Lines | 한 줄마다 독립적인 JSON 값을 저장하는 텍스트 형식 | [상세](./relationship-discovery-poc.md) |

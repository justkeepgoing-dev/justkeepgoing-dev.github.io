---
id: ax-pi.ai-ready-data
title: AI Ready Data 구축 방법론
category: ax-pi
tags: [AIReadyData, 방법론, Agent, 데이터매핑, 검증]
summary: Agent 목적 정의부터 현업 인터뷰, 데이터 매핑, 역할 분담, LLM 자동 구축의 한계와 검증까지
updated: 2026-12-03
order: 1
related: [ax-pi.ontology, ax-pi.knowledge-graph, ax-pi.glossary]
aliases: [AI 레디 데이터, AI-ready data]
---

# AI Ready Data 구축 방법론

AI Ready Data는 AI Agent가 업무 맥락 안에서 **정확히 찾고, 올바르게 해석하고, 근거와 함께 활용할 수 있도록** 의미·품질·연결이 정리된 데이터입니다. 이 문서는 일반적인 학습 정리이며, 예시는 모두 가상입니다.

> 이 방법론은 여러 자료와 대화를 바탕으로 정리한 **학습용 일반 절차**입니다. 특정 표준이나 기관의 공식 방법론이 아닙니다.

## 전체 절차

```kh-flow
title: AI Ready Data 구축 6단계
steps:
  - title: Agent 목적 및 업무 맥락 정의
    owner: 현업 + 기획
    body: Agent가 답해야 할 질문과 수행할 작업, 사용자, 성공 기준을 정합니다. 질문 목록이 이후 모든 단계의 범위를 결정합니다.
    output: 업무 질문 목록(Competency Questions), 성공 지표
    tone: blue
  - title: 현업 인터뷰
    owner: 현업 전문가
    body: 실제 판단 기준, 예외 상황, 용어의 현장 의미를 수집합니다. 문서에 없는 암묵지를 끌어내는 것이 핵심입니다.
    output: 용어 정의, 판단 규칙, 예외 사례
    tone: blue
  - title: 개념 모델(온톨로지) 설계
    owner: 데이터 모델러
    body: 질문에 답하는 데 필요한 개념과 관계만 정의합니다. 처음부터 전체를 모델링하지 않습니다.
    output: 개념·관계 정의서, 용어 사전
    tone: purple
  - title: 데이터 매핑
    owner: 데이터 엔지니어
    body: 원천 시스템의 테이블·컬럼·문서를 개념과 관계에 연결하고, 코드값·단위·식별자 규칙을 통일합니다.
    output: 매핑 명세, 변환 규칙
    tone: purple
  - title: 구축 및 LLM 보조 추출
    owner: 엔지니어 + LLM
    body: 정형 데이터는 규칙 기반으로 적재하고, 비정형 문서는 LLM으로 후보를 추출하되 사람의 검토를 거칩니다.
    output: 지식 그래프 / 정제 데이터셋
    tone: amber
  - title: 검증
    owner: 현업 + 엔지니어
    body: 업무 질문으로 실제 답변을 시험하고, 규칙 위반·누락·출처를 점검합니다. 실패 사례는 1~4단계로 되돌립니다.
    output: 검증 리포트, 개선 백로그
    tone: green
```

## 역할 분담

```kh-compare
criterionLabel: 활동
items: [현업 전문가, 데이터 모델러, 데이터 엔지니어, LLM]
rows:
  - criterion: 목적·질문 정의
    values: ["**주도**", "참여", "참고", "질문 후보 제안"]
  - criterion: 용어·규칙 확정
    values: ["**최종 승인**", "정리·구조화", "—", "초안 작성 보조"]
  - criterion: 온톨로지 설계
    values: ["검토", "**주도**", "참여", "개념 후보 제안"]
  - criterion: 데이터 매핑
    values: ["의미 확인", "검토", "**주도**", "컬럼 설명 초안"]
  - criterion: 비정형 추출
    values: ["샘플 검수", "기준 제공", "파이프라인 구성", "**후보 추출**"]
  - criterion: 검증
    values: ["**판정**", "규칙 점검", "품질 지표 측정", "테스트 질문 생성 보조"]
```

## LLM 자동 구축 수준과 위험성

LLM은 구축 속도를 크게 높일 수 있지만, 자동화 수준이 높을수록 검증 부담이 커집니다.

```kh-chart
title: 자동화 수준별 사람 검토 필요도 (개념적 상대 비교, 실측값 아님)
unit: ""
max: 5
items:
  - { label: 용어·설명 초안, value: 2, note: 낮음, tone: green }
  - { label: 문서에서 개체 추출, value: 3, note: 중간, tone: amber }
  - { label: 관계·규칙 추출, value: 4, note: 높음, tone: amber }
  - { label: 온톨로지 자동 설계, value: 5, note: 매우 높음, tone: red }
```

```kh-cards
columns: 3
cards:
  - title: 그럴듯한 오류
    icon: alert
    tone: red
    body: 문맥상 자연스럽지만 사실과 다른 관계를 만들 수 있습니다. 출처 문장을 함께 저장해 추적합니다.
  - title: 용어 불일치
    icon: puzzle
    tone: amber
    body: 같은 개념을 다른 이름으로 추출하거나 현장 의미와 다르게 해석할 수 있습니다. 용어 사전으로 정규화합니다.
  - title: 기밀 데이터 노출
    icon: shield
    tone: purple
    body: 외부 LLM API에 내부 데이터를 보내기 전 회사 정책과 승인 범위를 확인합니다.
```

## 검증 체크리스트

- 업무 질문 목록의 각 질문에 Agent가 **근거와 함께** 답하는가
- 모든 관계에 출처(원천 시스템, 문서, 추출 방법)가 기록되어 있는가
- 온톨로지 규칙(필수 관계, 개수 제약)을 위반한 데이터가 없는가
- LLM이 추출한 항목 중 표본을 사람이 검수했고, 정확도를 기록했는가
- 용어 사전과 실제 데이터의 용어가 일치하는가

```kh-quiz
questions:
  - question: AI Ready Data 구축에서 가장 먼저 해야 할 일은?
    options:
      - 전사 데이터를 모두 그래프 DB에 적재한다
      - Agent가 답해야 할 업무 질문과 성공 기준을 정의한다
      - LLM으로 온톨로지를 자동 생성한다
    answer: 1
    explanation: 질문 목록이 모델링 범위, 매핑 대상, 검증 기준을 모두 결정합니다.
  - question: LLM이 문서에서 추출한 관계를 운영 데이터로 쓰기 전에 필요한 것은?
    options:
      - 추가 조치 없이 바로 사용
      - 출처 기록과 표본 검수를 통한 정확도 확인
      - 추출 결과를 더 큰 모델로 다시 생성
    answer: 1
    explanation: 그럴듯한 오류를 걸러내려면 출처 추적과 사람의 검수가 필요합니다.
```


## 데이터 카탈로그와 목적 중심 구축 전략

데이터 카탈로그(Data Catalog)와 메타데이터(Metadata)가 이미 정리된 환경이라면 이를 재사용해 업무 온톨로지를 구축합니다. 테이블 전체를 대상으로 의미를 부여하는 작업과 업무 판단에 필요한 지식 모델링은 서로 보완적이지만 동일하지 않습니다.

```kh-compare
items: [데이터 중심 접근, 업무 목적 중심 접근]
rows:
  - criterion: 시작점
    values: [테이블·컬럼·메타데이터, Agent의 업무와 질문]
  - criterion: 강점
    values: [전사 검색과 공통 데이터 파악, 업무 판단에 필요한 의미와 규칙 확보]
  - criterion: 위험
    values: [범위 팽창과 미사용 관계의 유지보수, 개별 업무 모델의 중복과 사일로]
  - criterion: 검증
    values: [메타데이터 정확도와 커버리지, 업무 질문에 대한 답변 정확도와 근거]
```

```kh-architecture
layers:
  - title: 업무별 Agent
    tone: blue
    nodes:
      - { id: shipping, title: 배송 문의 }
      - { id: returns, title: 반품 상담 }
  - title: 업무별 온톨로지
    tone: purple
    nodes:
      - { id: delivery, title: 배송 상태 판정 }
      - { id: eligibility, title: 반품 가능 조건 }
  - title: 공통 의미 모델
    tone: green
    nodes:
      - { id: common, title: 공통 개념·식별자·용어 }
  - title: 원천 데이터 및 메타데이터
    nodes:
      - { id: catalog, title: 카탈로그·데이터 사전 }
      - { id: source, title: 원천 데이터·문서 }
flows:
  - { from: shipping, to: delivery, label: 업무 지식 활용 }
  - { from: returns, to: eligibility, label: 업무 지식 활용 }
  - { from: delivery, to: common, label: 재사용 }
  - { from: eligibility, to: common, label: 재사용 }
  - { from: common, to: catalog, label: 의미 매핑 }
  - { from: common, to: source, label: 데이터 연결 }
```

권장 방식은 공통 개념과 식별자를 재사용하면서 업무별 모델을 점진적으로 확장하는 것입니다. 모든 테이블을 사전에 온톨로지화하면 비용이 커지고 업무 예외나 판단 규칙은 여전히 누락될 수 있습니다. 반대로 Agent마다 완전히 독립적인 온톨로지를 만들면 용어와 관계가 불일치할 수 있습니다.

## 현업 인터뷰 상세 체크리스트

도메인 지식이 없는 구축 담당자도 현업과 협업해 모델을 만들 수 있습니다. 다만 인터뷰만으로 확정하지 않고 업무 문서, 실제 사례, 기존 SQL(Structured Query Language)의 조인·필터·집계 조건과 교차 검증합니다.

| 인터뷰 영역 | 확인할 질문 |
| --- | --- |
| 업무 범위 | 시작과 종료 조건, 대상 및 제외 범위는 무엇인가? |
| 업무 과정 | 어떤 순서로 조회하고 판단하는가? |
| 데이터 의미 | 한 행의 의미, 단위, 코드값, 시간 기준은 무엇인가? |
| 데이터 연결 | 식별자, 조인 조건, 일대다 관계, 시간 조건은 무엇인가? |
| 업무 규칙 | 정상과 이상을 구분하는 기준 및 예외는 무엇인가? |
| 평가 | 정답 사례와 반례, 오류 발생 시 영향은 무엇인가? |

AI 엔지니어는 검색·도구 연계와 Agent 평가를 담당하고, 데이터 책임자(Data Owner)와 데이터 관리자(Data Steward)는 정의 승인, 접근 권한, 품질 및 변경 관리를 담당할 수 있습니다. 조직에 따라 역할은 겸임 가능합니다.

## AI 보조 구축의 추가 통제

LLM(Large Language Model, 대규모 언어 모델)은 문서 용어 추출, 테이블 설명, SQL 관계 분석, 온톨로지 후보 생성에 활용할 수 있지만 암묵지, 예외와 업무 판단의 최종 확정은 현업 검증이 필요합니다.

```kh-flow
direction: horizontal
steps:
  - title: 후보 생성
    body: 문서와 메타데이터에서 개념·관계 후보 추출
  - title: 근거 검증
    body: 원천 문장과 식별자·단위·예외 확인
  - title: 사람 승인
    body: 현업이 의미와 판단 규칙 확정
    tone: amber
  - title: 배포 및 평가
    body: 정답 사례와 반례로 평가하고 변경 이력 관리
    tone: green
```

이러한 Human-in-the-loop 방식으로 잘못된 관계가 여러 Agent에 전파되는 위험을 줄입니다. 고위험 업무 규칙은 표본 검수만으로 승인하지 않고 개별 검증하며, 접근 권한과 최신성도 지속적으로 관리합니다.

## AI 활용 아키텍처와 학습 로드맵

```kh-architecture
layers:
  - title: AI 활용
    tone: blue
    nodes:
      - { id: agent, title: AI Agent, body: 질문 이해·도구 선택·결과 종합 }
  - title: 지식 제공
    tone: green
    nodes:
      - { id: query, title: SQL·API, body: 정형 데이터 조회 }
      - { id: rag, title: RAG·GraphRAG, body: 문서 및 그래프 검색 }
  - title: 의미 모델
    tone: purple
    nodes:
      - { id: semantic, title: 시맨틱 레이어, body: 업무 용어·관계·지표 정의 }
  - title: 데이터 엔지니어링
    nodes:
      - { id: data, title: 데이터 수집·정제·품질 관리 }
flows:
  - { from: agent, to: query, label: 도구 호출 }
  - { from: agent, to: rag, label: 지식 검색 }
  - { from: query, to: semantic, label: 의미 활용 }
  - { from: rag, to: semantic, label: 의미 활용 }
  - { from: semantic, to: data, label: 원천 매핑 }
```

RAG(Retrieval-Augmented Generation, 검색 증강 생성)는 외부 지식을 검색해 답변 문맥으로 제공하고, GraphRAG(Graph-based Retrieval-Augmented Generation)는 그래프 구조를 검색에 활용합니다. API(Application Programming Interface)는 프로그램 간 데이터와 기능을 제공하는 인터페이스입니다. 위 구성은 예시이며 모든 업무에 그래프 DB가 필요한 것은 아닙니다. 보안·거버넌스는 모든 계층에 적용됩니다.

| 학습 단계 | 학습 대상 |
| --- | --- |
| 1 | 데이터 모델링, 식별자, SQL, 데이터 품질 |
| 2 | 시맨틱 레이어, 온톨로지, RDF 및 OWL, Protégé |
| 3 | 지식그래프, Neo4j와 Cypher, RDF 저장소와 SPARQL |
| 4 | 임베딩, 벡터 검색, RAG 및 GraphRAG |
| 5 | Text-to-SQL, Tool Calling, MCP(Model Context Protocol), Agent 평가 |
| 6 | 카탈로그, 데이터 계보(Lineage), 권한, 변경 및 품질 관리 |

학습 순서는 입문용 제안이며 실제 업무 목적과 기술 환경에 맞게 조정합니다.

## 전사 AI Ready Data 권장 구조

Agent의 업무 목적에 따라 요구사항을 정의하되, 공통 온톨로지와 지식그래프를 조직의 공유 자산으로 관리합니다. 아래는 가상 온라인 쇼핑몰의 주문·배송·반품 업무를 가정한 참조 아키텍처입니다. 각 Agent가 공통 주문 번호를 사용하면 주문 정보와 배송 상태, 반품 이력을 연결해 답할 수 있습니다.

```kh-architecture
title: 전사 AI Ready Data 참조 아키텍처
layers:
  - title: 업무별 Agent
    tone: blue
    nodes:
      - { id: a1, title: 배송 조회 Agent }
      - { id: a2, title: 반품 상담 Agent }
      - { id: a3, title: 주문 문의 Agent }
  - title: Knowledge Access Layer
    nodes:
      - { id: access, title: 지식 접근 계층, body: 질의·검색·권한·업무별 부분 그래프 }
  - title: Knowledge Graph
    tone: green
    nodes:
      - { id: k1, title: 배송 KG }
      - { id: k2, title: 반품 KG }
      - { id: k3, title: 주문 KG }
      - { id: entity, title: 공통 개체 및 식별자, body: 주문 번호·상품 SKU }
  - title: Modular Ontology
    tone: purple
    nodes:
      - { id: o1, title: 배송 모델 }
      - { id: o2, title: 반품 모델 }
      - { id: o3, title: 주문 모델 }
      - { id: core, title: Core Ontology, body: 공통 개념·속성·관계 }
  - title: Data Catalog · Metadata · Mapping
    tone: amber
    nodes:
      - { id: mapping, title: 원천 데이터와 업무 의미 매핑 }
  - title: 원천 데이터
    nodes:
      - { id: db, title: 주문·반품 데이터베이스 }
      - { id: docs, title: 배송·반품 정책 문서 }
      - { id: systems, title: 배송 추적 시스템 }
flows:
  - { from: a1, to: access, label: 업무 질의 }
  - { from: a2, to: access }
  - { from: a3, to: access }
  - { from: access, to: k1, label: 권한 기반 조회 }
  - { from: access, to: k2 }
  - { from: access, to: k3 }
  - { from: k1, to: entity, label: 공통 개체 연결 }
  - { from: k2, to: entity }
  - { from: k3, to: entity }
  - { from: o1, to: k1, label: 의미 정의 }
  - { from: o2, to: k2 }
  - { from: o3, to: k3 }
  - { from: o1, to: core, label: 재사용 }
  - { from: o2, to: core }
  - { from: o3, to: core }
  - { from: mapping, to: core, label: 개념 매핑 }
  - { from: mapping, to: entity, label: 식별자 매핑 }
  - { from: db, to: mapping }
  - { from: docs, to: mapping }
  - { from: systems, to: mapping }
```

- Agent는 업무 목적과 권한에 맞게 개별 설계합니다.
- 온톨로지는 Core Ontology(공통 온톨로지)를 재사용하고 Domain Ontology(도메인 온톨로지)로 확장합니다.
- KG(Knowledge Graph, 지식 그래프)는 동일 개체의 식별자를 일관되게 관리하고 업무별 관계를 연결합니다.
- Knowledge Access Layer(지식 접근 계층)는 필요한 Subgraph(부분 그래프)를 검색하고 접근 권한을 적용합니다.
- 데이터 카탈로그와 메타데이터는 원천 데이터 발견 및 매핑에 재사용합니다.

논리적 통합은 물리적 단일 저장소를 의미하지 않습니다. 업무별 그래프를 분산 저장하거나 원천 데이터에서 가상 그래프를 제공할 수 있습니다. 그림은 논리적 구성과 의존 관계를 나타내며 모든 조회가 온톨로지를 거쳐 실행된다는 의미는 아닙니다. 품질, 출처, 보안, 버전 및 변경 관리는 모든 계층에 적용합니다.

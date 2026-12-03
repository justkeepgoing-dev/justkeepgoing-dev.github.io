---
id: guide.writing
title: 문서 작성 규칙
category: guide
tags: [가이드, 메타데이터, 작성규칙]
summary: 파일명, front matter 메타데이터, 링크, 콜아웃 등 문서 작성 규칙
updated: 2026-12-01
order: 1
related: [guide.components]
---

# 문서 작성 규칙

## 파일 위치와 이름

- 카테고리 = `docs/` 바로 아래 폴더입니다. 폴더에 `index.md`가 있으면 메뉴와 홈 카드가 **자동 생성**됩니다.
- 파일명은 소문자 kebab-case 영문입니다. 예: `docs/ax-pi/knowledge-graph.md`
- 이미지는 `docs/public/images/<카테고리>/`에 두고 `/images/<카테고리>/파일.png`로 참조합니다.

## front matter

모든 문서 맨 위에 다음 메타데이터를 둡니다. 스키마: `schemas/frontmatter.schema.json`

```yaml
---
id: ax-pi.knowledge-graph      # 필수. <카테고리>.<이름>, 파일을 옮겨도 바꾸지 않음
title: 지식 그래프(Knowledge Graph)  # 필수
category: ax-pi                # 필수. 폴더 이름과 같아야 함
tags: [지식그래프, SPARQL]      # 필수 (빈 배열 허용)
summary: 한두 문장 요약          # 필수, 200자 이하
updated: 2026-12-01            # 필수, YYYY-MM-DD
related: [ax-pi.ontology]      # 선택, 존재하는 문서 id만
aliases: [KG, 지식그래프]        # 선택, 검색 보조 별칭
order: 3                       # 선택, 사이드바 정렬
status: draft                  # 선택, draft면 메뉴·목록에서 숨김
sources:                       # 선택, 실제 확인한 출처만
  - title: W3C SPARQL 1.1 Query Language
    url: https://www.w3.org/TR/sparql11-query/
    checked: 2026-12-01
---
```

## 본문

- 첫 줄은 `# 제목` 하나, 그 아래 `##`, `###`로 구조화합니다(오른쪽 목차 자동 생성).
- 내부 링크는 상대 경로 Markdown 링크를 씁니다: `[온톨로지](./ontology.md)`
- 콜아웃은 GitHub 형식 또는 VitePress 형식을 쓸 수 있습니다.

```md
> [!NOTE]
> 참고 내용

::: tip 팁
강조할 내용
:::

::: warning 주의
주의할 내용
:::
```

> [!NOTE]
> 위 문법은 이 사이트에서 콜아웃 상자로 표시됩니다.

::: warning 주의
가상의 예시와 실제 사례를 구분해 적습니다. 회사 내부 데이터는 넣지 않습니다.
:::

## 검증

```bash
npm run validate   # 메타데이터, 링크, 시각화 블록 검사
npm run build      # 실제 사이트 빌드
```

# KnowledgeHub

공개 학습 노트와 VitePress 테마입니다. 문서와 시각화 데이터는 `docs/`에 있고, 편집 규칙은 [AGENTS.md](AGENTS.md)에 있습니다. 배포 주소는 [지식허브](https://justkeepgoing-dev.github.io/knowledge-hub/)입니다.

이 디렉터리에서 `npm ci --ignore-scripts`를 실행한 뒤 `npm run check`로 검증·빌드합니다. `npm run dev`로 미리보기할 수 있습니다. 미리보기 경로는 `/knowledge-hub/`입니다.

상위 저장소의 Pages 워크플로는 기존 홈페이지 파일과 지식허브 빌드 결과를 하나의 Pages 아티팩트로 배포합니다. GitHub Pages의 게시 소스로 GitHub Actions를 선택해야 워크플로가 배포를 담당합니다.

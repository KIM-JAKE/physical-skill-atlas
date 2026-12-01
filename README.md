# Lorvan AI Skill Map

[웹에서 열기](https://kim-jake.github.io/physical-skill-atlas/)

Physical AI 기업 45곳의 공개 사례 193건을 토대로 77개 스킬과 13개 클러스터를 탐색하는 웹 초안입니다. 제조 중요도, 현장 동작, 완료 조건, 공식 사례를 스킬 단위로 볼 수 있습니다. RLWRLD의 DexBench 공식 과제 15개는 관련 스킬의 근거 사례에 포함됩니다.

```sh
python3 -m http.server 8792 --bind 127.0.0.1 --directory docs
```

http://127.0.0.1:8792 에서 열 수 있습니다. `docs/index.html`을 브라우저로 직접 여는 방식도 지원합니다. GitHub Pages는 `main` 브랜치의 `docs`를 배포합니다.

- `docs/data.js`에는 클러스터, 스킬과 공개 사례가 들어 있습니다.
- `docs/media.js`에서 스킬별 이미지, 공식 출처와 재생 구간을 관리합니다. 스킬마다 고유한 이미지를 지정합니다.
- `docs/visuals/`에는 검토한 공식 영상 장면과 동작 설명용 생성 이미지가 들어 있습니다. 영상은 게시자의 원본에서 재생합니다.
- [DexBench 공식 프로젝트](https://dexbench.ai) · [RLWRLD 공식 저장소](https://github.com/RLWRLD/DexBench)
- 첫 화면의 트리맵은 클러스터 안에 개별 스킬을 표시합니다. 클러스터 이름으로 확대하고, 스킬 타일로 상세를 엽니다. [Tableau 트리맵 예시](https://www.tableau.com/chart/what-is-treemap)
- 탐색 순서는 클러스터 개요 → 검색·필터 → 스킬 상세를 따릅니다. [Shneiderman의 정보 시각화 탐색 원칙](https://hci.stanford.edu/courses/cs448b/papers/shneiderman96eyes.pdf) · [GOV.UK 데이터 시각화 기준](https://brand.design-system.service.gov.uk/data/)

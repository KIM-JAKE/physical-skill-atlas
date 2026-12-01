# 제조 스킬 지도

[웹에서 열기](https://kim-jake.github.io/physical-skill-atlas/)

Physical AI 기업 45곳의 공개 사례 193건을 토대로 77개 스킬과 13개 클러스터를 탐색하는 웹 초안입니다. 제조 중요도, 현장 동작, 완료 조건, 공식 사례를 스킬 단위로 볼 수 있습니다. RLWRLD의 DexBench 공식 과제 15개는 관련 스킬의 근거 사례에 포함됩니다.

```sh
python3 -m http.server 8792 --bind 127.0.0.1 --directory docs
```

http://127.0.0.1:8792 에서 열 수 있습니다. `docs/index.html`을 브라우저로 직접 여는 방식도 지원합니다. GitHub Pages는 `main` 브랜치의 `docs`를 배포합니다.

- `docs/data.js`에는 클러스터, 스킬과 공개 사례가 들어 있습니다.
- `docs/media.js`에는 공식 이미지·영상과 스킬 간 연결이 들어 있습니다. 미디어는 각 출처의 서버에서 불러옵니다.
- [DexBench 공식 프로젝트](https://dexbench.ai) · [RLWRLD 공식 저장소](https://github.com/RLWRLD/DexBench)
- 탐색 순서는 클러스터 개요 → 검색·필터 → 스킬 상세를 따릅니다. [Shneiderman의 정보 시각화 탐색 원칙](https://hci.stanford.edu/courses/cs448b/papers/shneiderman96eyes.pdf) · [GOV.UK 데이터 시각화 기준](https://brand.design-system.service.gov.uk/data/)

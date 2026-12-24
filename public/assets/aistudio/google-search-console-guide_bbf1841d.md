# Google Search Console 제출 및 최적화 가이드

본 가이드는 `powerman.best` 도메인이 구글 검색 결과에 올바르게 노출되도록 사이트맵과 RSS 피드를 제출하는 절차를 안내합니다.

## 1. 현재 적용된 SEO 파일 현황
모든 파일은 `https://powerman.best` 도메인을 기준으로 최적화되었습니다.

| 파일명 | URL | 용도 |
|---|---|---|
| **사이트맵** | `https://powerman.best/sitemap.xml` | 전체 90개 페이지(홈, 카테고리, 88개 상세글)의 구조를 안내 |
| **RSS 피드** | `https://powerman.best/feed.xml` | 최신 업데이트된 콘텐츠를 구글이 빠르게 발견하도록 지원 |
| **Robots 설정** | `https://powerman.best/robots.txt` | 검색엔진 로봇에게 사이트맵과 피드 위치를 공지 |

## 2. Google Search Console 제출 절차

### 단계 1: 사이트맵(Sitemap) 제출
1. [Google Search Console](https://search.google.com/search-console)에 접속합니다.
2. 왼쪽 메뉴에서 **'Sitemaps' (사이트맵)**를 클릭합니다.
3. '새 사이트맵 추가'란에 `sitemap.xml`을 입력하고 **제출**을 누릅니다.

### 단계 2: RSS 피드 제출 (수집 가속화)
1. 동일한 'Sitemaps' 메뉴에서 `feed.xml`을 입력하고 **제출**을 누릅니다.
2. RSS 피드는 일반 사이트맵보다 구글이 더 자주 확인하므로 새 글 노출에 유리합니다.

### 단계 3: 주요 페이지 색인 생성 요청
1. 상단 검색창(URL 검사)에 `https://powerman.best/`를 입력합니다.
2. '색인 생성 요청' 버튼을 클릭하여 구글 로봇의 즉시 방문을 유도합니다.
3. 동일한 방식으로 `https://powerman.best/vitality-care`도 요청하는 것을 권장합니다.

## 3. 추가 최적화 팁
- **Canonical 확인**: 모든 페이지의 소스 코드에 `<link rel="canonical" href="...">` 태그가 `powerman.best` 도메인으로 올바르게 설정되어 중복 콘텐츠 문제를 방지하고 있습니다.
- **구조화 데이터**: 메인 및 활력관리 페이지에 FAQ 구조화 데이터가 적용되어 있어, 검색 결과에서 더 넓은 면적을 차지하고 클릭률을 높일 수 있습니다.
- **모바일 친화성**: 현재 사이트는 40-60대 타겟에 맞춘 큰 글씨와 명확한 레이아웃으로 구글의 모바일 친화성 테스트를 통과하기 최적화된 상태입니다.

---
**주의사항**: 구글 검색 결과에 새 제목과 설명이 반영되기까지는 제출 후 보통 며칠에서 최대 몇 주가 소요될 수 있습니다.

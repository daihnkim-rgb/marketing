# daihn.kim 포트폴리오 (Next.js)

CRM·퍼포먼스 마케팅 자동화 엔지니어 포트폴리오. 보라 파스텔 톤, 텍스트 중심 디자인.

## 구성

- `app/page.tsx` — 전체 페이지 조립
- `components/Hero.tsx` — 히어로 (소개 + 자동화 플로우 카드)
- `components/CaseStudy.tsx` — 케이스 스터디 (문제·목표·솔루션·구축·파이프라인·결과)
- `components/Workflow.tsx` — 워크플로우 타임라인 (자동/사람 구간 표시)
- `components/SystemPreview.tsx` — 실제 UI 미리보기 (n8n·CRM DB·구글시트·Slack)
- `lib/theme.ts` — 색상/디자인 토큰

## 실행 방법

```bash
npm install
npm run dev
```

브라우저에서 http://localhost:3000 접속.

## 배포 (Vercel 추천)

1. 이 폴더를 GitHub 저장소로 push
2. [vercel.com](https://vercel.com) 에서 해당 저장소 import
3. 자동 빌드·배포 → 포트폴리오 URL 생성

## 수정 가이드

- 색은 `lib/theme.ts` 한 곳에서 관리합니다.
- 아이콘은 Tabler 웹폰트(`ti ti-...`)를 CDN으로 불러옵니다. (`app/globals.css`)
- 폰트는 Pretendard CDN.
- 새 케이스 스터디는 `CaseStudy.tsx`를 복제해 추가하면 됩니다.

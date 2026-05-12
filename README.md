# 티먹(teomok) 블로그

경제·금융·보험·재테크·N잡·취업·리쿠르팅 정보를 다루는 **정적 생성(SSG)** 기반 블로그입니다. 콘텐츠는 외부 서버나 복잡한 CMS 없이 저장소 안의 마크다운으로 관리합니다.

## 기술 스택

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS v4
- `gray-matter` + `react-markdown` + `remark-gfm` (본문 마크다운)

## 로컬 실행

```bash
npm install
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000) 을 열어 확인합니다.

**주의:** `npm run dev`가 켜진 상태에서 같은 폴더에서 `npm run build`를 돌리거나 `.next` 폴더를 수동으로 지우면, 개발 서버 캐시가 깨져 500 오류가 날 수 있습니다. 빌드 검증 전에는 dev를 종료하거나, 문제 발생 시 dev를 끈 뒤 `.next`를 삭제하고 `npm run build`를 다시 실행하세요.

## 빌드

```bash
npm run build
npm start
```

## 콘텐츠 추가·수정

1. `content/articles/`에 `.md` 파일을 추가합니다.
2. 상단 **frontmatter**를 채웁니다.

```yaml
---
title: "글 제목"
slug: "english-slug-only"
date: "2026-05-12"
category: "economy"
excerpt: "목록·메타 설명에 쓰이는 한두 문장"
description: "선택. Open Graph용 보조 설명"
popular: true
---
```

3. `category` 는 다음 중 하나여야 합니다: `economy`, `insurance`, `finance`, `investment`, `sidejob`, `recruiting`
4. 본문은 일반 마크다운(`##`, `###`, 목록 등)을 사용합니다.

`slug`는 URL에 그대로 쓰이므로 **영문·하이픈**을 권장합니다. 파일 이름은 `slug.md`와 맞추면 관리가 쉽습니다.

## 사이트·연락처 설정

`src/lib/site.ts`에서 사이트명, 설명, **도메인 URL**, 문의 이메일을 수정합니다. SEO·OG·sitemap·robots에 반영됩니다.

## SEO

- 페이지별 `metadata` 및 글별 `generateMetadata`
- `src/app/sitemap.ts`, `src/app/robots.ts`
- 애드센스 삽입 예정 위치는 `AdPlaceholder` 컴포넌트로 표시 (실제 스크립트는 승인 후 교체)

## Vercel 배포 (초보자 기준)

1. **GitHub 저장소 만들기**  
   - github.com 에서 New repository → 이름(예: `teomok`) 지정 → Public 권장(무료 연동 편의).  
   - 로컬 프로젝트 폴더에서:
     ```bash
     git init
     git add .
     git commit -m "Initial commit"
     git branch -M main
     git remote add origin https://github.com/본인계정/teomok.git
     git push -u origin main
     ```
2. **Vercel 가입·연동**  
   - [vercel.com](https://vercel.com) 에서 GitHub로 로그인 → **Add New… → Project** → 방금 만든 저장소 선택 → **Import**.
3. **빌드 설정 확인**  
   - Framework Preset: **Next.js**  
   - Build Command: `npm run build` (기본값)  
   - Output: Next.js는 별도 출력 디렉터리 지정 없이 자동 처리됩니다.  
   - **Deploy** 클릭 후 첫 배포가 성공하는지 로그를 확인합니다.
4. **도메인 연결**  
   - Vercel 프로젝트 → **Settings → Domains** → `teomok.kr` 등록 후 안내에 따라 DNS(CNAME/A)를 가비아·Cloudflare 등에서 설정합니다.
5. **사이트 URL 맞추기**  
   - `src/lib/site.ts`의 `url`을 실제 주소(예: `https://teomok.kr`)로 맞춘 뒤 Git에 커밋·푸시하면 Vercel이 자동으로 재배포되어 `sitemap.xml`, Open Graph URL이 일치합니다.

### 도메인 DNS (teomok.kr 초보 기준)

- Vercel **Settings → Domains**에 `teomok.kr`과 원하면 `www.teomok.kr`을 **둘 다** 등록합니다.
- 등록 후 화면에 나오는 값을 그대로 DNS에 넣습니다. (보통 루트 도메인은 **A 레코드** 또는 레지스트라가 허용하는 **ALIAS/ANAME**, `www`는 **CNAME** → `cname.vercel-dns.com` 등 안내문 기준)
- **www 사용 여부:** 둘 다 연결한 뒤 하나를 **Redirect**로 통일하는 것을 권장합니다(예: `www` → 루트 또는 반대). 통일한 URL이 `siteConfig.url`과 같아야 합니다.
- DNS 전파는 수 분~48시간까지 걸릴 수 있습니다.

### Google Search Console (배포 후)

- [Search Console](https://search.google.com/search-console)에서 속성 추가: **도메인** 또는 **URL 접두어**(`https://teomok.kr`).
- **사이트맵:** `https://teomok.kr/sitemap.xml` 제출.
- **robots.txt:** 브라우저에서 `https://teomok.kr/robots.txt` 열어 `Sitemap:` 줄이 올바른지 확인.
- 색인은 시간이 걸릴 수 있으며, 신규 사이트는 **핵심 페이지가 200으로 열리는지** 먼저 확인합니다.

## GitHub에 올리기 전 점검

- [ ] `node_modules`, `.next`가 커밋되지 않았는지 확인(`.gitignore` 기본 포함).
- [ ] API 키·비밀번호가 코드에 없는지 확인. 필요 시 `.env.local`만 사용하고 저장소에는 넣지 않습니다.
- [ ] 로컬에서 `npm run build`가 성공하는지 확인.
- [ ] `src/lib/site.ts`의 메일·도메인이 운영 값인지 확인(임시 값이면 배포 전 교체).

## Netlify 배포 (참고)

Netlify도 Next.js 런타임을 지원합니다. 저장소 연결 후 빌드 명령 `npm run build`, publish 디렉터리는 Netlify Next 플러그인 안내에 따릅니다. 정적 export(`output: 'export'`)는 현재 미사용이며, 필요 시 라우트 제약을 검토한 뒤 전환할 수 있습니다.

## 향후 확장 계획 (제안)

1. **콘텐츠**: `content/articles` 유지 또는 `data/articles.json` 인덱스 + MD 분리로 검색·태그 확장.
2. **이미지**: `public/` 또는 이미지 호스팅 연동, 글 frontmatter에 `coverImage` 필드 추가.
3. **관리 UI**: 간단한 로컬/비밀번호 보호된 어드민 또는 Headless CMS(선택) 연결.
4. **DB·회원**: 필요 시 Supabase 등으로 이관하되, URL 구조(`/posts/[slug]`)는 유지해 SEO 손실을 최소화.
5. **애드센스**: 승인 후 `AdPlaceholder` 자리에 단위별 광고 단위 코드 삽입, `privacy` 정책에 광고·쿠키 항목 보강.

## 면책

게시글은 정보 제공 목적이며 투자·보험·금융 결정의 책임은 이용자에게 있습니다. 자세한 내용은 사이트 내 면책 고지 페이지를 참고하세요.

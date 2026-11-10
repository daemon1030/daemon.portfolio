# Dongmin Shin Portfolio

GitHub Pages용 정적 포트폴리오 초안입니다. Node.js 22 이상과 pnpm으로 빌드합니다. Markdown·YAML·수식 렌더링에 marked, yaml, KaTeX를 사용합니다.

## 미리보기

```sh
pnpm install --frozen-lockfile
node build.mjs
node serve.mjs
```

http://127.0.0.1:4173 에서 확인합니다.

## 구성

- About: `src/content.mjs`의 이력·소개
- Projects: `src/content.mjs`의 프로젝트 소개·기간·기술·역할·진행 상황과 GitHub 링크. nanoChat과 키오스크는 간단한 소개만 표시합니다.
- Notes: `content/notes/`의 논문 리뷰 Markdown 사본 7개와 제목·연도·태그 목록. 본문은 한국어 원문을 유지합니다.
- 리뷰 렌더링: `src/notes.mjs`. 표·수식·옵시디언 이미지와 리뷰 간 위키링크를 변환합니다. 개인 연구 등 가져오지 않은 노트를 가리키는 링크는 이름만 표시합니다.
- 디자인: `src/style.css`
- 페이지 생성: `build.mjs`

## GitHub Pages 배포

이 폴더의 **내용만** `daemon1030.github.io` 저장소의 루트에 올립니다. 상위 지원서 폴더나 성적표는 업로드하지 않습니다.
저장소 Settings → Pages → Source에서 GitHub Actions를 선택합니다. main 브랜치에 push하면 포함된 workflow가 빌드·배포합니다.
모든 내부 경로가 상대 경로여서 프로젝트 저장소의 하위 경로에서도 동작합니다.

## 디자인 참고

https://jithinrp.com/ 의 흑백 톤, 여백, 큰 이름 타이포그래피에서 방향을 참고했습니다. 원본 코드·이미지·콘텐츠는 사용하지 않았습니다.

## 글꼴

Silkscreen: The Silkscreen Project Authors. SIL Open Font License 1.1. 라이선스는 `public/assets/OFL.txt`에 포함되어 있습니다.

## 옵시디언 리뷰 업데이트

원본 vault는 수정하지 않습니다. 가져오는 범위는 vault의 `논문/` 아래에서 YAML `tags`에 `paper-review`가 있는 Markdown입니다. 템플릿·검증 지침·개인 연구·Copilot 대화는 가져오지 않습니다. 리뷰에 실제로 삽입된 이미지만 복사합니다.

```sh
pnpm run sync:notes -- "/path/to/논문 리뷰"
pnpm run build
```

또는 `node scripts/sync-notes.mjs "/path/to/논문 리뷰"`를 실행합니다. 목록의 연도는 논문 연도이며 리뷰 작성일이 아닙니다. 원본 수정은 자동 감시하지 않으므로 위 가져오기와 빌드를 다시 실행해야 합니다. GitHub Actions는 저장소에 포함된 사본을 빌드하며 로컬 Google Drive 폴더에 접근하지 않습니다.

리뷰 내용은 변환만 했으며, 논문의 주장·수치·출처를 재검증하거나 번역하지 않았습니다.

## 사이트용 의견 초안

`content/note-edits.json`에는 요청에 따라 보완한 개인 의견의 초안을 보관합니다. 원본 Markdown 사본과 옵시디언 원문은 그대로 두며, 화면을 만들 때 비어 있는 소제목에만 내용을 채웁니다. 기존 의견이 있는 곳은 덮어쓰지 않습니다. 원본을 다시 가져온 뒤 해당 빈칸에 이미 글이 생겼다면 빌드를 중단해 중복·덮어쓰기를 방지합니다. 이 경우 JSON에서 해당 소제목의 초안을 제거하거나 원본에 통합한 뒤 빌드하세요.

사이트에서는 ‘직접 작성’이라는 제목의 꼬리말과 자동 작성 금지 안내를 숨깁니다. 논문의 한계와 개인적인 제안은 별도 절로 유지하며, 추가된 제안은 실험 결과가 아닙니다.

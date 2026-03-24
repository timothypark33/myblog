# Obsidian Private -> Public 게시 체크리스트

## 목표

- `vault-private`에서 작성한 노트 중 공개 가능한 문서만 `vault-public`에 반영한다.
- `my-blog`는 `content/public-vault/posts` 경로의 문서만 렌더링한다.

## 게시 절차

1. `vault-private/publish`에서 공개 후보 문서를 최종 검수한다.
2. 공개 문서를 `vault-public/posts`로 복사 또는 이동한다.
3. 이미지/첨부는 `vault-public/assets`로 옮기고 상대 경로 링크를 확인한다.
4. `vault-public`에서 커밋/푸시한다.
5. `my-blog`에서 서브모듈 포인터를 업데이트하고 커밋한다.

## 문서 규칙

- Frontmatter 필수: `title`, `description`, `date`, `tags`, `draft`
- 민감 정보(개인 일정, 주소, 계정 정보, 내부 시스템 정보) 포함 금지
- 비공개 노트로 향하는 링크 금지

## 검증 항목

- `git submodule status`가 최신 커밋을 가리키는지 확인
- `content/public-vault/posts`에 문서가 존재하는지 확인
- 로컬 빌드에서 글 목록/상세 페이지가 노출되는지 확인
- 깨진 링크와 누락 이미지가 없는지 확인

## 사고 방지

- `vault-public`에는 공개 가능한 자산만 저장한다.
- 공개 전 본문과 frontmatter를 다시 확인한다.
- 배포 로그에 비공개 경로가 출력되지 않는지 점검한다.

# GitHub 저장소 및 Pages 배포 계획

## 목표

현재 검증된 `main` 브랜치를 GitHub 계정 `WBmaker2`의 공개 저장소 `everyday-tool-redesign-clinic`에 게시하고, GitHub Actions로 Vite 정적 빌드를 GitHub Pages에 배포합니다.

## 변경 범위

1. Vite `base`를 `/everyday-tool-redesign-clinic/`로 설정합니다.
2. `.github/workflows/deploy.yml`에 `main` 푸시 및 수동 실행용 Pages 워크플로를 추가합니다.
3. 업데이트 내역과 README에 배포 준비 및 공개 주소를 기록합니다.
4. 로컬 품질 검사를 통과시킨 뒤 커밋합니다.
5. public GitHub 저장소를 생성하고 `main`을 푸시합니다.
6. Pages 소스를 GitHub Actions로 설정하고 배포 실행 완료를 기다립니다.
7. 공개 URL의 응답, 화면, 핵심 상호작용, 외부 요청 부재를 확인합니다.

## 예상 공개 주소

`https://wbmaker2.github.io/everyday-tool-redesign-clinic/`

## 제외 범위

- 커스텀 도메인
- HVC 관리자 등록 및 정적 갤러리 동기화
- 별도 분석·로그 서비스

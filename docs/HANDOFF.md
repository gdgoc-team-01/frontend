# Current Development Handoff

## Current Goal

호반우레이더의 Expo UI를 로컬 목 데이터로 개발 중이다. 가장 최근 작업은 마이페이지 알림 설정 화면을 피그마 시안에 맞추는 것이다.

## Completed

- 게시글 탭 작성 버튼은 `/posts/createPost`로 이동한다. `PostCreateScreen.tsx`에서 분실·습득을 전환하며 입력을 유형별로 유지한다. 게시글 목록은 제목 검색, 유형·구역 필터, 시각 정렬을 지원한다.
- 홈은 `/posts/match?kind=lost|found`로 이동한다. `AIMatchingScreen.tsx`에 시각·지도·상세 입력, 목 후보, 검토, 등록 완료 단계가 있다. 이 흐름의 등록은 `postStore`에 글을 추가한다.
- `src/stores/postStore.ts`에서 게시글을 `incomplete`와 `completed`로 관리한다. `completePost`는 분실 글에 `finderId`, 습득 글에 `ownerId`를 저장한다. 완료 예시는 기존 `src/features/posts/mocks/posts.ts`에 있다.
- 마이페이지의 **찾은 물건**과 **돌려준 물건**은 기존 목록 화면을 재사용한다. `src/features/mypage/postCollections.ts`의 `recoveredPostIds`, `returnedPostIds`로 데이터를 받는다. 워킹트리의 `src/features/mypage/mock/myInfo.ts`에는 현재 두 필드 모두 `sample6`이 들어 있다.
- 마이페이지 **알림 설정**은 `/mypage/notification-settings`로 열린다. `src/features/mypage/screen/NotificationSettingsScreen.tsx`에 화면 상태로 동작하는 임시 매칭 알림 토글이 있다. 샘플 채팅방 두 개는 기존 샘플 게시글에 연결했다.

## Decisions

- 알림 설정은 UI만 작업한다. 실제 알림 설정 저장, 푸시 권한, API 연동은 범위 밖이다.
- 게시글 완료 상태는 기존 `postStore`를 사용한다. 게시글 이력 화면의 데이터 연결은 사용자에 맡기며, 예시 데이터는 기존 목 파일 안에서 관리한다.
- 기존 UI의 패딩·마진 규칙과 사용자 작업을 보존한다. 브랜치에 미커밋·미추적 변경이 많으므로 수정 전 대상 파일을 읽는다.

## Remaining

1. 알림 설정 시안을 확인하고 임시 UI를 조정한다.
2. 작성한 게시글의 완료 버튼은 비활성 상태다. 게시글 탭 작성 화면은 완료 화면만 표시하며 저장과 사전 매칭 연결이 남아 있다. 홈의 목 매칭 후보는 현재 구역 기준으로 표시한다.
3. 알림 설정과 게시글 이력의 진입·복귀, 검색·필터, 채팅 읽음 동작은 기기에서 확인한다.

## Issues

- 2026-11-26 최신 [피그마 프레임 267:18121](https://www.figma.com/design/YC4MjBP3axouNwYqccBmAA/High5-Team01_Fetch?node-id=267-18121)은 웹 요청에서 403을 반환했다. 로컬 피그마 MCP는 OAuth로 표시됐으나 시작 시 30초 후 시간 초과됐다. 시안은 미확인이다.
- 타입 검사와 diff 검사 통과. 전체 테스트는 28개 중 27개 통과. 기존 `src/features/campus-map/utils/mapCoordinates.test.mjs:40`은 지도 경계 바깥 좌표를 기대하지만 현재 구현은 좌표를 제한한다.

## Next Action

최신 피그마 프레임을 다시 열어 알림 설정 구성을 확인하고, 열람이 어려우면 해당 프레임의 스크린샷을 받아 `NotificationSettingsScreen.tsx`에 반영한다.

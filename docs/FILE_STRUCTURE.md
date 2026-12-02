# 호반우레이더 프론트엔드 파일 구조

2026년 11월 20일 기준으로, Expo Router의 화면 진입점과 기능별 구현을 중심으로 정리했다.

```text
hobanu-radar/
├── src/
│   ├── app/
│   │   ├── _layout.tsx
│   │   ├── (auth)/
│   │   │   ├── _layout.tsx
│   │   │   ├── index.tsx
│   │   │   ├── login.tsx
│   │   │   ├── verify.tsx
│   │   │   └── nickname.tsx
│   │   └── (protected)/
│   │       ├── _layout.tsx
│   │       ├── (tabs)/
│   │       │   ├── _layout.tsx
│   │       │   ├── index.tsx
│   │       │   ├── posts.tsx
│   │       │   ├── chat.tsx
│   │       │   └── mypage.tsx
│   │       ├── posts/
│   │       │   ├── [id].tsx
│   │       │   ├── createPost.tsx
│   │       │   └── match.tsx
│   │       ├── chats/
│   │       │   └── [roomid].tsx
│   │       └── notifications.tsx
│   ├── features/
│   │   ├── auth/
│   │   ├── home/
│   │   ├── campus-map/
│   │   │   ├── components/
│   │   │   ├── data/
│   │   │   ├── hooks/
│   │   │   └── utils/
│   │   ├── posts/
│   │   │   ├── components/
│   │   │   ├── mocks/
│   │   │   ├── screens/
│   │   │   └── types.ts
│   │   ├── matching/
│   │   │   ├── components/
│   │   │   ├── mocks/
│   │   │   ├── screens/
│   │   │   └── utils/
│   │   ├── chat/
│   │   └── mypage/
│   ├── components/
│   │   └── ui/
│   ├── stores/
│   │   ├── isLoggedInStore.ts
│   │   ├── postStore.ts
│   │   ├── notificationStore.ts
│   │   └── messageStore.ts
│   ├── utils/
│   │   ├── dateTime.ts
│   │   └── formatTimeAgo.ts
│   └── assets/
├── docs/
├── app.json
├── package.json
├── package-lock.json
└── tsconfig.json
```

## 주요 디렉터리의 역할

| 경로                        | 역할                                                                                                                                                              |
| --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/app/`                  | 화면 경로를 정의한다. 루트 레이아웃은 인증 상태에 따라 인증 경로와 보호 경로를 제어한다. 보호 경로에는 하단 탭, 게시글 상세·작성·매칭, 채팅방과 알림 화면이 있다. |
| `src/features/`             | 기능별 화면, 입력 컴포넌트, 타입과 로컬 목 데이터를 둔다. 게시글 상세와 채팅방은 동적 경로에서 각각 게시글 ID와 채팅방 ID를 전달받는다.                           |
| `src/components/`           | 아이콘, 사진 첨부, 게시글 유형 탭, 신고 바텀시트 등 여러 화면에서 사용하는 UI를 둔다.                                                                             |
| `src/stores/`               | 인증 상태, 게시글 목록, 알림 읽음 상태와 채팅방 목록을 Zustand로 관리한다.                                                                                        |
| `src/utils/`, `src/assets/` | 날짜·시간 표시 로직과 지도, 이미지, 아이콘, 글꼴을 관리한다.                                                                                                      |
| `docs/`                     | 프로젝트 요구사항, 설계, API 계약 검토와 개발 계획을 문서화한다.                                                                                                  |

홈의 AI 매칭 버튼은 `posts/match.tsx`를 통해 분실·습득 유형별 입력 흐름으로 연결된다. 매칭 화면은 `campus-map`의 지도 선택기와 `posts`의 작성 폼을 재사용한다. 매칭과 등록은 현재 로컬 목으로 동작하며, 공개 게시글의 위치 정보에는 구역만 포함된다.

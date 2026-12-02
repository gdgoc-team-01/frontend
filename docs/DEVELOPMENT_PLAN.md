# FE Milestones — No committed dates

Owner: FE 김근영. Status below is provisional; update as work progresses.

| Phase | Deliverable | Status |
|---|---|---|
| 0 | Expo boots, type/lint checks, Codex setup | In progress |
| 1 | Navigation and reusable UI | In progress |
| 2 | Campus map, zone counts, post list (mocks) | In progress |
| 3 | Lost/found forms, pin, time and image input | In progress |
| 4 | Candidate search, chat/no-match publish flow | In progress |
| 5 | KNU email auth, chat and notifications | In progress |
| 6 | Approved API integration, privacy and device QA | Not started |

**Acceptance:** required fields by type; lost interval vs found point; no public coordinates; draft preserved after no-match; AI never claims ownership; test notifications/chat with agreed BE or labeled mocks.

**Dependencies:** BE auth/API/media/realtime; AI matching and masking contracts; DE vector map, zones and tokens.

**Progress (2026-11-19)**

Local mocks support auth screens, chat and notification navigation, read state, and post search, filtering, and sorting. Home actions pass the lost/found type to the post creation route. The form and the post tab entry remain pending. TypeScript checks pass. API integration and device QA remain pending.

**Progress (2026-11-26)**

The post tab opens a lost/found form. The home matching flow includes time, location, details, mock results, and local registration. The post store supports completion status and counterpart IDs. My Page has recovered and returned item lists and a provisional notification settings screen awaiting Figma review. Posting from the post tab still needs matching and persistence in the local store. API integration and device QA remain pending.

## 채팅 API 체크리스트 (2026-12-01)

- [x] `GET /api/chatrooms` 채팅방 목록과 `GET /api/chatrooms/{roomId}/messages` 메시지 내역을 Expo 화면에 연결. 방과 메시지 캐시는 로그아웃 시 제거.
- [ ] 모바일 로그인 후 실제 사용자 ID를 `senderId`와 비교해 내 메시지와 상대 메시지를 구분하고 실서버 조회를 검증.
- [ ] `POST /api/chatrooms`로 게시글에서 채팅방 열기. 로컬 채팅방과 로컬 메시지 사용처 마이그레이션 후 `messageStore` 정리.
- [ ] `POST /api/chatrooms/{roomId}/messages` 메시지 전송과 채팅 입력창 연결.
- [ ] 채팅 이미지 업로드 `POST /api/chatrooms/{roomId}/images` 및 이미지 조회 `GET /api/chatrooms/{roomId}/images/{imageId}` 연결. 현재 내역의 이미지 메시지는 텍스트로 표시.
- [ ] `PATCH /api/chatrooms/{roomId}/read`에 마지막으로 본 메시지 ID 전달.
- [ ] `GET /api/chatrooms/{roomId}/events` SSE 수신과 재연결 동작 검증.

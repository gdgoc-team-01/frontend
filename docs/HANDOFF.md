# Current Development Handoff

## Current Goal

피그마 기준으로 인증·홈 지도·알림·채팅 UI를 구현하고 있다. 최근 작업은 채팅 목록/채팅방 분리 및 읽음 배지 처리이며, 2026-11-17 현재 사용자가 추가한 Zustand 읽음 상태까지 반영해 인계한다.

## Completed

- 라우팅: `src/app/(auth)/`에 index/login/verify/nickname, `(protected)/`에 탭·게시글·notifications·chats/[roomid].tsx. 방 파라미터 키는 `roomid`, 화면 prop은 `roomId`.
- 인증 UI: `src/features/auth/`에 진입·로그인·인증코드·닉네임 화면과 공통 컴포넌트. Pretendard Regular/Medium/SemiBold 로드. 인증코드는 숫자 최대 6자리, 6자리에서 완료 활성화. 3분 타이머·만료 UI. 인증 화면 ScrollView 제거, KeyboardAvoidingView 유지.
- 홈: 지도 버튼 36, 숫자 12. 약 1.86배 확대, 초기 선택 시트 위 중앙보다 24 아래로 이동. 지도 크기는 시트와 독립; 시트를 위로 올리면 고정, 초기 높이보다 아래로 내리면 중심 이동. 테두리 투명. `zoneMapCamera.ts`와 관련 테스트 참고.
- 알림: 홈 우상단 버튼 항상 표시. `NotificationScreen.tsx`에서 뒤로가기·목 목록·읽음 표시. 제목 1줄/내용 2줄 말줄임표. 알림의 postId로 게시글 상세 이동(sample2/sample4).
- 채팅: `src/features/chat/screen/ChatScreen.tsx`는 목록, `ChatRoomScreen.tsx`는 방. ChatCard·ChatRoomCard·ChatMessageGroup·ChatComposer 구현. 전체/찾아요/주웠어요 필터, 배지, 날짜/시간·연속 메시지 묶기, 입력/더보기 UI. 원본 에셋은 `src/assets/chat/`.
- 최신 사용자 변경: 목록은 `src/stores/messageStore.ts`의 `useChatStore`를 읽고 `openChatRoom`에서 `markAsRead(roomId)` 후 이동한다. 이전 useState 구현으로 되돌리지 말 것.
- .gitignore에 환경변수(예제 제외), 캐시·로그·테스트 결과·로컬 임시 파일 제외 규칙 추가.

## Decisions

- Figma: https://www.figma.com/design/YC4MjBP3axouNwYqccBmAA/High5-Team01_Fetch ; Feedback 페이지 261:9782. 채팅 목록 267:18080, 방 입력 전/후 267:17884/267:17852.
- 새 화면 내부 padding/margin은 고정값 사용. inset으로 변동 패딩 계산하지 않는다. SafeAreaView 유지. 사용자 스타일 수정이 잦으므로 대상 파일을 다시 읽고 보존한다.
- 채팅 목록과 방의 이름/책임을 유지한다. 채팅 types 및 mocks는 FE UI 모델이며 확정 BE 계약이 아니다.
- 실제 메시지 전송·사진 첨부·신고·인증/메일 API는 미연결. 전송 실패 시 작성 내용 보존.

## Remaining

1. `NicknameScreen.tsx`의 존재하지 않는 `mockUser` import 정리.
2. Zustand 읽음 처리의 복귀/필터 전환 동작을 기기에서 확인. 현재 스토어는 메모리 상태라 재시작 시 초기화되며 원본 mockChatRooms는 바뀌지 않는다.
3. ChatRoomScreen은 아직 mockChatRooms/mockMessages를 직접 읽는다. 목록 스토어와의 상태 공유, 메시지/읽음 API·영속성은 별도 작업이다. messageStore에 채팅 타입이 중복 선언되어 있음.
4. 채팅 목 postId(post-1/post-2)는 게시글 목(sample*)과 불일치하여 물품 상세가 없을 수 있다.
5. 실제 인증·데이터 연결, 기기 QA. 안드로이드 시스템 바 숨김 요청은 중단되어 미구현.

## Issues

- 인계 시 `npx tsc --noEmit` 실패: NicknameScreen.tsx:7, mocks/auth.ts에 mockUser export 없음(현재 빈 파일).
- 사용자 테스트용 인증 스토어는 `status: true, user: null`. 임의로 인증 정책을 바꾸지 말 것.
- app.json 스플래시 image는 SVG; PNG 전환 및 네이티브 빌드 확인 필요.
- 집중 테스트: chatPresentation 6 + zoneMapCamera 9 + verificationTime 3 = 18개 통과. diff 검사 통과. 웹 export는 각 구현 직후 통과했지만 이후 사용자 변경 전체/실기기/lint는 미검증.
- 변경·미추적 파일 다수. README 변경도 사용자 작업이므로 보존. 커밋/푸시하지 않았다.

## Next Action

새 대화에서 $resume-work 후 NicknameScreen.tsx와 빈 mocks/auth.ts를 확인하고 mockUser 타입 오류부터 해결한다.

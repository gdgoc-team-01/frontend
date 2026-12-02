# 1. 공통 데이터 타입

## 1.1 ZoneLabel

**설명:** 게시글의 분실·습득 장소를 나타내는 구역 타입

| 항목 | 내용 |
| --- | --- |
| 타입명 | `ZoneLabel` |
| 데이터 타입 | `string` |

> 
> 
> 
> ```
> ZoneLabel = "zone1" | "zone2" | "zone3" | "zone4" | "zone5";
> ```
> 

### 1.2 PostKind

**설명:** 게시글의 종류를 나타내는 타입

| 값 | 설명 |
| --- | --- |
| `lost` | 분실 게시글 |
| `found` | 습득 게시글 |

```
type PostKind = "lost" | "found";
```

## 1.2.1 PostStatus (추가 제안)

**설명:** 게시글의 진행 상태를 나타내는 타입

| 값 | 설명 |
| --- | --- |
| `incomplete` | 분실물 탐색 또는 주인 찾기 진행 중 |
| `completed` | 분실물을 찾았거나 습득물을 주인에게 돌려준 상태 |

```ts
type PostStatus = "incomplete" | "completed";
```

현재 앱은 이 값을 로컬 게시글 상태에 사용한다. 서버의 상태 필드와 응답 전달 방식은 백엔드와 협의한다.

## 1.3 PublicPostBase

**설명:** 공개 게시글 화면에서 공통으로 사용하는 데이터

| 필드명 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `id` | string | O | 게시글 고유 ID |
| `title` | string | O | 게시글 제목 |
| `zoneLabel` | ZoneLabel | O | 게시글 구역 |
| `createdAt` | string | X | 게시글 작성 시간 (UTC ISO 8601) |

```
type PublicPostBase = {
  id: string;
  title: string;
  zoneLabel: ZoneLabel;
  createdAt?: string;
};
```

공개 게시글에는 구역만 포함한다. 정확한 핀 위치, 원본 사진, 완료 상대방 ID는 별도로 관리한다.

## 1.4 LostPost

**설명:** 분실 게시글 데이터

PublicPostBase의 모든 필드를 포함한다.

| 필드명 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `kind` | `"lost"` | O | 분실 게시글 |
| `description` | string | O | 분실물 설명 |
| `imageUrl` | string | X | 공개용 분실 사진 URL. 등록한 사진이 없으면 생략 |
| `time.lastSeenAt` | string | O | 마지막으로 물건을 확인한 시간 |
| `time.noticedMissingAt` | string | O | 분실 사실을 인지한 시간 |

```
type LostPost = PublicPostBase & {
  kind: "lost";
  description: string;
  imageUrl?: string;
  time: {
    lastSeenAt: string;
    noticedMissingAt: string;
  };
};
```

## 1.5 FoundPost

**설명:** 습득 게시글 데이터

PublicPostBase의 모든 필드를 포함한다.

| 필드명 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `kind` | `"found"` | O | 습득 게시글 |
| `description` | string | X | 습득물 설명 |
| `imageUrl` | string | O | 공개용 습득 사진 URL. 민감 정보가 있으면 마스킹된 사진 제공 |
| `time.foundAt` | string | O | 물건을 습득한 시간 |

```
type FoundPost = PublicPostBase & {
  kind: "found";
  description?: string;
  imageUrl: string;
  time: {
    foundAt: string;
  };
};
```

## 1.6 ChatRoom

**설명:** 채팅방 목록에서 사용하는 채팅방 요약 정보

| 필드명 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `id` | string | O | 채팅방 고유 ID |
| `postId` | string | O | 연결된 게시글 ID |
| `postKind` | PostKind | O | 연결된 게시글 종류 |
| `participantName` | string | O | 상대방 사용자 이름 |
| `postTitle` | string | O | 연결된 게시글 제목 |
| `lastMessage` | string | O | 마지막 메시지 |
| `updatedAt` | string | O | 채팅방 마지막 갱신 시간 |
| `unreadCount` | number | O | 읽지 않은 메시지 수 |

```
export type ChatRoom = {
  id: string;
  postId: string;
  postKind: PostKind;
  participantName: string;
  postTitle: string;
  lastMessage: string;
  updatedAt: string;
  unreadCount: number;
};
```

**참고:** `postTitle`, `postKind`는 `postId`를 통해 조회할 수 있지만, 채팅방 목록 화면에서 추가 API 요청 없이 사용할 수 있도록 응답에 포함하는 것을 요청한다.

## 1.7 ChatMessage

**설명:** 채팅방에서 주고받는 개별 메시지

| 필드명 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `id` | string | O | 메시지 고유 ID |
| `roomId` | string | O | 소속 채팅방 ID |
| `senderId` | string | O | 메시지 발신자 ID |
| `content` | string | O | 메시지 내용 |
| `createdAt` | string | O | 메시지 생성 시간 |

```
export type ChatMessage = {
  id: string;
  roomId: string;
  senderId: string;
  content: string;
  createdAt: string;
};
```

## 1.8 MessageType

**설명:** 채팅 전송에서 협의할 메시지 유형. 현재 `ChatMessage` 화면 모델은 메시지 본문을 `content`에 담는다.

| 값 | 설명 |
| --- | --- |
| `string` | 문자 메시지 |
| `image` | 사진 메시지 |
| `both` | 문자+사진 메시지 |

```
type MessageType = "string" | "image" | "both";
```

## 1.9 MatchingDraft

**설명:** AI 매칭 화면에서 단계별로 입력한 초안. 정확한 핀 위치와 원본 사진은 현재 앱의 메모리에서 관리한다.

| 필드명 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `first` | DateTimeInput | O | 분실 구간 시작 또는 습득 시각. 날짜와 시각은 입력 중 생략 가능 |
| `last` | DateTimeInput | O | 분실 구간 끝. 습득에서는 사용하지 않음 |
| `place` | object | X | 지도에서 선택한 좌표, 선택적 위치명, 공개용 구역 |
| `details` | PostCreateDraft | O | 제목, 설명, 첨부 사진을 담는 폼 데이터 |

```ts
type MatchingDraft = Readonly<{
  first: Readonly<DateTimeInput>;
  last: Readonly<DateTimeInput>;
  place?: Readonly<{ point: Readonly<MapPoint>; name?: string; zone: ZoneLabel }>;
  details: Readonly<PostCreateDraft>;
}>;
```

`DateTimeInput`은 날짜와 시각을 각각 입력받는 기존 유틸리티 타입이다. `MapPoint`는 지도 좌표, `PostCreateDraft`는 제목·설명과 이미지 선택 결과를 담는 기존 폼 타입이다. 서버 전송 필드는 8.1절에서 정의한다.

## 1.10 MatchingAttempt

**설명:** 앱에서 계정별로 관리하는 AI 매칭 시도와 결과. 새로 매칭하면 같은 시도 ID의 결과를 갱신한다.

| 필드명 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `id` | string | O | 앱에서 부여한 시도 ID |
| `kind` | PostKind | O | 사용자가 작성 중인 게시글의 종류 |
| `createdAt` | string | O | 시도를 시작한 시각 |
| `updatedAt` | string | O | 시도를 마지막으로 수정한 시각 |
| `draft` | MatchingDraft | O | 다시 열 때 표시할 입력값 |
| `status` | `"in-progress"` 또는 `"completed"` | O | 초안 편집 중 또는 결과 저장 완료 |
| `step` | string | 편집 중 필수 | 초안의 입력 단계 |
| `matchedAt` | string | 결과 저장 완료 시 필수 | 마지막으로 매칭을 실행한 시각 |
| `candidatePostIds` | readonly string[] | 결과 저장 완료 시 필수 | 매칭 후보 게시글 ID. 후보가 없으면 빈 배열 |
| `publishedPostId` | string | X | 매칭 뒤 발행된 게시글 ID |

```ts
type MatchingAttempt = Readonly<{
  id: string;
  kind: PostKind;
  createdAt: string;
  updatedAt: string;
  draft: MatchingDraft;
} & (
  | { status: "in-progress"; step: "time" | "location" | "map" | "details" }
  | {
      status: "completed";
      matchedAt: string;
      candidatePostIds: readonly string[];
      publishedPostId?: string;
    }
)>;
```

시각 필드는 UTC ISO 8601 문자열이다. 서버 연동 시 앱 시도 ID와 서버 시도 ID의 대응을 협의한다.

## 1.11 PostCompletion

**설명:** 게시글 종류에 따라 인계 상대방의 ID를 지정하는 완료 처리 데이터.

| 필드명 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `kind` | PostKind | O | 완료 처리할 게시글의 종류 |
| `finderId` | string | 분실일 때 필수 | 물건을 찾아준 사용자 ID |
| `ownerId` | string | 습득일 때 필수 | 물건을 돌려받은 사용자 ID |

```ts
type PostCompletion =
  | { kind: "lost"; finderId: string; ownerId?: never }
  | { kind: "found"; ownerId: string; finderId?: never };
```

## 1.12 AccountInfo

**설명:** 마이페이지 계정 모델에서 사용하는 필드. 아래 정의는 비밀번호를 제외한 문서용 형태이며, 서버 응답은 5.4절과 9장을 따른다.

| 필드명 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `userId` | string | O | 앱에서 사용하는 계정 ID |
| `email` | string | O | 계정 이메일 |
| `nickname` | string | O | 표시 닉네임 |
| `interestingPosts` | string[] 또는 null | O | 관심 게시글 ID 목록 |
| `myPosts` | string[] 또는 null | O | 작성한 게시글 ID 목록 |
| `recentPosts` | string[] 또는 null | O | 최근 본 게시글 ID 목록 |
| `recoveredPostIds` | readonly string[] | X | 되찾은 물건의 게시글 ID 목록 |
| `returnedPostIds` | readonly string[] | X | 돌려준 물건의 게시글 ID 목록 |

```ts
type AccountInfo = {
  userId: string;
  email: string;
  nickname: string;
  interestingPosts: string[] | null;
  myPosts: string[] | null;
  recentPosts: string[] | null;
  recoveredPostIds?: readonly string[];
  returnedPostIds?: readonly string[];
};
```

## 1.13 NotificationState

**설명:** 마이페이지에서 사용자가 선택한 알림 설정 값.

| 필드명 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `chatNotification` | boolean | O | 채팅 알림 사용 여부 |
| `matchingNotification` | boolean | O | 매칭 알림 사용 여부 |
| `pushNotification` | boolean | O | 앱의 푸시 알림 설정값 |

```ts
type NotificationState = {
  chatNotification: boolean;
  matchingNotification: boolean;
  pushNotification: boolean;
};
```

기기 OS의 알림 권한은 앱 설정값과 별도로 관리된다.

## 1.14 NotificationListItem

**설명:** 앱 알림 목록의 항목. 현재 화면은 목 데이터를 사용하며, 서버 연동 시 9.5절의 응답으로 받는다.

| 필드명 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `id` | string | O | 알림 ID |
| `postId` | string | O | 알림과 연결된 게시글 ID |
| `title` | string | O | 알림 제목 |
| `description` | string | O | 알림 설명 |
| `createdAt` | string | O | 알림 생성 시각 (UTC ISO 8601) |
| `read` | boolean | O | 읽음 여부 |

```ts
type NotificationListItem = {
  id: string;
  postId: string;
  title: string;
  description: string;
  createdAt: string;
  read: boolean;
};
```

---

# 2. API 목록

| 기능 | Method | Endpoint | 인증 |
| --- | --- | --- | --- |
| 회원가입 | POST | `/api/auth/signup` | 불필요 |
| 로그인 | POST | `/api/auth/login` | 불필요 |
| 로그아웃 | POST | `/api/auth/logout` | 필수 |
| 내 정보 조회 | GET | `/api/auth/me` | 필수 |
| 이메일 인증번호 발송 | POST | `/api/auth/email/send` | 불필요 |
| 이메일 인증번호 확인 | POST | `/api/auth/email/verify` | 불필요 |
| 게시글 목록 조회 | GET | `/api/posts` | 협의 필요 |
| 게시글 상세 조회 | GET | `/api/posts/{postId}` | 협의 필요 |
| 게시글 작성 | POST | `/api/posts` | 필수 |
| 게시글 수정 | PATCH | `/api/posts/{postId}` | 필수 |
| 게시글 완료 처리 | PATCH | `/api/posts/{postId}/complete` | 필수 |
| 게시글 삭제 (협의용 제안) | DELETE | `/api/posts/{postId}` | 필수 |
| 게시글 사진 업로드 (협의용 제안) | POST | `/api/posts/images` | 필수 |
| 내 채팅방 목록 조회 | GET | `/api/chatrooms` | 필수 |
| 채팅 메시지 조회 | GET | `/api/chatrooms/{roomId}/messages` | 필수 |
| 채팅방 생성 | POST | `/api/chatrooms` | 필수 |
| 채팅 이미지 업로드 | POST | `/api/chatrooms/{roomId}/images` | 필수 |
| 채팅 메시지 전송 | POST | `/api/chatrooms/{roomId}/messages` | 필수 |
| 채팅방 읽음 처리 | PATCH | `/api/chatrooms/{roomId}/read` | 필수 |
| AI 매칭 실행 및 결과 조회 (협의용 제안) | POST | `/api/matching/attempts` | 필수 |
| AI 매칭 재실행 (협의용 제안) | POST | `/api/matching/attempts/{attemptId}/refresh` | 필수 |
| 내 AI 매칭 이력 조회 (협의용 제안) | GET | `/api/matching/attempts` | 필수 |
| 내 게시글 모음 조회 (협의용 제안) | GET | `/api/me/posts` | 필수 |
| 내 닉네임 수정 (협의용 제안) | PATCH | `/api/me/profile` | 필수 |
| 내 알림 설정 조회 (협의용 제안) | GET | `/api/me/notification-settings` | 필수 |
| 내 알림 설정 수정 (협의용 제안) | PATCH | `/api/me/notification-settings` | 필수 |
| 내 알림 목록 조회 (협의용 제안) | GET | `/api/me/notifications` | 필수 |
| 내 알림 읽음 처리 (협의용 제안) | PATCH | `/api/me/notifications/{notificationId}/read` | 필수 |

모든 엔드포인트는 제안이며, 백엔드팀과 협의 후 확정한다. 현재 앱은 로컬 목 데이터로 화면과 상태를 검증하는 단계다.

---

# 3. 게시글 API

## 3.1 게시글 목록 조회

**GET `/api/posts`**

### 설명

분실·습득 게시글 목록을 조회한다.

### Request Query Parameters (제안)

| 이름 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `kind` | PostKind | X | 게시글 종류별 필터 |
| `zoneLabel` | ZoneLabel | X | 구역별 필터 |
| `sort` | string | X | 정렬 기준 |
| `status` | PostStatus | X | 상태별 서버 필터 제안. 값은 `incomplete` 또는 `completed` |

### Request 예시

```
GET /api/posts?kind=lost&sort=newest
```

### Response

**200 OK**

**제안 타입:** `PublicPost[]`

```
[
  {
    "id": "post-1",
    "title": "에어팟 분실",
    "zoneLabel": "zone1",
    "createdAt": "2026-11-19T05:30:00Z",
    "kind": "lost",
    "description": "IT대학에서 에어팟을 분실했습니다.",
    "time": {
      "lastSeenAt": "2026-11-19T03:00:00Z",
      "noticedMissingAt": "2026-11-19T04:00:00Z"
    }
  },
  {
    "id": "post-2",
    "title": "지갑 습득",
    "zoneLabel": "zone2",
    "createdAt": "2026-11-19T06:00:00Z",
    "kind": "found",
    "imageUrl": "https://media.example.com/posts/photo-2.jpg",
    "time": {
      "foundAt": "2026-11-19T05:00:00Z"
    }
  }
]
```

> `zoneLabel` 허용 값은 1.1을 참고한다. 상태 필터의 서버 지원 여부, 페이지네이션, 응답 래핑 구조는 협의한다.
> 

## 3.2 게시글 상세 조회

**GET `/api/posts/{postId}`**

### 설명

특정 게시글의 상세 정보를 조회한다. 사진을 등록한 분실글과 모든 습득글은 공개용 `imageUrl`을 반환한다.

### Path Parameters

| 이름 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `postId` | string | O | 조회할 게시글 ID |

### Request 예시

```
GET /api/posts/post-1
```

### Response

**200 OK**

**제안 타입:** `PublicPost`

```
{
  "id": "post-1",
  "title": "에어팟 분실",
  "zoneLabel": "zone1",
  "createdAt": "2026-11-19T05:30:00Z",
  "kind": "lost",
  "description": "IT대학에서 에어팟을 분실했습니다.",
  "time": {
    "lastSeenAt": "2026-11-19T03:00:00Z",
    "noticedMissingAt": "2026-11-19T04:00:00Z"
  }
}
```

## 3.3 게시글 작성

**POST `/api/posts`**

### 설명

로그인한 사용자가 분실·습득 게시글을 작성한다.

### 인증

세션 인증 필수

### Request

**Content-Type:** `application/json` (제안)

| 필드명 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `kind` | PostKind | O | 게시글 종류 |
| `title` | string | O | 분실은 사용자 입력 필수. 앱의 AI 매칭 화면에서는 습득 제목을 비우면 `습득물`을 전송값으로 사용 |
| `zoneLabel` | ZoneLabel | O | 공개용 게시글 구역 |
| `description` | string | 종류별 상이 | 분실은 필수, 습득은 선택 |
| `time` | object | O | 분실은 `lastSeenAt`과 `noticedMissingAt`, 습득은 `foundAt` |
| `imageUrl` | string | 종류별 상이 | 3.7에서 발급받은 업로드 URL. 분실은 선택, 습득은 필수 |

### Request 예시

```json
{
  "kind": "found",
  "title": "지갑 습득",
  "zoneLabel": "zone2",
  "time": { "foundAt": "2026-11-19T05:00:00Z" },
  "imageUrl": "https://api.example.com/media/post-uploads/upload-2"
}
```

서버는 URL이 로그인한 사용자의 유효한 게시글 사진 업로드인지 확인한다. 습득 게시글에서 URL을 생략하면 `400 Bad Request`를 반환한다.

### Response

**201 Created**

서버가 `id`와 `createdAt`을 부여하고, 공개 가능한 `imageUrl`을 포함한 `PublicPost`를 반환한다. 습득 사진에 민감 정보가 있으면 공개 전에 마스킹한다.

---

## 3.4 게시글 수정

**PATCH `/api/posts/{postId}`**

### 설명

게시글 작성자가 기존 분실·습득 게시글의 내용을 수정한다. 현재 앱에서는 제목, 설명, 첨부 사진을 로컬에서 수정한다. 서버에는 변경할 필드만 보내는 부분 수정 API를 제안한다.

### 기본 정보

| 항목 | 내용 |
| --- | --- |
| 기능 | 게시글 내용 수정 |
| Method | `PATCH` |
| Endpoint | `/api/posts/{postId}` |
| 인증 | 필수 (세션 인증) |
| Content-Type | `application/json` |
| Request DTO | `UpdatePostRequest` (제안) |
| Response DTO | `PublicPost` (제안) |
| 성공 코드 | `200 OK` |

### Path Parameters

| 이름 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `postId` | string | O | 수정할 게시글 ID |

### Request Body

| 필드명 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `title` | string | X | 수정할 제목 |
| `description` | string | X | 수정할 설명 (분실 게시글은 빈 값 불가) |
| `imageUrl` | string 또는 null | X | 교체할 때는 3.7에서 발급받은 URL. 분실은 `null`로 사진을 삭제할 수 있고, 습득은 `null` 불가. 생략 시 기존 사진 유지 |

**Request 예시**

```json
{
  "title": "에어팟 분실 (검정색 케이스)",
  "description": "IT대학 2호관 근처에서 분실했습니다."
}
```

### Response

**200 OK** — 수정된 `PublicPost` 반환 (제안)

### 비고

- 세션에서 로그인 사용자를 확인하고 게시글 작성자와 일치하는지 검증한다.
- `id`, `createdAt`, `status`, `completedAt`은 일반 수정 요청으로 변경할 수 없다.
- `kind` 변경은 허용하지 않는 것으로 제안한다. 변경이 필요하면 별도 정책 협의.
- 사진 교체 시 업로드 소유권 검증과 공개 전 마스킹 기준은 작성과 동일하다.
- 구역·시각 수정 지원 범위와 요청 형식은 별도 협의한다.
- 완료된 게시글의 수정 허용 여부는 백엔드와 협의한다.

## 3.5 게시글 완료 처리

**PATCH `/api/posts/{postId}/complete`**

### 설명

분실 게시글은 물건을 찾았을 때, 습득 게시글은 주인에게 물건을 돌려줬을 때 완료 상태로 변경한다. 게시글은 삭제하지 않고 기록을 유지한다.

### 기본 정보

| 항목 | 내용 |
| --- | --- |
| 기능 | 게시글 완료 처리 |
| Method | `PATCH` |
| Endpoint | `/api/posts/{postId}/complete` |
| 인증 | 필수 (세션 인증) |
| Request Body | 게시글 유형과 인계 상대방 ID (제안) |
| Response DTO | 없음 |
| 성공 코드 | `204 No Content` (제안) |

### Path Parameters

| 이름 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `postId` | string | O | 완료 처리할 게시글 ID |

### Request Body

| 필드명 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `kind` | PostKind | O | 게시글 유형. 서버가 저장된 유형과 일치하는지 확인 |
| `finderId` | string | 분실일 때 | 분실물을 찾아준 사용자 ID |
| `ownerId` | string | 습득일 때 | 습득물을 돌려받은 사용자 ID |

### Request 예시

```http
PATCH /api/posts/post-1/complete
Content-Type: application/json

{
  "kind": "lost",
  "finderId": "user-2"
}
```

### Response

**204 No Content**

### 비고

- 완료 처리 권한은 게시글 작성자에게만 부여하는 것으로 제안한다.
- 현재 앱은 게시글 유형에 해당하는 상대방 ID와 `completed` 상태를 로컬에서 저장한다.
- API 연동 시에는 세션에서 처리 주체를 확인한다. 상대방 ID 및 완료 시각의 검증·저장 방식과 공개 범위는 백엔드와 협의한다.
- 이미 완료된 게시글에 대한 중복 요청은 동일 결과를 반환하도록 처리하는 방식(멱등성)을 권장한다.
- 완료 게시글의 목록 노출, 채팅 지속 가능 여부, 완료 취소 기능은 협의가 필요하다.
- `403 Forbidden`: 작성자가 아닌 사용자 / `404 Not Found`: 게시글 없음.

---

## 3.6 게시글 삭제 (협의용 제안)

`DELETE /api/posts/{postId}`

### 설명

작성자가 자신의 게시글을 삭제한다. 세션 인증이 필요하고 서버에서 작성자 권한을 확인한다.

### Path Parameters

| 필드명 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `postId` | string | O | 삭제할 게시글 ID |

### Request

요청 본문 없음.

### Response

**204 No Content**

### 비고

- 삭제된 글의 채팅방, 매칭 후보, 관심 목록, 첨부 이미지 처리와 반복 삭제 시 응답은 백엔드와 협의한다.

---

## 3.7 게시글 사진 업로드 (협의용 제안)

`POST /api/posts/images`

### 설명

게시글 작성 또는 사진 교체 전에 파일을 업로드하고, 이후 요청에서 사용할 URL을 받는다. 세션 인증이 필요하다.

### Request Body

**Content-Type:** `multipart/form-data`

| 필드명 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `image` | file | O | 업로드할 게시글 사진 파일 |

### Response

**201 Created**

```json
{
  "imageUrl": "https://api.example.com/media/post-uploads/upload-2"
}
```

### 비고

- 업로드 응답의 URL은 작성·수정 요청에서 쓰는 비공개 참조다. 게시글 조회에는 공개 가능한 사진 URL을 반환한다.
- 허용 파일 형식·크기, 미사용 업로드의 만료와 삭제 정책은 백엔드와 협의한다.

---

# 4. 채팅 API

## 4.1 내 채팅방 목록 조회

**GET `/api/chatrooms`**

### 설명

현재 로그인한 사용자가 참여 중인 채팅방 목록을 조회한다.

### 인증

세션 인증 필수

### Request

별도의 Request Body 및 사용자 ID 불필요.

서버는 세션을 통해 로그인한 사용자를 식별한다.

### Response

**200 OK**

**제안 타입:** `ChatRoom[]`

```
[
  {
    "id": "room-1",
    "postId": "post-1",
    "postKind": "lost",
    "participantName": "경북대 학생",
    "postTitle": "에어팟 분실",
    "lastMessage": "혹시 어디에서 발견하셨나요?",
    "updatedAt": "2026-11-19T10:30:00Z",
    "unreadCount": 2
  }
]
```

### 비고

- 로그인한 사용자의 채팅방만 반환한다.
- 메시지 전체가 아닌 마지막 메시지 요약만 포함한다.

## 4.2 채팅 메시지 목록 조회

**GET `/api/chatrooms/{roomId}/messages`**

### 설명

특정 채팅방의 메시지 목록을 조회한다.

### 인증

세션 인증 필수

서버는 로그인한 사용자가 해당 채팅방의 참여자인지 확인해야 한다.

### Path Parameters

| 이름 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `roomId` | string | O | 채팅방 ID |

### Request 예시

```
GET /api/chatrooms/room-1/messages
```

### Response

**200 OK**

**제안 타입:** `ChatMessage[]`

```
[
  {
    "id": "msg-1",
    "roomId": "room-1",
    "senderId": "user-1",
    "content": "안녕하세요!",
    "createdAt": "2026-11-19T10:30:00Z"
  },
  {
    "id": "msg-2",
    "roomId": "room-1",
    "senderId": "user-2",
    "content": "네, 안녕하세요!",
    "createdAt": "2026-11-19T10:31:00Z"
  }
]
```

### 페이지네이션 (추후 협의)

메시지가 많아지는 상황을 고려해 커서 기반 페이지네이션 적용을 검토한다.

예시:

```
GET /api/chatrooms/room-1/messages?limit=30
```

## 4.3 채팅방 생성

**POST `/api/chatrooms`**

### 설명

특정 게시글과 관련된 채팅방을 생성한다.

### 인증

세션 인증 필수

### Request 예시 (제안)

```
{
  "postId": "post-1"
}
```

### Response

**201 Created (제안)**

**제안 타입:** `ChatRoom`

### 협의 사항

- 게시글 작성자와 채팅 요청자 간 채팅방 생성 방식
- 동일 사용자·게시글 조합의 중복 채팅방 처리
- 기존 채팅방이 있을 경우 반환 방식
- 게시글 작성자 본인의 채팅 요청 제한 여부

## 4.4 채팅 이미지 업로드

**POST** **`/api/chatrooms/{roomId}/images`**

### 설명

채팅방에 전송할 이미지를 서버에 업로드하는 방안을 제안한다. 현재 앱에서는 사진 선택과 미리보기를 지원한다.

### 인증

세션 인증 필수

### Content-Type

**`multipart/form-data`**

### Request Body

| 필드명 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `image` | File | O | 업로드할 이미지 파일 |

### Response Body

| 필드명 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `imageUrl` | string | O | 서버에 업로드된 이미지의 URL |

## 4.5 채팅 메시지 전송

**POST `/api/chatrooms/{roomId}/messages`**

### 설명

특정 채팅방에 메시지를 전송한다.

### 인증

세션 인증 필수

### Request Body

| 필드명 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `messageType` | `MessageType` | 협의 필요 | 사진 전송까지 지원할 때 사용할 메시지 유형 제안 |
| `content` | string | 문자 전송 시 O | 전송할 메시지 본문 |
| `imageUrl` | string | 타입에 따라 | 전송할 이미지 URL |

```
{
  "content": "안녕하세요!"
}
```

### Response

**201 Created (제안)**

**제안 타입:** `ChatMessage`

```
{
  "id": "msg-3",
  "roomId": "room-1",
  "senderId": "user-1",
  "content": "안녕하세요!",
  "createdAt": "2026-11-19T10:35:00Z"
}
```

### 비고

- 현재 채팅 작성 화면에서는 본문이 있어야 전송 버튼을 누를 수 있다. 서버 전송과 사진 전송 방식은 협의한다.
- `senderId`는 세션에서 식별한다.
- `id`, `createdAt`은 서버에서 생성한다.
- 실시간 메시지 전송을 WebSocket으로 구현할 경우 별도 이벤트 명세로 대체할 수 있다.

## 4.6 채팅방 읽음 처리

**PATCH `/api/chatrooms/{roomId}/read`**

### 설명

로그인한 사용자가 특정 채팅방의 메시지를 읽음 처리한다.

### 인증

세션 인증 필수

### Path Parameters

| 이름 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `roomId` | string | O | 채팅방 ID |

### Response

**200 OK (제안)**

```
{
  "roomId": "room-1",
  "unreadCount": 0
}
```

---

# 5. 인증(Auth) API

**기준:** 서버 세션 인증 및 경북대 이메일 인증을 사용하는 회원가입 방식 (제안)

## 5.1 회원가입

**POST `/api/auth/signup`**

### 설명

학교 이메일 인증을 완료한 신규 사용자를 등록한다.

### 기본 정보

| 항목 | 내용 |
| --- | --- |
| 인증 | 불필요 |
| Content-Type | `application/json` |
| Request DTO | `SignupRequest` |
| Response DTO | `SignupResponse` |
| 성공 코드 | `201 Created` (제안) |

### Request Body

| 필드명 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `email` | string | O | 경북대 이메일 |
| `password` | string | O | 비밀번호 |
| `nickname` | string | O | 사용자 닉네임 |
| `verificationToken` | string | O | 이메일 인증 완료 증명 토큰 |

```json
{
  "email": "student@knu.ac.kr",
  "password": "examplePassword123!",
  "nickname": "넛츠",
  "verificationToken": "verified-token-example"
}
```

### Response Body

| 필드명 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `id` | string | O | 사용자 고유 ID |
| `email` | string | O | 사용자 이메일 |
| `nickname` | string | O | 사용자 닉네임 |
| `createdAt` | string | O | 회원가입 일시 |

```json
{
  "id": "user-1",
  "email": "student@knu.ac.kr",
  "nickname": "넛츠",
  "createdAt": "2026-11-19T12:00:00Z"
}
```

### 비고

- 인증 토큰과 가입 이메일의 일치 여부 및 유효기간을 서버에서 검증한다.
- 이메일 중복 여부를 확인하고 비밀번호는 안전하게 해싱하여 저장한다.
- 회원가입 후 자동 로그인 여부는 협의한다.

## 5.2 로그인

**POST `/api/auth/login`**

### 설명

이메일과 비밀번호를 검증하고 로그인 세션을 생성한다.

### 기본 정보

| 항목 | 내용 |
| --- | --- |
| 인증 | 불필요 |
| Content-Type | `application/json` |
| Request DTO | `LoginRequest` |
| Response DTO | `LoginResponse` |
| 성공 코드 | `200 OK` |

### Request Body

| 필드명 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `email` | string | O | 사용자 이메일 |
| `password` | string | O | 비밀번호 |

```json
{
  "email": "student@knu.ac.kr",
  "password": "examplePassword123!"
}
```

### Response Body

| 필드명 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `id` | string | O | 사용자 고유 ID |
| `email` | string | O | 사용자 이메일 |
| `nickname` | string | O | 사용자 닉네임 |

```json
{
  "id": "user-1",
  "email": "student@knu.ac.kr",
  "nickname": "넛츠"
}
```

### Response Header (예시)

```http
Set-Cookie: SESSION=abc123; HttpOnly; Secure; SameSite=Lax; Path=/
```

### 비고

- 로그인 성공 시 서버가 세션을 생성하고 세션 쿠키를 발급한다.
- 프론트엔드는 사용자 정보 및 인증 상태를 관리하며 비밀번호나 세션 ID를 Zustand에 저장하지 않는다.
- 실제 쿠키 이름, 속성, Expo에서의 쿠키 저장·재전송 방식은 협의한다.

## 5.3 로그아웃

**POST `/api/auth/logout`**

### 설명

현재 로그인 세션을 종료한다.

### 기본 정보

| 항목 | 내용 |
| --- | --- |
| 인증 | 필수 (세션 인증) |
| Request Body | 없음 |
| Response Body | 없음 |
| 성공 코드 | `204 No Content` (제안) |

### 비고

- 서버에서 세션을 무효화하고 쿠키를 만료 처리한다.
- 프론트엔드에서 사용자 정보 및 로그인 상태를 초기화한다.

## 5.4 내 정보 조회

**GET `/api/auth/me`**

### 설명

현재 로그인한 사용자의 정보를 조회한다. 앱 시작 시 로그인 상태 확인에 사용한다.

### 기본 정보

| 항목 | 내용 |
| --- | --- |
| 인증 | 필수 (세션 인증) |
| Request Body | 없음 |
| Response DTO | `UserResponse` |
| 성공 코드 | `200 OK` |

### Response Body

| 필드명 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `id` | string | O | 사용자 고유 ID |
| `email` | string | O | 사용자 이메일 |
| `nickname` | string | O | 사용자 닉네임 |

```json
{
  "id": "user-1",
  "email": "student@knu.ac.kr",
  "nickname": "넛츠"
}
```

### 비고

- 서버는 세션으로 사용자를 식별한다.
- 현재 마이페이지의 로컬 데이터는 사용자 ID를 `userId`에 저장한다. 응답의 `id`와 로컬 `userId`를 연결하는 방식은 연동 시 확인한다.
- 세션이 없거나 만료되었다면 `401 Unauthorized`를 반환한다.

## 5.5 이메일 인증번호 발송

**POST `/api/auth/email/send`**

### 설명

회원가입에 사용할 학교 이메일로 인증번호를 발송한다.

### 기본 정보

| 항목 | 내용 |
| --- | --- |
| 인증 | 불필요 |
| Content-Type | `application/json` |
| Request DTO | `EmailSendRequest` |
| Response Body | 없음 (제안) |
| 성공 코드 | `200 OK` (제안) |

### Request Body

| 필드명 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `email` | string | O | 인증할 학교 이메일 |

```json
{
  "email": "student@knu.ac.kr"
}
```

### 비고

- 허용된 경북대 이메일 도메인인지 확인한다.
- 인증번호 유효기간 및 발송·재발송 횟수 제한이 필요하다.

## 5.6 이메일 인증번호 확인

**POST `/api/auth/email/verify`**

### 설명

사용자가 입력한 인증번호를 확인하고 회원가입용 인증 증명 토큰을 발급한다.

### 기본 정보

| 항목 | 내용 |
| --- | --- |
| 인증 | 불필요 |
| Content-Type | `application/json` |
| Request DTO | `EmailVerifyRequest` |
| Response DTO | `EmailVerifyResponse` |
| 성공 코드 | `200 OK` (제안) |

### Request Body

| 필드명 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `email` | string | O | 인증할 이메일 |
| `code` | string | O | 이메일 인증번호 |

```json
{
  "email": "student@knu.ac.kr",
  "code": "123456"
}
```

### Response Body

| 필드명 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `verified` | boolean | O | 이메일 인증 성공 여부 |
| `verificationToken` | string | O | 회원가입용 일회성 인증 증명 토큰 |

```json
{
  "verified": true,
  "verificationToken": "verified-token-example"
}
```

### 비고

- 인증번호의 일치 여부와 유효기간을 검증한다.
- 인증 토큰은 만료 및 재사용 방지 정책을 적용한다.

## 5.7 인증 DTO 정의

```ts
type SignupRequest = {
  email: string;
  password: string;
  nickname: string;
  verificationToken: string;
};

type SignupResponse = {
  id: string;
  email: string;
  nickname: string;
  createdAt: string;
};

type LoginRequest = {
  email: string;
  password: string;
};

type LoginResponse = {
  id: string;
  email: string;
  nickname: string;
};

type UserResponse = {
  id: string;
  email: string;
  nickname: string;
};

type EmailSendRequest = {
  email: string;
};

type EmailVerifyRequest = {
  email: string;
  code: string;
};

type EmailVerifyResponse = {
  verified: boolean;
  verificationToken: string;
};
```

---

# 6. 공통 인증 및 에러 처리

## 6.1 인증 방식

세션 기반 인증을 사용한다.

- 로그인 성공 시 서버가 세션 쿠키를 발급한다.
- 인증이 필요한 API는 세션을 통해 사용자를 식별한다.
- 요청하는 사용자 본인의 ID는 서버가 세션에서 확인한다.
- 채팅 메시지 조회 및 전송 시 채팅방 참여 권한을 검사한다.

## 6.2 HTTP 상태 코드 (제안)

| 코드 | 의미 | 사용 예시 |
| --- | --- | --- |
| 200 | OK | 목록 및 상세 조회 성공 |
| 201 | Created | 게시글·채팅방·메시지 생성 |
| 204 | No Content | 응답 본문이 없는 완료·삭제 처리 |
| 400 | Bad Request | 잘못된 요청 데이터 |
| 401 | Unauthorized | 로그인 필요 또는 세션 만료 |
| 403 | Forbidden | 접근 권한 없음 |
| 404 | Not Found | 게시글 또는 채팅방 없음 |
| 409 | Conflict | 이미 가입된 이메일 등 데이터 충돌 |
| 429 | Too Many Requests | 인증번호 반복 발송 등 요청 횟수 초과 |
| 500 | Internal Server Error | 서버 내부 오류 |

에러 응답 JSON 형식은 백엔드팀과 별도로 확정한다.

---

# 7. 백엔드 협의 필요 사항

- 날짜·시간 데이터의 UTC ISO 8601 형식 통일
- 게시글 목록 조회 인증 필요 여부
- 게시글 목록 및 메시지 조회 페이지네이션 방식
- API 응답을 배열로 직접 반환할지 객체로 감쌀지
- 게시글 사진 업로드의 파일 형식·크기, 미사용 업로드 정리 및 공개 전 마스킹 방식
- 완료 후 게시글 수정 허용 여부
- 게시글 완료 상태의 목록 노출·필터링, 인계 상대방 ID 검증, 완료 시각 저장, 채팅 유지 및 완료 취소 정책
- 채팅 메시지 전송에 REST 또는 WebSocket 사용 여부
- 모바일 환경의 세션 쿠키 유지 및 전달 방식 검증

---
## 7.1 인증 API 추가 협의 사항

- 회원가입 후 자동 로그인 여부
- 세션 쿠키 이름, 속성 및 유지 기간
- 인증번호 유효기간, 재발송 제한 및 인증 완료 증명 방식

---

# 8. AI 매칭 API (협의용 제안)

세션 인증이 필요하다. 매칭 이력은 본인 계정에서만 조회할 수 있다. 아래 경로, 요청·응답 필드 및 추천 기준은 백엔드와 협의한다.

## 8.1 AI 매칭 실행 및 결과 조회

`POST /api/matching/attempts`

### 설명

작성 중인 게시글을 기준으로 반대 유형의 게시글 후보를 추천하고 시도 ID를 발급한다. 후보가 없어도 빈 배열과 함께 정상 응답하고, 사용자는 입력 내용을 유지한 채 게시글을 작성할 수 있다.

### Request Body

```json
{
  "kind": "lost",
  "title": "검은색 지갑",
  "description": "카드가 들어 있는 반지갑",
  "zoneLabel": "zone1",
  "time": {
    "lastSeenAt": "2026-11-30T02:00:00Z",
    "noticedMissingAt": "2026-11-30T03:00:00Z"
  }
}
```

| 필드명 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `kind` | PostKind | O | 작성 중인 게시글 종류 |
| `title` | string | O | 작성 중인 게시글 제목 |
| `description` | string | 종류별 상이 | 분실은 필수, 습득은 선택 |
| `zoneLabel` | ZoneLabel | O | 선택한 공개용 구역 |
| `time` | object | O | 분실은 `lastSeenAt`과 `noticedMissingAt`, 습득은 `foundAt` |
| `imageUrl` | string | 종류별 상이 | 습득은 필수. 3.7에서 발급받은 업로드 URL 사용 |

### Response

**201 Created**

```json
{
  "id": "attempt-1",
  "matchedAt": "2026-11-30T04:00:00Z",
  "candidatePostIds": ["post-2"]
}
```

`candidatePostIds`는 기존 게시글 상세 조회에 사용할 수 있다.

### 비고

- 위 JSON은 분실 사례다. 분실 사진은 사용자가 직접 비교하는 데 쓰며 기본 AI 매칭 입력에는 포함하지 않는다.
- 정확한 좌표가 필요한 경우의 비공개 처리와 저장 기간은 백엔드와 협의한다. 공개 게시글에는 구역만 표시하고, 습득 사진에 민감 정보가 있으면 공개 전에 마스킹한다.
- 매칭 결과는 후보 추천으로 표시하며, 실제 소유권은 채팅에서 확인한다.

## 8.2 AI 매칭 재실행

`POST /api/matching/attempts/{attemptId}/refresh`

### Path Parameters

| 필드명 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `attemptId` | string | O | 서버에서 발급한 본인의 매칭 시도 ID |

### Request

같은 입력으로 새 매칭을 실행한다. 요청 본문 없음. 재실행을 위해 서버가 보관하는 입력 필드와 기간은 협의한다.

### Response

**200 OK**

8.1절과 같은 형식으로 기존 시도 ID, 새 실행 시각, 갱신된 후보 ID 배열을 반환한다.

## 8.3 내 AI 매칭 이력 조회

`GET /api/matching/attempts`

### Request

세션으로 현재 사용자를 확인한다. 페이지네이션 방식은 협의한다.

### Response

**200 OK**

```json
[
  {
    "id": "attempt-1",
    "kind": "lost",
    "title": "검은색 지갑",
    "zoneLabel": "zone1",
    "time": {
      "lastSeenAt": "2026-11-30T02:00:00Z",
      "noticedMissingAt": "2026-11-30T03:00:00Z"
    },
    "createdAt": "2026-11-30T03:55:00Z",
    "matchedAt": "2026-11-30T04:00:00Z",
    "candidatePostIds": ["post-2"]
  }
]
```

실행 결과가 저장된 시도만 반환한다. 이력이 없으면 빈 배열을 반환한다. 목록용 요약 응답이며 로컬 초안 전체는 서버 응답에 포함하지 않는다.

---

# 9. 마이페이지 API (협의용 제안)

모든 요청은 세션 인증이 필요하다. 아래 경로와 응답 형식은 백엔드와 협의한다.

## 9.1 내 게시글 모음 조회

`GET /api/me/posts`

### Request Query Parameters

| 필드명 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `collection` | string | O | `favorites` 관심, `authored` 작성한 글, `recent` 최근 본 글, `recovered` 되찾은 물건, `returned` 돌려준 물건 |

### Request 예시

```
GET /api/me/posts?collection=returned
```

### Response

**200 OK**

게시글 목록은 3.1절의 공개 게시글 응답과 같은 형태를 사용한다. 해당 모음에 표시할 글이 없으면 빈 배열을 반환한다. `authored`는 작성자 기준이며, `recovered`와 `returned`는 완료 처리에 기록된 인계 관계를 기준으로 집계하는 방식으로 제안한다.

## 9.2 내 닉네임 수정

`PATCH /api/me/profile`

### Request Body

| 필드명 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `nickname` | string | O | 앞뒤 공백을 제거한 새 닉네임 |

```json
{
  "nickname": "호반우"
}
```

### Response

**200 OK**

5.4절과 같은 사용자 정보를 수정된 닉네임과 함께 반환한다. 닉네임 길이·중복 정책은 백엔드와 협의한다.

## 9.3 내 알림 설정 조회

`GET /api/me/notification-settings`

### Request

요청 본문 없음.

### Response

**200 OK**

```json
{
  "chatNotification": true,
  "matchingNotification": true,
  "pushNotification": false
}
```

응답은 1.13절 `NotificationState`의 세 설정값을 반환한다.

## 9.4 내 알림 설정 수정

`PATCH /api/me/notification-settings`

### Request Body

| 필드명 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `chatNotification` | boolean | X | 채팅 알림 사용 여부 |
| `matchingNotification` | boolean | X | 매칭 알림 사용 여부 |
| `pushNotification` | boolean | X | 앱 푸시 알림 사용 여부 |

변경할 값은 최소 한 개를 보낸다. 보낸 값만 갱신하므로 같은 요청을 다시 보내도 설정값이 뒤집히지 않는다.

```json
{
  "matchingNotification": false
}
```

### Response

**200 OK**

변경 결과를 반영한 전체 `NotificationState`를 반환한다.

### 비고

앱의 푸시 설정 변경은 기기 OS의 알림 권한 변경과 별개다. 서버 푸시 발송 및 기기 연동 방식은 추후 협의한다.

## 9.5 내 알림 목록 조회

`GET /api/me/notifications`

### 설명

로그인한 사용자에게 도착한 앱 내 알림을 최신순으로 조회한다. `read`는 서버에 저장된 읽음 상태이고, `postId`는 알림을 눌렀을 때 열 게시글 ID다.

### Request

세션 인증 필수. 요청 본문 없음.

### Response

**200 OK**

응답은 `NotificationListItem[]`이다. 알림이 없으면 빈 배열을 반환한다.

```json
[
  {
    "id": "notification-1",
    "postId": "post-2",
    "title": "새로운 매칭 게시글이 있어요",
    "description": "등록하신 분실 글과 유사한 게시글이 발견되었어요.",
    "createdAt": "2026-11-30T04:00:00Z",
    "read": false
  }
]
```

## 9.6 내 알림 읽음 처리

`PATCH /api/me/notifications/{notificationId}/read`

### 설명

사용자가 알림을 열면 서버에서 해당 알림의 `read`를 `true`로 저장한다. 이미 읽은 알림을 다시 처리해도 같은 상태를 유지한다.

### Path Parameters

| 필드명 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `notificationId` | string | O | 읽음 처리할 본인의 알림 ID |

### Request

세션 인증 필수. 요청 본문 없음.

### Response

**204 No Content**

세션이 없거나 만료되면 `401 Unauthorized`를 반환한다. 본인에게 발송된 알림을 찾을 수 없으면 `404 Not Found`를 반환한다.

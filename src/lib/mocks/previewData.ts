import type { ChatMessage, ChatRoom } from "@/features/chat/types";
import type { PublicPost } from "@/features/posts/types";
import type { NotificationListItem } from "@/stores/notificationStore";

// Fictional data for the team preview build.
export type PreviewPost = PublicPost & { imageUrl?: string };
export const previewUserId = "1";

const startedAt = Date.now();
const minutesAgo = (minutes: number) => new Date(startedAt - minutes * 60_000).toISOString();

export const previewPosts: readonly PreviewPost[] = [
  {
    id: "101", kind: "lost", title: "검은색 반지갑을 찾습니다", zoneLabel: "zone1",
    description: "검은색 반지갑이고 안쪽에 파란색 안감이 있어요.", createdAt: minutesAgo(15),
    time: { lastSeenAt: minutesAgo(80), noticedMissingAt: minutesAgo(35) }, status: "incomplete",
  },
  {
    id: "102", kind: "found", title: "검은색 지갑을 주웠어요", zoneLabel: "zone1",
    description: "주변을 정리하다가 검은색 지갑을 발견했어요.", createdAt: minutesAgo(25),
    time: { foundAt: minutesAgo(65) }, status: "incomplete", imageUrl: "/api/posts/102/image",
  },
  {
    id: "103", kind: "lost", title: "하늘색 텀블러를 찾습니다", zoneLabel: "zone2",
    description: "뚜껑에 작은 별 스티커가 붙어 있어요.", createdAt: minutesAgo(80),
    time: { lastSeenAt: minutesAgo(150), noticedMissingAt: minutesAgo(110) }, status: "incomplete",
  },
  {
    id: "104", kind: "found", title: "초록색 접이식 우산", zoneLabel: "zone3",
    description: "손잡이가 둥근 작은 접이식 우산이에요.", createdAt: minutesAgo(150),
    time: { foundAt: minutesAgo(180) }, status: "incomplete", imageUrl: "/api/posts/104/image",
  },
  {
    id: "105", kind: "lost", title: "흰색 무선 이어폰", zoneLabel: "zone4",
    description: "흰색 충전 케이스에 들어 있는 무선 이어폰이에요.", createdAt: minutesAgo(240),
    time: { lastSeenAt: minutesAgo(310), noticedMissingAt: minutesAgo(270) }, status: "completed",
  },
  {
    id: "106", kind: "found", title: "회색 파우치", zoneLabel: "zone5",
    description: "회색 천으로 된 작은 파우치예요.", createdAt: minutesAgo(280),
    time: { foundAt: minutesAgo(360) }, status: "completed", imageUrl: "/api/posts/106/image",
  },
];

export const previewPostCollections = {
  interestingPosts: ["102", "104"],
  myPosts: ["101"],
  recentPosts: ["103", "102"],
  recoveredPostIds: ["105"],
  returnedPostIds: ["106"],
};

export const previewChatRooms: readonly ChatRoom[] = [
  {
    id: "201", postId: "102", postKind: "found", participantName: "하늘",
    postTitle: "검은색 지갑을 주웠어요", lastMessage: "네, 안쪽 안감이 파란색이에요.",
    updatedAt: minutesAgo(5), unreadCount: 1,
  },
  {
    id: "202", postId: "103", postKind: "lost", participantName: "가람",
    postTitle: "하늘색 텀블러를 찾습니다", lastMessage: "확인해 주셔서 감사합니다!",
    updatedAt: minutesAgo(45), unreadCount: 0,
  },
];

export const previewChatMessages: readonly ChatMessage[] = [
  { id: "301", roomId: "201", senderId: previewUserId, messageType: "string", content: "안녕하세요. 지갑 안쪽 안감이 파란색인가요?", createdAt: minutesAgo(8) },
  { id: "302", roomId: "201", senderId: "2", messageType: "string", content: "네, 안쪽 안감이 파란색이에요.", createdAt: minutesAgo(5) },
  { id: "303", roomId: "202", senderId: "3", messageType: "string", content: "별 스티커가 있는 텀블러 맞나요?", createdAt: minutesAgo(48) },
  { id: "304", roomId: "202", senderId: previewUserId, messageType: "string", content: "확인해 주셔서 감사합니다!", createdAt: minutesAgo(45) },
];

export const previewNotifications: NotificationListItem[] = [
  {
    id: "401", postId: "102", title: "관련 게시글이 등록됐어요",
    description: "작성한 분실글과 관련된 습득글을 확인해 보세요.", createdAt: minutesAgo(12), read: false,
  },
];

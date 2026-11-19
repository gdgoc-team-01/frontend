import type { ChatMessage, ChatRoom } from "@/features/chat/types";

export const CURRENT_USER_ID = "user-1";

// Fictional local fixtures for the chat UI; no remote contract is assumed.
export const mockChatRooms: ChatRoom[] = [
  {
    id: "room-1",
    postId: "post-1",
    postKind: "lost",
    participantName: "경북대 학생",
    postTitle: "에어팟 프로 분실",
    lastMessage: "혹시 어디에서 발견하셨나요?",
    updatedAt: "2026-11-16T05:30:00.000Z",
    unreadCount: 2,
  },
  {
    id: "room-2",
    postId: "post-2",
    postKind: "found",
    participantName: "컴퓨터학부 학생",
    postTitle: "학생증 습득",
    lastMessage: "네 감사합니다!",
    updatedAt: "2026-11-16T03:10:00.000Z",
    unreadCount: 0,
  },
];

export const mockMessages: ChatMessage[] = [
  {
    id: "msg-1",
    roomId: "room-1",
    senderId: "user-2",
    content: "안녕하세요! 에어팟을 습득했어요.",
    createdAt: "2026-11-16T05:20:00.000Z",
  },
  {
    id: "msg-2",
    roomId: "room-1",
    senderId: CURRENT_USER_ID,
    content: "혹시 어디에서 발견하셨나요?",
    createdAt: "2026-11-16T05:30:00.000Z",
  },
  {
    id: "msg-3",
    roomId: "room-2",
    senderId: "user-3",
    content: "학생증을 보관하고 있습니다.",
    createdAt: "2026-11-16T03:00:00.000Z",
  },
];

import type { PostKind } from "../posts/types";

// Client-side UI models, not confirmed backend response schemas.
// Timestamp fields store ISO strings produced by Date.toISOString().
//채팅방 타입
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

//채팅메시지 타입
export type ChatMessage = {
  id: string;
  roomId: string;
  senderId: string;
  messageType?: "string" | "image" | "both";
  content: string;
  createdAt: string;
};

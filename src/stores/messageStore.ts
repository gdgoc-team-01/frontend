import type { ChatMessage, ChatRoom } from "@/features/chat/types";
import type { PublicPost } from "@/features/posts/types";
import { create } from "zustand";

export type { ChatMessage, ChatRoom } from "@/features/chat/types";
export const CURRENT_USER_ID = "user-1";

type ChatRoomStore = {
  chatRooms: ChatRoom[];
  messages: ChatMessage[];
  markAsRead: (roomId: string) => void;
  openMockRoom: (post: PublicPost) => string;
};

export const useChatStore = create<ChatRoomStore>()((set, get) => ({
  chatRooms: [],
  messages: [],
  openMockRoom: (post) => {
    const existing = get().chatRooms.find((room) => room.postId === post.id);
    if (existing) return existing.id;

    const room: ChatRoom = {
      id: `mock-chat-${post.id}`,
      postId: post.id,
      postKind: post.kind,
      participantName: "게시글 작성자",
      postTitle: post.title,
      lastMessage: "",
      updatedAt: new Date().toISOString(),
      unreadCount: 0,
    };
    set((state) => ({ chatRooms: [room, ...state.chatRooms] }));
    return room.id;
  },
  markAsRead: (roomId) =>
    set((state) => ({
      chatRooms: state.chatRooms.map((room) =>
        room.id === roomId ? { ...room, unreadCount: 0 } : room,
      ),
    })),
}));

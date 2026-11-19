import { mockChatRooms } from "@/features/chat/mocks/chats";
import type { ChatRoom } from "@/features/chat/types";
import { create } from "zustand";

export type { ChatMessage, ChatRoom } from "@/features/chat/types";

type ChatRoomStore = {
  chatRooms: ChatRoom[];
  markAsRead: (roomId: string) => void;
};

export const useChatStore = create<ChatRoomStore>()((set, get) => ({
  chatRooms: [...mockChatRooms],
  markAsRead: (roomId) =>
    set((state) => ({
      chatRooms: state.chatRooms.map((room) =>
        room.id === roomId ? { ...room, unreadCount: 0 } : room,
      ),
    })),
}));

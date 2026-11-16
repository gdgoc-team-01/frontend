//채팅방 타입
export type ChatRoom = {
  id: string;
  postId: string;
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
  content: string;
  createdAt: string;
};

import { apiClient } from "@/lib/apiClient";
import type { ChatMessage } from "../types";

function parseChatMessage(value: unknown, expectedRoomId: string): ChatMessage {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    throw new Error("Invalid chat message response");
  }

  const { id, roomId, senderId, messageType, content, createdAt } =
    value as Record<string, unknown>;
  if (
    typeof id !== "string" || !id ||
    roomId !== expectedRoomId ||
    typeof senderId !== "string" || !senderId ||
    (messageType !== "string" && messageType !== "image" && messageType !== "both") ||
    (messageType !== "image" && typeof content !== "string") ||
    typeof createdAt !== "string"
  ) {
    throw new Error("Invalid chat message response");
  }

  const text = messageType === "image" ? "" : content;
  return {
    id,
    roomId,
    senderId,
    messageType,
    content: typeof text === "string" ? text : "",
    createdAt,
  };
}

export async function getChatMessages(
  roomId: string,
  signal?: AbortSignal,
): Promise<ChatMessage[]> {
  if (!/^-?[0-9]+$/.test(roomId)) throw new Error("Invalid chat room ID");

  const { data } = await apiClient.get<unknown>(
    `/api/chatrooms/${roomId}/messages`,
    { withCredentials: true, signal },
  );
  if (!Array.isArray(data)) throw new Error("Invalid chat message list response");
  return data.map((message) => parseChatMessage(message, roomId));
}

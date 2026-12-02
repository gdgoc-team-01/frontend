import { apiClient } from "@/lib/apiClient";
import type { ChatRoom } from "../types";

function parseChatRoom(value: unknown): ChatRoom {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    throw new Error("Invalid chat room response");
  }

  const { id, postId, postKind, participantName, postTitle, lastMessage, updatedAt, unreadCount } =
    value as Record<string, unknown>;
  if (
    typeof id !== "string" || !id ||
    typeof postId !== "string" || !postId ||
    (postKind !== "lost" && postKind !== "found") ||
    typeof participantName !== "string" ||
    typeof postTitle !== "string"
  ) {
    throw new Error("Invalid chat room response");
  }

  return {
    id,
    postId,
    postKind,
    participantName,
    postTitle,
    lastMessage: typeof lastMessage === "string" ? lastMessage : "",
    updatedAt: typeof updatedAt === "string" ? updatedAt : "",
    unreadCount: typeof unreadCount === "number" && Number.isInteger(unreadCount) && unreadCount >= 0
      ? unreadCount
      : 0,
  };
}

export async function getChatRooms(signal?: AbortSignal): Promise<ChatRoom[]> {
  const { data } = await apiClient.get<unknown>("/api/chatrooms", {
    signal,
    withCredentials: true,
  });
  if (!Array.isArray(data)) throw new Error("Invalid chat room list response");
  return data.map(parseChatRoom);
}

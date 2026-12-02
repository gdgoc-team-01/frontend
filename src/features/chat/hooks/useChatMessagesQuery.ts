import { skipToken, useQuery } from "@tanstack/react-query";
import { getChatMessages } from "../api/chatMessagesApi";
import { chatMessagesKey } from "./chatQueryKeys";

export function useChatMessagesQuery(roomId: string | undefined) {
  return useQuery({
    queryKey: chatMessagesKey(roomId),
    queryFn: roomId ? ({ signal }) => getChatMessages(roomId, signal) : skipToken,
    retry: false,
  });
}

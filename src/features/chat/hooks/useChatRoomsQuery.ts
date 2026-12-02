import { useQuery } from "@tanstack/react-query";
import { getChatRooms } from "../api/chatRoomsApi";
import { chatRoomsKey } from "./chatQueryKeys";

export function useChatRoomsQuery(enabled = true) {
  return useQuery({
    queryKey: chatRoomsKey,
    queryFn: ({ signal }) => getChatRooms(signal),
    enabled,
    retry: false,
  });
}

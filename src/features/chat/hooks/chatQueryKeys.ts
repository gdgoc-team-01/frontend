export const chatQueryKey = ["chat"] as const;
export const chatRoomsKey = [...chatQueryKey, "rooms"] as const;
export const chatMessagesKey = (roomId: string | undefined) =>
  [...chatQueryKey, "messages", roomId] as const;

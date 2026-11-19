import ChatRoomScreen from "@/features/chat/screen/ChatRoomScreen";
import { useLocalSearchParams } from "expo-router";

export default function ChatRoomRoute() {
  const { roomid } = useLocalSearchParams<{ roomid: string | string[] }>();

  return (
    <ChatRoomScreen roomId={typeof roomid === "string" ? roomid : undefined} />
  );
}

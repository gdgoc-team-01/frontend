import { Pressable, StyleSheet, Text, View } from "react-native";
import type { ChatRoom } from "../types";
import { formatChatElapsedTime } from "../utils/chatPresentation";

type ChatCardProps = { room: ChatRoom; onPress: () => void };

export default function ChatCard({ room, onPress }: ChatCardProps) {
  const elapsed = formatChatElapsedTime(room.updatedAt);
  const unreadLabel =
    room.unreadCount > 999 ? "999+" : String(room.unreadCount);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${room.participantName}, ${room.postTitle}, ${room.lastMessage}, ${elapsed}${room.unreadCount > 0 ? `, 읽지 않은 메시지 ${room.unreadCount}개` : ""}`}
      accessibilityHint="채팅방으로 이동합니다."
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={styles.thumbnail} accessible={false} />
      <View style={styles.details}>
        <View style={styles.contents}>
          <Text numberOfLines={1} ellipsizeMode="tail" style={styles.name}>
            {room.participantName}
          </Text>
          <View style={styles.preview}>
            <Text numberOfLines={1} ellipsizeMode="tail" style={styles.message}>
              {room.lastMessage}
            </Text>
            {elapsed !== "" && <Text style={styles.time}>{elapsed}</Text>}
          </View>
        </View>
        {room.unreadCount > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{unreadLabel}</Text>
          </View>
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: "row", alignItems: "center", gap: 12, minHeight: 62 },
  pressed: { opacity: 0.7 },
  thumbnail: {
    width: 62,
    height: 62,
    borderRadius: 8,
    backgroundColor: "#D9D9D9",
  },
  details: {
    flex: 1,
    minWidth: 0,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  contents: { flex: 1, minWidth: 0, gap: 8 },
  name: {
    fontFamily: "Pretendard-SemiBold",
    fontSize: 16,
    lineHeight: 20,
    color: "#222222",
  },
  preview: { flexDirection: "row", alignItems: "center", gap: 8 },
  message: {
    flexShrink: 1,
    minWidth: 0,
    fontFamily: "Pretendard-Regular",
    fontSize: 14,
    lineHeight: 18,
    color: "#222222",
  },
  time: {
    flexShrink: 0,
    fontFamily: "Pretendard-Regular",
    fontSize: 14,
    lineHeight: 18,
    color: "#797979",
  },
  badge: {
    minWidth: 20,
    height: 20,
    borderRadius: 100,
    paddingHorizontal: 4,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#E60000",
  },
  badgeText: {
    fontFamily: "Pretendard-Medium",
    fontSize: 10,
    lineHeight: 12,
    color: "#FFFFFF",
  },
});

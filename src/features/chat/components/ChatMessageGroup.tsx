import { Image } from "expo-image";
import { StyleSheet, Text, View } from "react-native";
import type { ChatMessageGroup as MessageGroup } from "../utils/chatPresentation";

type ChatMessageGroupProps = { group: MessageGroup; sentByMe?: boolean };

export default function ChatMessageGroup({
  group,
  sentByMe,
}: ChatMessageGroupProps) {
  const timestamp = <Text style={styles.time}>{group.timeLabel}</Text>;
  return (
    <View>
      {group.showDate && <Text style={styles.date}>{group.dateLabel}</Text>}
      <View style={[styles.group, sentByMe && styles.sentGroup]}>
        {sentByMe === false && (
          <Image
            source={require("../../../assets/chat/default-avatar.png")}
            style={styles.avatar}
            contentFit="contain"
            accessible={false}
          />
        )}
        <View
          style={[styles.conversation, sentByMe && styles.sentConversation]}
        >
          {sentByMe && timestamp}
          <View
            style={[
              styles.stack,
              sentByMe ? styles.sentStack : styles.receivedStack,
            ]}
          >
            {group.messages.map((message) => (
              <View
                key={message.id}
                style={[
                  styles.bubble,
                  sentByMe ? styles.sentBubble : styles.receivedBubble,
                ]}
              >
                {message.content.length > 0 && <Text style={styles.message}>{message.content}</Text>}
                {(message.messageType === "image" || message.messageType === "both") && (
                  <Text style={styles.message}>사진 메시지</Text>
                )}
              </View>
            ))}
          </View>
          {!sentByMe && timestamp}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  date: {
    fontFamily: "Pretendard-Regular",
    fontSize: 12,
    lineHeight: 16,
    color: "#797979",
    textAlign: "center",
    marginBottom: 24,
  },
  group: { flexDirection: "row", alignItems: "flex-start", gap: 8 },
  sentGroup: { justifyContent: "flex-end" },
  avatar: { width: 40, height: 40, borderRadius: 20 },
  conversation: {
    flex: 1,
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 4,
    minWidth: 0,
  },
  sentConversation: { justifyContent: "flex-end" },
  stack: { flexShrink: 1, gap: 8 },
  sentStack: { maxWidth: 236 },
  receivedStack: { maxWidth: 251 },
  bubble: { borderRadius: 12, padding: 10 },
  sentBubble: {
    backgroundColor: "#FFFFFF",
    borderWidth: 0.4,
    borderColor: "#CCCCCC",
  },
  receivedBubble: { backgroundColor: "#F2F2F2" },
  message: {
    fontFamily: "Pretendard-Regular",
    fontSize: 15,
    lineHeight: 20,
    color: "#222222",
  },
  time: {
    fontFamily: "Pretendard-Regular",
    fontSize: 10,
    lineHeight: 12,
    color: "#797979",
    paddingVertical: 3,
    flexShrink: 0,
  },
});

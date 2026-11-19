import Icon from "@/components/Icon";
import ReportBottomSheet from "@/components/ui/ReportBottomSheet";
import {
  CURRENT_USER_ID,
  mockChatRooms,
  mockMessages,
} from "@/features/chat/mocks/chats";
import { usePostStore } from "@/stores/postStore";
import { formatSeoulTime } from "@/utils/dateTime";
import { useRouter } from "expo-router";
import { useMemo, useRef, useState } from "react";
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ChatComposer from "../components/ChatComposer";
import ChatMessageGroup from "../components/ChatMessageGroup";
import ChatRoomCard from "../components/ChatRoomCard";
import {
  groupChatMessages,
  type ChatMessageGroup as MessageGroup,
} from "../utils/chatPresentation";

type ChatRoomScreenProps = { roomId?: string };

export default function ChatRoomScreen({ roomId }: ChatRoomScreenProps) {
  const router = useRouter();
  const listRef = useRef<FlatList<MessageGroup>>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const room = mockChatRooms.find((item) => item.id === roomId);
  const post = usePostStore((state) =>
    state.posts.find((item) => item.id === room?.postId),
  );
  const groups = useMemo(
    () =>
      groupChatMessages(
        roomId
          ? mockMessages.filter((message) => message.roomId === roomId)
          : [],
      ),
    [roomId],
  );
  const eventTime = post &&
    formatSeoulTime(post.kind === "lost" ? post.time.lastSeenAt : post.time.foundAt);
  const postSubtitle = post
    ? `${eventTime || "시각 정보 없음"} • ${post.zoneLabel.replace("zone", "")}구역`
    : "시간·장소 정보 없음";

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.header}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="채팅 목록으로 돌아가기"
          onPress={() => {
            if (router.canGoBack()) router.back();
            else router.replace("/(protected)/(tabs)/chat");
          }}
          style={styles.headerButton}
        >
          <Icon
            source={require("../../../assets/upper-bar-icons/back-icon.svg")}
          />
        </Pressable>
        <Text
          accessibilityRole="header"
          numberOfLines={1}
          style={styles.heading}
        >
          {room?.participantName ?? "채팅"}
        </Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="채팅 메뉴"
          accessibilityState={{ expanded: menuOpen, disabled: !room }}
          disabled={!room}
          onPress={() => setMenuOpen(true)}
          style={styles.headerButton}
        >
          {room && (
            <Icon
              source={require("../../../assets/upper-bar-icons/dot-icon.svg")}
              size={22}
            />
          )}
        </Pressable>
      </View>
      {room ? (
        <>
          <ChatRoomCard
            title={post?.title ?? room.postTitle}
            subtitle={postSubtitle}
            onPress={() =>
              router.push({
                pathname: "/(protected)/posts/[id]",
                params: { id: room.postId },
              })
            }
          />
          <KeyboardAvoidingView
            style={styles.body}
            behavior={Platform.OS === "ios" ? "padding" : "height"}
          >
            <FlatList
              ref={listRef}
              data={groups}
              keyExtractor={(group) => group.id}
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
              contentContainerStyle={
                groups.length ? styles.messages : styles.emptyContent
              }
              onContentSizeChange={() =>
                listRef.current?.scrollToEnd({ animated: false })
              }
              onLayout={() => listRef.current?.scrollToEnd({ animated: false })}
              renderItem={({ item }) => (
                <ChatMessageGroup
                  group={item}
                  sentByMe={item.senderId === CURRENT_USER_ID}
                />
              )}
              ListEmptyComponent={
                <Text style={styles.emptyText}>
                  아직 주고받은 메시지가 없어요.
                </Text>
              }
            />
            <ChatComposer key={room.id} />
          </KeyboardAvoidingView>
          <ReportBottomSheet
            visible={menuOpen}
            onClose={() => setMenuOpen(false)}
            bottomPadding={16}
          />
        </>
      ) : (
        <View style={styles.emptyContent}>
          <Text style={styles.emptyText}>채팅방을 찾을 수 없어요.</Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#FFFFFF" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: 16,
    paddingHorizontal: 8,
  },
  headerButton: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  heading: {
    flex: 1,
    fontFamily: "Pretendard-SemiBold",
    fontSize: 18,
    lineHeight: 22,
    color: "#222222",
    textAlign: "center",
  },
  body: { flex: 1 },
  messages: { paddingHorizontal: 16, paddingBottom: 24, gap: 20 },
  emptyContent: {
    flexGrow: 1,
    padding: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyText: {
    fontFamily: "Pretendard-Regular",
    fontSize: 14,
    lineHeight: 20,
    color: "#797979",
  },
});

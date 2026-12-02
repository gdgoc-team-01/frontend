import Icon from "@/components/Icon";
import ReportBottomSheet from "@/components/ui/ReportBottomSheet";
import { usePostQuery } from "@/features/posts/hooks/usePostQuery";
import { isMockApiEnabled } from "@/lib/apiMode";
import { previewUserId } from "@/lib/mocks/previewData";
import { CURRENT_USER_ID, useChatStore } from "@/stores/messageStore";
import { formatSeoulTime } from "@/utils/dateTime";
import { isAxiosError } from "axios";
import { useRouter } from "expo-router";
import { useMemo, useRef, useState } from "react";
import {
  ActivityIndicator,
  Button,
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
import { useChatMessagesQuery } from "../hooks/useChatMessagesQuery";
import { useChatRoomsQuery } from "../hooks/useChatRoomsQuery";
import {
  groupChatMessages,
  type ChatMessageGroup as MessageGroup,
} from "../utils/chatPresentation";

type ChatRoomScreenProps = { roomId?: string };

export default function ChatRoomScreen({ roomId }: ChatRoomScreenProps) {
  const router = useRouter();
  const listRef = useRef<FlatList<MessageGroup>>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const localRoom = useChatStore((state) =>
    state.chatRooms.find((item) => item.id === roomId),
  );
  const shouldLoadRoom = !!roomId && !localRoom;
  const { data, error, isError, isFetching, isPending, refetch } = useChatRoomsQuery(shouldLoadRoom);
  const needsLogin = isAxiosError(error) && error.response?.status === 401;
  const room = localRoom ?? (needsLogin ? undefined : data?.find((item) => item.id === roomId));
  const { data: post } = usePostQuery(room?.postId);
  const localMessages = useChatStore((state) => state.messages);
  const messagesQuery = useChatMessagesQuery(localRoom ? undefined : room?.id);
  const messageErrorStatus = isAxiosError(messagesQuery.error)
    ? messagesQuery.error.response?.status
    : undefined;
  const messageAccessBlocked =
    messageErrorStatus === 401 || messageErrorStatus === 403 || messageErrorStatus === 404;
  const remoteMessages = messageAccessBlocked ? undefined : messagesQuery.data;
  const groups = useMemo(
    () =>
      groupChatMessages(
        localRoom
          ? localMessages.filter((message) => message.roomId === localRoom.id)
          : remoteMessages ?? [],
      ),
    [localRoom, localMessages, remoteMessages],
  );
  const eventTime = post &&
    formatSeoulTime(post.kind === "lost" ? post.time?.lastSeenAt : post.time?.foundAt);
  const postSubtitle = [eventTime, post?.zoneLabel && `${post.zoneLabel.replace("zone", "")}구역`]
    .filter(Boolean)
    .join(" • ") || "시간·장소 정보 없음";
  const emptyMessagesContent = !localRoom && (messagesQuery.isPending || messagesQuery.isFetching) ? (
    <ActivityIndicator accessibilityLabel="메시지 불러오는 중" />
  ) : !localRoom && messagesQuery.isError ? (
    <>
      <Text accessibilityRole="alert" style={styles.emptyText}>
        {messageErrorStatus === 401
          ? "로그인한 뒤 메시지를 확인해 주세요."
          : "메시지를 불러오지 못했어요."}
      </Text>
      <Button title="다시 시도" onPress={() => void messagesQuery.refetch()} />
    </>
  ) : (
    <Text style={styles.emptyText}>아직 주고받은 메시지가 없어요.</Text>
  );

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
                  sentByMe={localRoom
                    ? item.senderId === CURRENT_USER_ID
                    : isMockApiEnabled ? item.senderId === previewUserId : undefined}
                />
              )}
              ListEmptyComponent={emptyMessagesContent}
            />
            {localRoom && <ChatComposer key={room.id} />}
          </KeyboardAvoidingView>
          <ReportBottomSheet
            visible={menuOpen}
            onClose={() => setMenuOpen(false)}
            bottomPadding={16}
          />
        </>
      ) : (
        <View style={styles.emptyContent}>
          {shouldLoadRoom && (isFetching || isPending) ? (
            <ActivityIndicator accessibilityLabel="채팅방 불러오는 중" />
          ) : shouldLoadRoom && isError ? (
            <>
              <Text accessibilityRole="alert" style={styles.emptyText}>
                {needsLogin ? "로그인한 뒤 채팅방을 확인해 주세요." : "채팅방을 불러오지 못했어요."}
              </Text>
              <Button title="다시 시도" onPress={() => void refetch()} />
            </>
          ) : (
            <Text style={styles.emptyText}>채팅방을 찾을 수 없어요.</Text>
          )}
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

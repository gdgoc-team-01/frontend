import PostFilterTabs from "@/components/ui/PostFilterTabs";
import { postFilterLabels, type PostFilter } from "@/features/posts/types";
import { isAxiosError } from "axios";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
  ActivityIndicator,
  Button,
  FlatList,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ChatCard from "../components/ChatCard";
import { useChatRoomsQuery } from "../hooks/useChatRoomsQuery";

export default function ChatScreen() {
  const router = useRouter();
  const [filter, setFilter] = useState<PostFilter>("all");
  const { data, error, isFetching, isError, isPending, refetch } =
    useChatRoomsQuery();
  const needsLogin = isAxiosError(error) && error.response?.status === 401;
  const rooms = (needsLogin ? [] : (data ?? [])).filter(
    (room) => filter === "all" || room.postKind === filter,
  );

  function openChatRoom(roomId: string) {
    router.push({
      pathname: "/(protected)/chats/[roomid]",
      params: { roomid: roomId },
    });
  }

  const emptyContent =
    !data && (isPending || isFetching) ? (
      <ActivityIndicator accessibilityLabel="채팅방 목록 불러오는 중" />
    ) : isError ? (
      <>
        <Text accessibilityRole="alert" style={styles.emptyText}>
          {needsLogin
            ? "로그인한 뒤 채팅방을 확인해 주세요."
            : "채팅방 목록을 불러오지 못했어요."}
        </Text>
        {needsLogin ? null : (
          <Button title="다시 시도" onPress={() => void refetch()} />
        )}
      </>
    ) : (
      <Text style={styles.emptyText}>
        {filter === "all"
          ? "아직 대화 중인 채팅방이 없어요."
          : `${postFilterLabels[filter]} 채팅방이 아직 없어요.`}
      </Text>
    );

  return (
    <SafeAreaView style={styles.screen} edges={["top", "left", "right"]}>
      <StatusBar style="dark" />
      <View style={styles.header}>
        <Text accessibilityRole="header" style={styles.heading}>
          채팅
        </Text>
      </View>
      <PostFilterTabs value={filter} onChange={setFilter} />
      <FlatList
        style={styles.list}
        data={rooms}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[
          styles.listContent,
          rooms.length === 0 && styles.emptyList,
        ]}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        renderItem={({ item }) => (
          <ChatCard room={item} onPress={() => openChatRoom(item.id)} />
        )}
        ListEmptyComponent={emptyContent}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#FFFFFF", paddingHorizontal: 16 },
  header: {
    paddingTop: 24,
    paddingBottom: 22,
  },
  heading: {
    fontFamily: "Pretendard-SemiBold",
    fontSize: 20,
    lineHeight: 24,
    color: "#222222",
  },
  list: { flex: 1, marginTop: 20 },
  listContent: { paddingBottom: 24 },
  separator: { height: 20 },
  emptyList: { flexGrow: 1, justifyContent: "center", alignItems: "center" },
  emptyText: {
    fontFamily: "Pretendard-Regular",
    fontSize: 14,
    lineHeight: 20,
    color: "#797979",
  },
});

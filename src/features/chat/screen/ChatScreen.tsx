import PostFilterTabs from "@/components/ui/PostFilterTabs";
import { postFilterLabels, type PostFilter } from "@/features/posts/types";
import { useChatStore } from "@/stores/messageStore";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ChatCard from "../components/ChatCard";

export default function ChatScreen() {
  const router = useRouter();
  const [filter, setFilter] = useState<PostFilter>("all");
  const chatRooms = useChatStore((state) => state.chatRooms);
  const markAsRead = useChatStore((state) => state.markAsRead);
  const rooms = chatRooms.filter(
    (room) => filter === "all" || room.postKind === filter,
  );

  function openChatRoom(roomId: string) {
    markAsRead(roomId);
    router.push({
      pathname: "/(protected)/chats/[roomid]",
      params: { roomid: roomId },
    });
  }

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
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            {filter === "all"
              ? "아직 대화 중인 채팅방이 없어요."
              : `${postFilterLabels[filter]} 채팅방이 아직 없어요.`}
          </Text>
        }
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

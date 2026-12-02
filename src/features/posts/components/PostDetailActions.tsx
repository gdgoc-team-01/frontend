import Icon from "@/components/Icon";
import { useAccountStore } from "@/stores/accountStore";
import { useChatStore } from "@/stores/messageStore";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import type { PublicPost } from "../types";

export default function PostDetailActions({
  postId,
  matchingPost,
}: {
  postId: string;
  matchingPost?: PublicPost;
}) {
  const router = useRouter();
  const isInterested = useAccountStore(
    (state) => state.accountInfo.interestingPosts?.includes(postId) ?? false,
  );
  const toggleInterestingPost = useAccountStore(
    (state) => state.toggleInterestingPost,
  );

  return (
    <View style={styles.actions}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={isInterested ? "관심 해제" : "관심 등록"}
        accessibilityState={{ selected: isInterested }}
        onPress={() => toggleInterestingPost(postId)}
        style={styles.interestButton}
      >
        <Icon
          source={
            isInterested
              ? require("../../../assets/home/selected-interesting-icon.svg")
              : require("../../../assets/home/interesting-icon.svg")
          }
          size={24}
        />
      </Pressable>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="채팅하기"
        accessibilityHint={
          matchingPost
            ? "게시글 작성자와의 로컬 채팅방을 엽니다."
            : "채팅 탭으로 이동합니다."
        }
        onPress={() => {
          if (!matchingPost) {
            router.navigate("/(protected)/(tabs)/chat");
            return;
          }
          const roomid = useChatStore.getState().openMockRoom(matchingPost);
          router.push({ pathname: "/chats/[roomid]", params: { roomid } });
        }}
        style={styles.chatButton}
      >
        <Text style={styles.chatButtonText}>채팅하기</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  actions: {
    flexDirection: "row",
    flexShrink: 0,
    gap: 12,
    paddingHorizontal: 16,
    alignItems: "center",
    paddingTop: 12,
    paddingBottom: 16,
    backgroundColor: "#FFFFFF",
    boxShadow: "0px -4px 12px 0px #CCCCCC66",
  },
  interestButton: {
    width: 28,
    height: 28,
    alignItems: "center",
    justifyContent: "center",
  },
  chatButton: {
    flex: 1,
    minHeight: 56,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
    backgroundColor: "#222222",
  },
  chatButtonText: { color: "#FFFFFF", fontSize: 16, fontWeight: "600" },
});

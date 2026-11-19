import { usePostStore } from "@/stores/postStore";
import { formatSeoulDateTime } from "@/utils/dateTime";
import { useRouter } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import PostDetailActions from "../components/PostDetailActions";
import PostDetailHeader from "../components/PostDetailHeader";
import type { ZoneLabel } from "../types";

const zoneLabels: Record<ZoneLabel, string> = {
  zone1: "1구역",
  zone2: "2구역",
  zone3: "3구역",
  zone4: "4구역",
  zone5: "5구역",
};

export default function PostDetailScreen({
  postId,
}: {
  postId: string | undefined;
}) {
  const router = useRouter();
  const post = usePostStore((state) =>
    state.posts.find((item) => item.id === postId),
  );

  const goBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/(protected)/(tabs)/posts");
  };

  if (!post) {
    return (
      <SafeAreaView style={styles.screen}>
        <PostDetailHeader onBack={goBack} />
        <ScrollView
          scrollEnabled={false}
          contentContainerStyle={styles.emptyContent}
        >
          <Text accessibilityRole="header" style={styles.heading}>
            게시글을 찾을 수 없습니다
          </Text>
          <Pressable
            accessibilityRole="button"
            onPress={goBack}
            style={styles.backButton}
          >
            <Text style={styles.backText}>뒤로가기</Text>
          </Pressable>
        </ScrollView>
      </SafeAreaView>
    );
  }

  const publishedAt = formatSeoulDateTime(post.createdAt);
  const eventTime =
    post.kind === "lost"
      ? [
          formatSeoulDateTime(post.time.lastSeenAt),
          formatSeoulDateTime(post.time.noticedMissingAt),
        ]
          .filter(Boolean)
          .join(" ~ ")
      : formatSeoulDateTime(post.time.foundAt);

  return (
    <SafeAreaView style={styles.screen}>
      <PostDetailHeader onBack={goBack} />
      <ScrollView
        scrollEnabled={false}
        style={styles.scroll}
        contentContainerStyle={styles.content}
      >
        <View style={styles.imageSection}>
          <Text style={styles.note}>등록된 사진이 없습니다.</Text>
        </View>
        <View style={styles.infoSection}>
          <View style={styles.titleWrapper}>
            <Text accessibilityRole="header" style={styles.heading}>
              {post.title}
            </Text>
            <Text style={styles.note}>
              {publishedAt || "게시시각 정보가 없습니다."}
            </Text>
          </View>

          <View style={styles.infoWrapper}>
            <View style={styles.infoRow}>
              <Text style={styles.label}>장소</Text>
              <View style={styles.divider} />
              <Text style={styles.value}>{zoneLabels[post.zoneLabel]}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.label}>시각</Text>
              <View style={styles.divider} />
              <Text style={styles.value}>{eventTime || "시각 정보 없음"}</Text>
            </View>
          </View>
          <Text style={styles.body}>
            {post.description || "등록된 설명이 없습니다."}
          </Text>
        </View>
      </ScrollView>
      <PostDetailActions key={post.id} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#FFFFFF" },
  scroll: { flex: 1 },
  content: { paddingBottom: 48 },
  emptyContent: { padding: 20, gap: 16 },
  imageSection: {
    //높이는 조금 더 생각해봐야될듯
    height: 320,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F2F2F2",
  },
  infoSection: { padding: 16, gap: 16 },
  heading: {
    color: "#222222",
    fontSize: 20,
    fontWeight: "600",
  },
  infoRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  label: { color: "#222222", fontSize: 16, fontWeight: 500 },
  divider: { width: 1, height: 14, backgroundColor: "#797979" },
  value: { flex: 1, color: "#151212", fontSize: 16 },
  body: { color: "#222222", fontSize: 16, fontWeight: 500 },
  note: { color: "#797979", fontSize: 14, fontWeight: 500 },
  backButton: { paddingVertical: 14, minHeight: 48 },
  backText: { color: "#174EA6", fontSize: 16 },
  titleWrapper: { gap: 8 },
  infoWrapper: { gap: 8 },
});

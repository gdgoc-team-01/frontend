import { usePostStore } from "@/stores/postStore";
import { Link } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";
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
  const post = usePostStore((state) =>
    state.posts.find((item) => item.id === postId),
  );
  if (!post) {
    return (
      <SafeAreaView style={styles.screen}>
        <PostDetailHeader />
        <ScrollView
          scrollEnabled={false}
          contentContainerStyle={styles.emptyContent}
        >
          <Text accessibilityRole="header" style={styles.heading}>
            게시글을 찾을 수 없습니다
          </Text>
          <Link dismissTo href="/(protected)/(tabs)/posts" style={styles.link}>
            목록으로 돌아가기
          </Link>
        </ScrollView>
      </SafeAreaView>
    );
  }
  return (
    <SafeAreaView style={styles.screen}>
      <PostDetailHeader />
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
            <Text style={styles.note}>게시시각 정보가 없습니다.</Text>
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
              <Text style={styles.value}>
                {post.kind === "lost"
                  ? post.time.lastSeenLabel
                  : post.time.foundAtLabel}
              </Text>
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
  link: { color: "#174EA6", fontSize: 16, paddingVertical: 14, minHeight: 48 },
  titleWrapper: { gap: 8 },
  infoWrapper: { gap: 8 },
});

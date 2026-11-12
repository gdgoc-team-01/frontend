import { Link } from "expo-router";
import { ScrollView, StyleSheet, Text } from "react-native";
import { usePostStore } from "@/stores/postStore";
import { postKindLabels } from "../types";

export default function PostDetailScreen({ postId }: { postId: string | undefined }) {
  const post = usePostStore((state) => state.posts.find((item) => item.id === postId));
  if (!post) {
    return (
      <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
        <Text accessibilityRole="header" style={styles.heading}>게시글을 찾을 수 없습니다</Text>
        <Link href="/" style={styles.link}>목록으로 돌아가기</Link>
      </ScrollView>
    );
  }
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.note}>샘플 게시글 · 임시 화면</Text>
      <Text style={styles.kind}>{postKindLabels[post.kind]}</Text>
      <Text accessibilityRole="header" style={styles.heading}>{post.title}</Text>
      <Text style={styles.body}>구역: {post.zoneLabel}</Text>
      {post.kind === "lost" ? (
        <>
          <Text style={styles.body}>마지막 소지: {post.time.lastSeenLabel}</Text>
          <Text style={styles.body}>분실 인지: {post.time.noticedMissingLabel}</Text>
        </>
      ) : <Text style={styles.body}>습득 시각: {post.time.foundAtLabel}</Text>}
      <Text style={styles.body}>{post.description || "등록된 설명이 없습니다."}</Text>
      {post.kind === "found" && (
        <Text style={styles.note}>이 샘플에는 사진이 없습니다. 실제 습득물 등록에는 사진이 필요합니다.</Text>
      )}
      <Link href="/" style={styles.link}>목록으로 돌아가기</Link>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#F8FAFC" },
  content: { padding: 20, paddingBottom: 48, gap: 16 },
  heading: { color: "#172033", fontSize: 24, fontWeight: "700" },
  kind: { color: "#174EA6", fontSize: 16, fontWeight: "700" },
  body: { color: "#172033", fontSize: 16, lineHeight: 24 },
  note: { color: "#475569", fontSize: 16, lineHeight: 24 },
  link: { color: "#174EA6", fontSize: 16, paddingVertical: 14, minHeight: 48 },
});

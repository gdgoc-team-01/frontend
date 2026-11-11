import { useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import PostCard from "../components/PostCard";
import { mockPosts } from "../mocks/posts";
import { postKindLabels, type PostKind } from "../types";

type Filter = "all" | PostKind;
const filters: readonly Filter[] = ["all", "lost", "found"];

export default function PostListScreen() {
  const [filter, setFilter] = useState<Filter>("all");
  const posts = mockPosts.filter(
    (post) => filter === "all" || post.kind === filter,
  );
  return (
    <FlatList
      style={styles.screen}
      contentContainerStyle={styles.content}
      data={posts}
      keyExtractor={(post) => post.id}
      renderItem={({ item }) => <PostCard post={item} />}
      ItemSeparatorComponent={() => <View style={styles.separator} />}
      ListHeaderComponent={
        <View style={styles.header}>
          <Text accessibilityRole="header" style={styles.heading}>
            분실·습득 게시글
          </Text>
          <Text style={styles.note}>
            샘플 게시글입니다. 구역명과 화면 디자인은 임시이며 실제 등록 정보가
            아닙니다.
          </Text>
          <View style={styles.filters}>
            {filters.map((value) => (
              <Pressable
                key={value}
                accessibilityRole="button"
                accessibilityState={{ selected: filter === value }}
                onPress={() => setFilter(value)}
                style={[styles.filter, filter === value && styles.selected]}
              >
                <Text
                  style={[
                    styles.filterText,
                    filter === value && styles.selectedText,
                  ]}
                >
                  {value === "all" ? "전체" : postKindLabels[value]}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>
      }
      ListEmptyComponent={
        <Text style={styles.note}>해당 유형의 게시글이 없습니다.</Text>
      }
    />
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#F8FAFC" },
  content: { padding: 20, paddingBottom: 48 },
  header: { gap: 16, marginBottom: 20 },
  heading: { fontSize: 24, fontWeight: "700", color: "#172033" },
  note: { fontSize: 16, lineHeight: 24, color: "#475569" },
  filters: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  filter: {
    minWidth: 64,
    minHeight: 48,
    padding: 12,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 8,
    backgroundColor: "#E2E8F0",
  },
  selected: { backgroundColor: "#174EA6" },
  filterText: { color: "#172033", fontSize: 16, fontWeight: "600" },
  selectedText: { color: "#FFFFFF" },
  separator: { height: 12 },
});

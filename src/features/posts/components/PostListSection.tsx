import { BottomSheetFlatList } from "@gorhom/bottom-sheet";
import { useMemo, useState, type ReactElement } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { postFilterLabels, type PostFilter, type PublicPost } from "../types";
import PostCard from "./PostCard";

const filters: readonly PostFilter[] = ["all", "lost", "found"];

type PostListSectionProps = {
  posts: readonly PublicPost[];
  variant?: "screen" | "bottom-sheet";
  header?: ReactElement;
  showPosts?: boolean;
  emptyMessage?: string;
};

export default function PostListSection({
  posts,
  variant = "screen",
  header,
  showPosts = true,
  emptyMessage = "해당 유형의 게시글이 없습니다.",
}: PostListSectionProps) {
  const [filter, setFilter] = useState<PostFilter>("all");
  const filteredPosts = useMemo(() => {
    if (!showPosts) return [];
    if (filter === "all") return posts;
    return posts.filter((post) => post.kind === filter);
  }, [posts, filter, showPosts]);
  const filterTabs = showPosts ? (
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
            style={[styles.filterText, filter === value && styles.selectedText]}
          >
            {postFilterLabels[value]}
          </Text>
        </Pressable>
      ))}
    </View>
  ) : null;
  const listProps = {
    data: filteredPosts,
    keyExtractor: (post: PublicPost) => post.id,
    renderItem: ({ item }: { item: PublicPost }) => <PostCard post={item} />,
    ItemSeparatorComponent: () => <View style={styles.separator} />,
    keyboardShouldPersistTaps: "handled" as const,
    showsVerticalScrollIndicator: false,
    ListEmptyComponent: showPosts ? (
      <Text style={styles.note}>{emptyMessage}</Text>
    ) : undefined,
    style: styles.list,
  };

  if (variant === "bottom-sheet") {
    return (
      <BottomSheetFlatList
        {...listProps}
        contentContainerStyle={styles.sheetContent}
        ListHeaderComponent={
          <View style={styles.header}>
            {header}
            {filterTabs}
          </View>
        }
      />
    );
  }

  return (
    <View style={styles.section}>
      {filterTabs}
      <FlatList {...listProps} ListHeaderComponent={header} />
    </View>
  );
}

const styles = StyleSheet.create({
  section: { flex: 1, gap: 20 },
  list: { flex: 1 },
  sheetContent: {
    paddingHorizontal: 24,
    paddingBottom: 18,
  },
  header: { gap: 20, marginBottom: 20 },
  filters: {
    borderRadius: 12,
    backgroundColor: "#F2F2F2",
    flexDirection: "row",
    alignSelf: "stretch",
    gap: 12,
    padding: 4,
  },
  filter: {
    flex: 1,
    padding: 10,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 8,
    backgroundColor: "transparent",
  },
  selected: { backgroundColor: "#FFFFFF" },
  filterText: { color: "#797979", fontSize: 16, fontWeight: "500" },
  selectedText: { color: "#E60000" },
  separator: { height: 18 },
  note: { fontSize: 16, lineHeight: 24, color: "#475569" },
});

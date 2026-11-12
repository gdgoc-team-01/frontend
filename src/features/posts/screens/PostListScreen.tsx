import { usePostStore } from "@/stores/postStore";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import PostCard from "../components/PostCard";
import { postFilterLabels, type PostFilter } from "../types";

const filters: readonly PostFilter[] = ["all", "lost", "found"];

export default function PostListScreen() {
  const router = useRouter();
  const [filter, setFilter] = useState<PostFilter>("all");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const allPosts = usePostStore((state) => state.posts);
  const searchTerm = query.trim().toLocaleLowerCase();
  const posts = allPosts.filter(
    (post) =>
      (filter === "all" || post.kind === filter) &&
      `${post.title} ${post.description ?? ""}`
        .toLocaleLowerCase()
        .includes(searchTerm),
  );

  return (
    <SafeAreaView style={styles.screen} edges={["top", "left", "right"]}>
      <View style={styles.topBar}>
        <Text accessibilityRole="header" style={styles.title}>
          게시글
        </Text>
        <View style={styles.actions}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={
              isSearchOpen ? "게시글 검색 닫기" : "게시글 검색 열기"
            }
            accessibilityState={{ expanded: isSearchOpen }}
            onPress={() => {
              setIsSearchOpen(!isSearchOpen);
              setQuery("");
            }}
            style={styles.iconButton}
          >
            <View style={styles.searchIcon}>
              <View style={styles.searchHandle} />
            </View>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="게시글 작성"
            onPress={() => router.push("/posts/create")}
            style={styles.iconButton}
          >
            <Text accessible={false} style={styles.writeIcon}>
              ✎
            </Text>
          </Pressable>
        </View>
      </View>

      <View style={styles.body}>
        {isSearchOpen && (
          <TextInput
            accessibilityLabel="게시글 검색어"
            placeholder="제목이나 내용으로 검색"
            value={query}
            onChangeText={setQuery}
            autoFocus
            returnKeyType="search"
            style={styles.searchInput}
          />
        )}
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
                {postFilterLabels[value]}
              </Text>
            </Pressable>
          ))}
        </View>
        <FlatList
          style={styles.list}
          data={posts}
          keyExtractor={(post) => post.id}
          renderItem={({ item }) => <PostCard post={item} />}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          keyboardShouldPersistTaps="handled"
          ListEmptyComponent={
            <Text style={styles.note}>
              {searchTerm
                ? "검색 결과가 없습니다."
                : "해당 유형의 게시글이 없습니다."}
            </Text>
          }
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    paddingHorizontal: 15,
    backgroundColor: "#F8FAFC",
    paddingTop: 12,
    gap: 20,
  },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  actions: { flexDirection: "row", alignItems: "center", gap: 8 },
  iconButton: {
    width: 48,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
  },
  searchIcon: {
    width: 18,
    height: 18,
    borderWidth: 2,
    borderColor: "#222222",
    borderRadius: 9,
  },
  searchHandle: {
    position: "absolute",
    width: 9,
    height: 2,
    backgroundColor: "#222222",
    right: -7,
    bottom: -4,
    transform: [{ rotate: "45deg" }],
  },
  writeIcon: { fontSize: 30, color: "#222222" },
  body: { flex: 1, gap: 20 },
  list: { flex: 1 },
  searchInput: {
    minHeight: 48,
    marginHorizontal: 20,
    marginBottom: 16,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 8,
    fontSize: 16,
    color: "#172033",
    backgroundColor: "#FFFFFF",
  },

  title: { fontSize: 20, fontWeight: "600", color: "#222222" },
  note: { fontSize: 16, lineHeight: 24, color: "#475569" },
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
    padding: 12,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 8,
    backgroundColor: "transparent",
  },
  selected: { backgroundColor: "#FFFFFF" },
  filterText: { color: "#797979", fontSize: 16, fontWeight: "500" },
  selectedText: { color: "#E60000" },
  separator: { height: 12 },
});

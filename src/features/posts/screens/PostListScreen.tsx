import Icon from "@/components/Icon";
import { usePostStore } from "@/stores/postStore";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import PostListSection from "../components/PostListSection";

export default function PostListScreen() {
  const router = useRouter();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const allPosts = usePostStore((state) => state.posts);
  const searchTerm = query.trim().toLocaleLowerCase();
  const posts = allPosts.filter(
    (post) =>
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
            <Icon
              source={require("../../../assets/upper-bar-icons/search-icon.svg")}
            />
          </Pressable>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="게시글 작성"
            onPress={() => router.push("/posts/create")}
            style={styles.iconButton}
          >
            <Icon
              source={require("../../../assets/upper-bar-icons/writing-icon.svg")}
            />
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
        <PostListSection
          posts={posts}
          emptyMessage={searchTerm ? "검색 결과가 없습니다." : undefined}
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
  body: { flex: 1, gap: 20 },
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
});

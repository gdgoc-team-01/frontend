import Icon from "@/components/Icon";
import { usePostStore } from "@/stores/postStore";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import PostListSection from "../components/PostListSection";

export default function PostListScreen() {
  const router = useRouter();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const allPosts = usePostStore((state) => state.posts);
  const searchTerm = query.trim().toLocaleLowerCase();
  const posts = allPosts.filter((post) =>
    `${post.title} ${post.description ?? ""}`
      .toLocaleLowerCase()
      .includes(searchTerm),
  );

  return (
    <SafeAreaView style={styles.screen} edges={["top", "left", "right"]}>
      <View style={styles.topBar}>
        {isSearchOpen ? (
          <>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="게시글 검색 닫기"
              onPress={() => {
                setIsSearchOpen(false);
                setQuery("");
              }}
              style={styles.searchCloseButton}
            >
              <Icon
                source={require("../../../assets/upper-bar-icons/back-icon.svg")}
                size={22}
                boxSize={24}
              />
            </Pressable>
            <TextInput
              accessibilityLabel="게시글 검색어"
              placeholder="제목이나 내용으로 검색"
              value={query}
              onChangeText={setQuery}
              autoFocus
              returnKeyType="search"
              style={styles.searchInput}
            />
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="게시글 검색 닫기"
              onPress={() => {
                setIsSearchOpen(false);
                setQuery("");
              }}
              style={styles.searchCloseButton}
            >
              <Icon
                source={require("../../../assets/upper-bar-icons/search-icon.svg")}
                size={22}
                boxSize={24}
              />
            </Pressable>
          </>
        ) : (
          <>
            <Text accessibilityRole="header" style={styles.title}>
              게시글
            </Text>
            <View style={styles.actions}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="게시글 검색 열기"
                onPress={() => setIsSearchOpen(true)}
                style={styles.iconButton}
              >
                <Icon
                  source={require("../../../assets/upper-bar-icons/search-icon.svg")}
                  size={22}
                  boxSize={24}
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
                  size={22}
                  boxSize={24}
                />
              </Pressable>
            </View>
          </>
        )}
      </View>

      <PostListSection
        posts={posts}
        emptyMessage={searchTerm ? "검색 결과가 없습니다." : undefined}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    paddingHorizontal: 16,
    backgroundColor: "#FFFFFF",
    gap: 10,
  },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    paddingTop: 24,
    paddingBottom: 12,
  },
  actions: { flexDirection: "row", alignItems: "center", gap: 20 },
  iconButton: {
    alignItems: "center",
    justifyContent: "center",
  },
  searchInput: {
    flex: 1,
    width: "100%",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 8,
    fontSize: 16,
    color: "#172033",
    backgroundColor: "#FFFFFF",
  },
  searchCloseButton: {
    alignItems: "center",
    justifyContent: "center",
  },
  searchCloseText: {
    fontSize: 14,
    fontFamily: "Pretendard-Medium",
    color: "#222222",
  },

  title: {
    fontSize: 20,
    fontFamily: "Pretendard-SemiBold",
    lineHeight: 24,
    color: "#222222",
  },
});

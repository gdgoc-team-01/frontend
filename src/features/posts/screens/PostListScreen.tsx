import Icon from "@/components/Icon";
import { useRouter } from "expo-router";
import { useState, type ReactElement } from "react";
import {
  ActivityIndicator,
  Button,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import PostListSection from "../components/PostListSection";
import { usePostsQuery } from "../hooks/usePostsQuery";
import type { PostFilter, PostSortOrder, ZoneFilter } from "../types";

export default function PostListScreen() {
  const router = useRouter();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [kindFilter, setKindFilter] = useState<PostFilter>("all");
  const [zoneFilter, setZoneFilter] = useState<ZoneFilter>("all");
  const [sortOrder, setSortOrder] = useState<PostSortOrder>("newest");
  const kind = isSearchOpen || kindFilter === "all" ? undefined : kindFilter;
  const zoneLabel = zoneFilter === "all" ? undefined : zoneFilter;
  const { data, isError, isFetching, refetch } = usePostsQuery({
    kind,
    zoneLabel,
    sort: sortOrder,
  });
  const searchTerm = query.trim().toLocaleLowerCase();
  const posts = data?.filter((post) =>
    post.title.toLocaleLowerCase().includes(searchTerm),
  );
  const emptyMessage = searchTerm
    ? "검색 결과가 없습니다."
    : !kind && !zoneLabel
      ? "등록된 게시글이 없습니다."
      : undefined;

  let listStatus: ReactElement | undefined;
  if (!posts) {
    listStatus = isError && !isFetching ? (
      <View style={styles.status}>
        <Text accessibilityRole="alert">게시글을 불러오지 못했습니다.</Text>
        <Button title="다시 시도" onPress={() => void refetch()} />
      </View>
    ) : (
      <View style={styles.status}>
        <ActivityIndicator accessibilityLabel="게시글 불러오는 중" />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.screen} edges={["top", "left", "right"]}>
      <View style={[styles.topBar, { paddingBottom: isSearchOpen ? 8 : 12 }]}>
        {isSearchOpen ? (
          <View style={styles.searchRow}>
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
                size={20}
                boxSize={24}
              />
            </Pressable>
            <TextInput
              accessibilityLabel="게시글 제목 검색어"
              placeholder="검색"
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
          </View>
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
                onPress={() =>
                  router.push({
                    pathname: "/posts/createPost",
                    params: { kind: "lost" },
                  })
                }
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
        posts={posts ?? []}
        showTypeFilter={!isSearchOpen}
        emptyMessage={emptyMessage}
        listStatus={listStatus}
        filters={{
          kind: kindFilter,
          zone: zoneFilter,
          sort: sortOrder,
          onKindChange: setKindFilter,
          onZoneChange: setZoneFilter,
          onSortChange: setSortOrder,
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  status: { flex: 1, alignItems: "center", justifyContent: "center" },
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
    borderRadius: 8,
    fontSize: 16,
    color: "#172033",
    backgroundColor: "#F2F2F2",
    paddingHorizontal: 12,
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
  searchRow: {
    flexDirection: "row",
    gap: 8,
    justifyContent: "center",
    alignItems: "center",
  },
});

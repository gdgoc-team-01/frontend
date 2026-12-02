import PostFilterTabs from "@/components/ui/PostFilterTabs";
import PostCard from "@/features/posts/components/PostCard";
import { postQueryOptions } from "@/features/posts/hooks/usePostQuery";
import {
  zoneFilterLabels,
  type PostFilter,
  type PublicPost,
} from "@/features/posts/types";
import { useAccountStore } from "@/stores/accountStore";
import { APP_DISPLAY_TIME_ZONE, formatSeoulTime } from "@/utils/dateTime";
import { useQueries } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { useRouter } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, Button, FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AccountHeader from "../components/AccountHeader";
import { postCollections, type PostCollection } from "../postCollections";

const dateFormatter = new Intl.DateTimeFormat("ko-KR", {
  timeZone: APP_DISPLAY_TIME_ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  weekday: "short",
});

export default function MyPostListScreen({
  collection,
}: {
  collection: PostCollection;
}) {
  const router = useRouter();
  const { title, field, emptyMessage } = postCollections[collection];
  const ids = useAccountStore((state) => state.accountInfo[field]);
  const postQueries = useQueries({ queries: (ids ?? []).map(postQueryOptions) });
  const [filter, setFilter] = useState<PostFilter>("all");
  const visiblePosts = postQueries.flatMap(({ data: post, error }) => {
    if (isAxiosError(error) && error.response?.status === 404) return [];
    return post && (filter === "all" || post.kind === filter) ? [post] : [];
  });
  const failedQueries = postQueries.filter(
    ({ error, isFetching }) =>
      !isFetching && error && !(isAxiosError(error) && error.response?.status === 404),
  );

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.content}>
        <AccountHeader
          title={title}
          backLabel="마이페이지로 돌아가기"
          onBack={() => {
            if (router.canGoBack()) router.back();
            else router.replace("/(protected)/(tabs)/mypage");
          }}
        />
        {collection === "recovered" || collection === "returned" ? null : (
          <PostFilterTabs
            variant="compact"
            value={filter}
            onChange={setFilter}
          />
        )}
        <FlatList
          data={visiblePosts}
          keyExtractor={(post) => post.id}
          renderItem={({ item }) =>
            collection === "authored" ? (
              <AuthoredPostCard
                post={item}
                onEdit={() =>
                  router.push({
                    pathname: "/mypage/posts/edit/[id]",
                    params: { id: item.id },
                  })
                }
                onOpen={() =>
                  router.push({
                    pathname: "/posts/[id]",
                    params: { id: item.id },
                  })
                }
              />
            ) : (
              <PostCard post={item} variant="mypage" />
            )
          }
          ItemSeparatorComponent={PostSeparator}
          ListFooterComponent={failedQueries.length > 0 ? (
            <View>
              <Text accessibilityRole="alert" style={styles.empty}>게시글을 불러오지 못했어요.</Text>
              <Button title="다시 시도" onPress={() => {
                for (const query of failedQueries) void query.refetch();
              }} />
            </View>
          ) : undefined}
          ListEmptyComponent={
            postQueries.some((query) => query.isFetching) ? (
              <ActivityIndicator accessibilityLabel="게시글 불러오는 중" />
            ) : failedQueries.length === 0 ? <Text style={styles.empty}>
              {filter === "all" ? emptyMessage : "해당 유형의 게시글이 없어요."}
            </Text> : undefined
          }
          showsVerticalScrollIndicator={false}
          style={styles.list}
        />
      </View>
    </SafeAreaView>
  );
}

function PostSeparator() {
  return (
    <View style={styles.separator}>
      <View style={styles.rule} />
    </View>
  );
}

function AuthoredPostCard({
  post,
  onEdit,
  onOpen,
}: {
  post: PublicPost;
  onEdit: () => void;
  onOpen: () => void;
}) {
  const time = formatSeoulTime(
    post.kind === "lost" ? post.time?.lastSeenAt : post.time?.foundAt,
  );
  const postInfo = [time, post.zoneLabel && zoneFilterLabels[post.zoneLabel]]
    .filter(Boolean)
    .join(" | ");
  const created = Date.parse(post.createdAt ?? "");

  return (
    <View style={styles.authored}>
      <Text style={styles.date}>
        {Number.isFinite(created)
          ? dateFormatter.format(created)
          : "등록 날짜 없음"}
      </Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${post.title}, 상세 보기`}
        onPress={onOpen}
        style={styles.item}
      >
        <View style={styles.thumbnail} />
        <View style={styles.itemContent}>
          <Text style={styles.itemTitle}>{post.title}</Text>
          {!!postInfo && <Text style={styles.itemInfo}>{postInfo}</Text>}
          {!!post.description && (
            <Text style={styles.itemDescription}>{post.description}</Text>
          )}
        </View>
      </Pressable>
      <View style={styles.actions}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`${post.title}, 수정하기`}
          onPress={onEdit}
          style={[styles.action, styles.edit]}
        >
          <Text style={styles.editLabel}>수정하기</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ disabled: true }}
          disabled
          style={[styles.action, styles.complete]}
        >
          <Text style={styles.completeLabel}>완료하기</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#FFFFFF" },
  content: { flex: 1, width: "92%", alignSelf: "center", gap: 20 },
  list: { flex: 1 },
  separator: { height: 32, justifyContent: "center" },
  rule: { height: StyleSheet.hairlineWidth, backgroundColor: "#F2F2F2" },
  empty: {
    fontFamily: "Pretendard-Regular",
    fontSize: 14,
    color: "#797979",
    textAlign: "center",
  },
  authored: { gap: 12 },
  date: { fontFamily: "Pretendard-Medium", fontSize: 16, color: "#222222" },
  item: { flexDirection: "row", alignItems: "center", gap: 12 },
  thumbnail: {
    width: 112,
    height: 112,
    borderRadius: 16,
    backgroundColor: "#D9D9D9",
  },
  itemContent: { flex: 1, minWidth: 0, gap: 4 },
  itemTitle: {
    fontFamily: "Pretendard-SemiBold",
    fontSize: 16,
    color: "#222222",
  },
  itemInfo: {
    fontFamily: "Pretendard-Regular",
    fontSize: 14,
    color: "#222222",
  },
  itemDescription: {
    fontFamily: "Pretendard-Regular",
    fontSize: 14,
    color: "#797979",
  },
  actions: { flexDirection: "row", gap: 12 },
  action: {
    flex: 1,
    minHeight: 44,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
  },
  edit: { backgroundColor: "#F2F2F2" },
  complete: { backgroundColor: "#222222" },
  editLabel: {
    fontFamily: "Pretendard-Medium",
    fontSize: 16,
    color: "#797979",
  },
  completeLabel: {
    fontFamily: "Pretendard-SemiBold",
    fontSize: 16,
    color: "#FFFFFF",
  },
});

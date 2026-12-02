import ErrorScreen from "@/components/screen/ErrorScreen";
import { isMockApiEnabled } from "@/lib/apiMode";
import { useAccountStore } from "@/stores/accountStore";
import { formatSeoulDateTime } from "@/utils/dateTime";
import { isAxiosError } from "axios";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { publicFoundImagesEnabled } from "../api/postImagePolicy";
import { getPostImageUrl } from "../api/postsApi";
import PostDetailActions from "../components/PostDetailActions";
import PostDetailHeader from "../components/PostDetailHeader";
import { usePostQuery } from "../hooks/usePostQuery";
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
  fromMatch = false,
}: {
  postId: string | undefined;
  fromMatch?: boolean;
}) {
  const router = useRouter();
  const { height } = useWindowDimensions();
  const {
    data: post,
    error,
    isPending,
    isFetching,
    refetch,
  } = usePostQuery(postId);
  const notFound =
    !postId || (isAxiosError(error) && error.response?.status === 404);
  const viewedPostId = notFound ? undefined : post?.id;
  const recordViewedPost = useAccountStore((state) => state.recordViewedPost);

  useEffect(() => {
    if (viewedPostId) recordViewedPost(viewedPostId);
  }, [recordViewedPost, viewedPostId]);

  const goBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/(protected)/(tabs)/posts");
  };

  if (!post && !notFound && (isPending || isFetching)) {
    return (
      <SafeAreaView style={styles.screen}>
        <PostDetailHeader onBack={goBack} />
        <View style={styles.emptyContent}>
          <ActivityIndicator accessibilityLabel="게시글 불러오는 중" />
        </View>
      </SafeAreaView>
    );
  }

  if (!post || notFound) {
    const errorType = notFound
      ? "not-found"
      : isAxiosError(error) && !error.response
        ? "network"
        : "server-error";

    return (
      <ErrorScreen
        error={errorType}
        title={notFound ? "게시글을 찾을 수 없어요" : undefined}
        onPress={notFound ? goBack : () => void refetch()}
        header={<PostDetailHeader onBack={goBack} />}
      />
    );
  }

  const publishedAt = formatSeoulDateTime(post.createdAt);
  const eventTime =
    post.kind === "lost"
      ? formatSeoulDateTime(post.time?.lastSeenAt)
      : formatSeoulDateTime(post.time?.foundAt);

  return (
    <SafeAreaView style={styles.screen}>
      {!fromMatch && <PostDetailHeader onBack={goBack} />}
      <ScrollView
        scrollEnabled={fromMatch}
        style={styles.scroll}
        contentContainerStyle={styles.content}
      >
        <View
          style={[
            styles.imageSection,
            fromMatch && { height: height * 0.49, backgroundColor: "#D9D9D9" },
          ]}
        >
          {post.hasImage && (post.kind === "lost" || publicFoundImagesEnabled) ? (
            <PostDetailImage key={post.id} postId={post.id} />
          ) : (
            <Text style={styles.note}>사진 미리보기 없음</Text>
          )}
          {fromMatch && (
            <View style={styles.matchHeader}>
              <PostDetailHeader onBack={goBack} />
            </View>
          )}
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

          {(post.zoneLabel || eventTime) && (
            <View style={styles.infoWrapper}>
              {post.zoneLabel && (
                <View style={styles.infoRow}>
                  <Text style={styles.label}>장소</Text>
                  <View style={styles.divider} />
                  <Text style={styles.value}>{zoneLabels[post.zoneLabel]}</Text>
                </View>
              )}
              {!!eventTime && (
                <View style={styles.infoRow}>
                  <Text style={styles.label}>시각</Text>
                  <View style={styles.divider} />
                  <Text style={styles.value}>{eventTime}</Text>
                </View>
              )}
            </View>
          )}
          <Text style={styles.body}>
            {post.description || "등록된 설명이 없습니다."}
          </Text>
        </View>
      </ScrollView>
      <PostDetailActions
        key={post.id}
        postId={post.id}
        matchingPost={fromMatch ? post : undefined}
      />
    </SafeAreaView>
  );
}

function PostDetailImage({ postId }: { postId: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) return <Text style={styles.note}>사진을 불러오지 못했어요.</Text>;

  return (
    <Image
      source={isMockApiEnabled
        ? require("../../../assets/matching/item.svg")
        : { uri: getPostImageUrl(postId) }}
      style={StyleSheet.absoluteFill}
      contentFit="contain"
      cachePolicy="none"
      accessibilityLabel="게시글에 첨부한 사진"
      onError={() => setFailed(true)}
    />
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#FFFFFF" },
  scroll: { flex: 1 },
  content: { paddingBottom: 48 },
  emptyContent: { padding: 20, gap: 16 },
  imageSection: {
    height: 320,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F2F2F2",
  },
  matchHeader: { position: "absolute", top: 0, left: 0, right: 0 },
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
  titleWrapper: { gap: 8 },
  infoWrapper: { gap: 8 },
});

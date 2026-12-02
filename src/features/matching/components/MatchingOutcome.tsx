import PostCard from "@/features/posts/components/PostCard";
import type { PostCreateDraft } from "@/features/posts/components/PostCreateSection";
import {
  zoneFilterLabels,
  type PublicPost,
  type ZoneLabel,
} from "@/features/posts/types";
import { formatSeoulDateTime } from "@/utils/dateTime";
import { Image } from "expo-image";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import type { MatchTime } from "../utils/matchTime";
import { MatchingButton } from "./MatchingControls";

export function MatchingResults({ posts }: { posts: readonly PublicPost[] }) {
  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.resultList}
      showsVerticalScrollIndicator={false}
    >
      {posts.length === 0 && <Text style={styles.body}>아직 매칭 후보가 없어요.</Text>}
      {posts.map((post) => (
        <View key={post.id} style={styles.resultList}>
          <PostCard post={post} variant="matching" />
          <View style={styles.divider} />
        </View>
      ))}
    </ScrollView>
  );
}

export function MatchingRegistration({
  draft,
  event,
  zone,
  onEdit,
}: {
  draft: PostCreateDraft;
  event: MatchTime;
  zone: ZoneLabel;
  onEdit: () => void;
}) {
  const dates =
    event.kind === "lost"
      ? [event.time.lastSeenAt, event.time.noticedMissingAt]
      : [event.time.foundAt];

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.registrationScroll}
    >
      <View style={styles.registration}>
        <View style={styles.centerText}>
          <Text accessibilityRole="header" style={styles.heading}>
            찾으시는 물건이 없나요?
          </Text>
          <Text style={styles.body}>
            작성한 내용은 임시 저장돼요. 게시글 등록은 아직 연결되지 않았어요.
          </Text>
        </View>
        <View style={styles.draftRow}>
          {draft.image ? (
            <Image
              source={{ uri: draft.image.uri }}
              style={styles.thumbnail}
              accessibilityLabel="첨부한 사진 미리보기"
            />
          ) : (
            <View style={styles.thumbnail} />
          )}
          <View style={styles.draftDetails}>
            <Text style={styles.draftTitle}>
              {draft.title.trim() || "습득물"}
            </Text>
            <Text style={styles.body}>{zoneFilterLabels[zone]}</Text>
            <Text style={styles.body}>
              {dates.map(formatSeoulDateTime).join(" ~ ")}
            </Text>
            {!!draft.description.trim() && (
              <Text style={styles.note}>{draft.description.trim()}</Text>
            )}
          </View>
        </View>
        <View style={styles.actions}>
          <MatchingButton label="수정하기" compact secondary onPress={onEdit} />
          <MatchingButton label="등록하기" compact disabled />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  centerText: { alignItems: "center", gap: 6 },
  heading: {
    fontFamily: "Pretendard-SemiBold",
    color: "#222222",
    fontSize: 20,
    textAlign: "center",
  },
  body: { fontFamily: "Pretendard-Regular", color: "#222222", fontSize: 14 },
  note: { fontFamily: "Pretendard-Regular", color: "#797979", fontSize: 13 },
  scroll: { flex: 1 },
  resultList: { gap: 16 },
  divider: { height: StyleSheet.hairlineWidth, backgroundColor: "#F2F2F2" },
  registrationScroll: {
    flexGrow: 1,
    justifyContent: "center",
    marginBottom: 72,
  },
  registration: { gap: 32 },
  draftRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  thumbnail: {
    width: 112,
    height: 112,
    borderRadius: 16,
    backgroundColor: "#D9D9D9",
  },
  draftDetails: { flex: 1, minWidth: 0, gap: 4 },
  draftTitle: {
    fontFamily: "Pretendard-SemiBold",
    color: "#222222",
    fontSize: 16,
  },
  actions: { flexDirection: "row", gap: 12 },
});

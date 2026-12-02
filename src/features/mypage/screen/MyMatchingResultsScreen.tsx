import PostFilterTabs from "@/components/ui/PostFilterTabs";
import { useMatchingAccountId } from "@/features/matching/hooks/useMatchingAttempt";
import {
  postFilterLabels,
  zoneFilterLabels,
  type PostFilter,
} from "@/features/posts/types";
import { useMatchingStore, type MatchingAttempt } from "@/stores/matchingStore";
import {
  formatSeoulDate,
  formatSeoulTime,
  toSeoulTimestamp,
} from "@/utils/dateTime";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AccountHeader from "../components/AccountHeader";

export default function MyMatchingResultsScreen() {
  const router = useRouter();
  const accountId = useMatchingAccountId();
  const [filter, setFilter] = useState<PostFilter>("all");
  const attempts = useMatchingStore((state) =>
    state.attemptsByAccount.get(accountId),
  );
  const results =
    filter === "all"
      ? (attempts ?? [])
      : (attempts?.filter((item) => item.kind === filter) ?? []);

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <AccountHeader
          title="내 매칭 결과"
          backLabel="마이페이지로 돌아가기"
          onBack={() => {
            if (router.canGoBack()) router.back();
            else router.replace("/(protected)/(tabs)/mypage");
          }}
        />
        <View style={styles.results}>
          <PostFilterTabs
            variant="compact"
            value={filter}
            onChange={setFilter}
          />
          <View>
            {results.map((item, index) => (
              <MatchingResultCard
                key={item.id}
                item={item}
                separated={index < results.length - 1}
                onOpen={() =>
                  router.push({
                    pathname: "/posts/match",
                    params: { kind: item.kind, attemptId: item.id },
                  })
                }
              />
            ))}
            {results.length === 0 && (
              <View style={styles.empty}>
                <Text accessibilityLiveRegion="polite" style={styles.emptyText}>
                  아직 매칭 결과가 없어요.
                </Text>
              </View>
            )}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function MatchingResultCard({
  item,
  separated,
  onOpen,
}: {
  item: MatchingAttempt;
  separated: boolean;
  onOpen: () => void;
}) {
  const { details, first, place } = item.draft;
  const date = formatSeoulDate(item.createdAt);
  const title =
    details.title.trim() || (item.kind === "found" ? "습득물" : "분실물");
  const location = place ? zoneFilterLabels[place.zone] : "구역 미입력";
  const time = formatSeoulTime(toSeoulTimestamp(first) ?? "");
  const actionLabel =
    item.status === "completed" ? "AI 매칭 결과보기" : "이어서 진행하기";

  return (
    <View style={[styles.card, separated && styles.separator]}>
      <View style={styles.summary}>
        <Text style={styles.date}>{date}</Text>
        <View style={styles.item}>
          {details.image ? (
            <Image
              source={{ uri: details.image.uri }}
              accessible={false}
              style={styles.thumbnail}
            />
          ) : (
            <View accessible={false} style={styles.thumbnail} />
          )}
          <View style={styles.details}>
            <View style={styles.copy}>
              <Text style={styles.title} numberOfLines={1}>
                {title}
              </Text>
              {!!details.description.trim() && (
                <Text style={styles.description} numberOfLines={2}>
                  {details.description}
                </Text>
              )}
            </View>
            <View
              style={styles.metadata}
              accessible
              accessibilityLabel={`${location}, ${time}, ${postFilterLabels[item.kind]}`}
            >
              <Text style={styles.metadataText}>{location}</Text>
              <Text style={styles.metadataText}>|</Text>
              <Text style={styles.metadataText}>{time}</Text>
              <Text style={styles.metadataText}>|</Text>
              <Text style={styles.metadataText}>
                {postFilterLabels[item.kind]}
              </Text>
            </View>
          </View>
        </View>
      </View>
      <Pressable
        accessible
        accessibilityRole="button"
        accessibilityLabel={`${title}, ${actionLabel}`}
        onPress={onOpen}
        style={styles.action}
      >
        <Text style={styles.actionLabel}>{actionLabel}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#FFFFFF", paddingHorizontal: 16 },
  content: { width: "100%", alignSelf: "center", gap: 20 },
  results: { gap: 4 },
  card: {
    justifyContent: "center",
    gap: 16,
    paddingVertical: 12,
  },
  separator: { borderBottomWidth: 1, borderBottomColor: "#F2F2F2" },
  summary: { gap: 12 },
  date: {
    width: "98%",
    alignSelf: "center",
    fontFamily: "Pretendard-Medium",
    fontSize: 16,
    lineHeight: 19,
    color: "#222222",
  },
  item: { flexDirection: "row", alignItems: "center", gap: 12 },
  thumbnail: {
    width: 88,
    height: 88,
    borderRadius: 12,
    backgroundColor: "#D9D9D9",
  },
  details: { flex: 1, gap: 20 },
  copy: { gap: 4 },
  title: {
    fontFamily: "Pretendard-SemiBold",
    fontSize: 16,
    lineHeight: 19,
    color: "#222222",
  },
  description: {
    fontFamily: "Pretendard-Medium",
    fontSize: 14,
    lineHeight: 17,
    color: "#222222",
  },
  metadata: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  metadataText: {
    fontFamily: "Pretendard-Regular",
    fontSize: 12,
    color: "#797979",
  },
  action: {
    minHeight: 48,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
    backgroundColor: "#222222",
  },
  actionLabel: {
    fontFamily: "Pretendard-SemiBold",
    fontSize: 16,
    lineHeight: 19,
    textAlign: "center",
    color: "#FFFFFF",
  },
  empty: { minHeight: 76, alignItems: "center", justifyContent: "center" },
  emptyText: {
    textAlign: "center",
    fontFamily: "Pretendard-Regular",
    fontSize: 14,
    color: "#797979",
  },
});

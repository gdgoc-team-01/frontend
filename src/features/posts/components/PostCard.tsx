import Icon from "@/components/Icon";
import { formatSeoulTime } from "@/utils/dateTime";
import { Link } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import {
  postFilterLabels,
  postKindLabels,
  zoneColors,
  zoneFilterLabels,
  type PublicPost,
} from "../types";

export default function PostCard({
  post,
  variant = "list",
}: {
  post: PublicPost;
  variant?: "list" | "matching" | "mypage";
}) {
  const isMatching = variant === "matching";
  const compact = variant !== "list";
  const eventTime = formatSeoulTime(
    post.kind === "lost" ? post.time?.lastSeenAt : post.time?.foundAt,
  );
  const zoneLabel = post.zoneLabel;

  return (
    <Link
      href={{
        pathname: "/posts/[id]",
        params: { id: post.id, ...(isMatching && { fromMatch: "1" }) },
      }}
      asChild
    >
      <Pressable
        accessibilityLabel={[
          postKindLabels[post.kind], post.title, zoneLabel && zoneFilterLabels[zoneLabel], "상세 보기",
        ].filter(Boolean).join(", ")}
        style={StyleSheet.flatten([styles.card, compact && styles.compactCard])}
      >
        <View style={[styles.image, styles.imagePlaceholder]} />
        <View style={styles.contents}>
          <View style={styles.infoWrapper}>
            <View style={styles.info}>
              <Text style={styles.name}>{post.title}</Text>

              <Text style={styles.description}>{post.description}</Text>
            </View>
            <View style={styles.arrow}>
              <Icon
                source={require("../../../assets/upper-bar-icons/next-icon.svg")}
                size={16}
              />
            </View>
          </View>

          <View style={styles.additionalInfoRow}>
            {zoneLabel && (
              <>
                <View style={styles.zoneRow}>
                  <View style={[styles.zoneColor, { backgroundColor: zoneColors[zoneLabel] }]} />
                  <Text style={styles.additionalInfo}>{zoneFilterLabels[zoneLabel]}</Text>
                </View>
                <View style={styles.additionalInfoDivider} />
              </>
            )}
            {!!eventTime && (
              <>
                <Text style={styles.additionalInfo}>{eventTime}</Text>
                <View style={styles.additionalInfoDivider} />
              </>
            )}
            <Text style={styles.additionalInfo}>
              {postFilterLabels[post.kind]}
            </Text>
          </View>
        </View>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    gap: 28,
    backgroundColor: "#FFFFFF",
  },
  image: { borderRadius: 12, width: 88, height: 88 },
  compactCard: { gap: 12 },
  imagePlaceholder: { backgroundColor: "#D9D9D9" },

  contents: { flex: 1, minWidth: 0, gap: 16, justifyContent: "center" },
  info: { gap: 4 },
  name: { fontSize: 16, fontWeight: 600, color: "#222222" },
  description: { fontSize: 14, fontWeight: 500, color: "#222222" },
  infoWrapper: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  arrow: { transform: [{ translateY: -2 }] },
  additionalInfoRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  additionalInfoDivider: { width: 1, height: 12, backgroundColor: "#797979" },
  additionalInfo: { fontSize: 12, fontWeight: 400, color: "#797979" },
  zoneColor: {
    width: 10,
    height: 10,
    borderRadius: 10,
  },
  zoneRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
});

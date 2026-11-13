import Icon from "@/components/Icon";
import { Link } from "expo-router";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { postFilterLabels, postKindLabels, type PublicPost } from "../types";

export default function PostCard({ post }: { post: PublicPost }) {
  return (
    <Link href={{ pathname: "/posts/[id]", params: { id: post.id } }} asChild>
      <Pressable
        accessibilityLabel={`${postKindLabels[post.kind]}, ${post.title}, ${post.zoneLabel}, 상세 보기`}
        style={styles.card}
      >
        <Image
          source={require("../../../assets/images/sample-map.jpg")}
          style={styles.image}
          resizeMode="contain"
        />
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
            <Text style={styles.additionalInfo}>{post.zoneLabel}</Text>
            <View style={styles.additionalInfoDivider} />
            <Text style={styles.additionalInfo}>
              {post.kind === "lost"
                ? post.time.lastSeenLabel
                : post.time.foundAtLabel}
            </Text>
            <View style={styles.additionalInfoDivider} />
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
});

import { Link } from "expo-router";
import { Pressable, StyleSheet, Text } from "react-native";
import { postKindLabels, type PublicPost } from "../types";

export default function PostCard({ post }: { post: PublicPost }) {
  return (
    <Link href={{ pathname: "/posts/[id]", params: { id: post.id } }} asChild>
      <Pressable
        accessibilityLabel={`${postKindLabels[post.kind]}, ${post.title}, ${post.zoneLabel}, 상세 보기`}
        style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      >
        <Text style={styles.kind}>{postKindLabels[post.kind]}</Text>
        <Text style={styles.title}>{post.title}</Text>
        <Text style={styles.zone}>{post.zoneLabel}</Text>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  card: { padding: 20, gap: 8, borderWidth: 1, borderColor: "#CBD5E1",
    borderRadius: 12, backgroundColor: "#FFFFFF", minHeight: 48 },
  pressed: { opacity: 0.65 },
  kind: { color: "#174EA6", fontWeight: "700", fontSize: 14 },
  title: { color: "#172033", fontSize: 18, fontWeight: "600" },
  zone: { color: "#475569", fontSize: 16 },
});

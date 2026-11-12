import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function AIMatchingSection() {
  const router = useRouter();
  return (
    <View>
      <Text accessibilityRole="header" style={styles.heading}>
        AI가 매칭해드려요
      </Text>
      <View style={styles.actions}>
        <Pressable
          onPress={() =>
            router.push({
              pathname: "/posts/create",
              params: { kind: "lost" },
            })
          }
          accessibilityRole="button"
          accessibilityHint="게시물 등록 화면으로 이동합니다."
          style={[styles.button, styles.lostButton]}
        >
          <Text style={styles.lostButtonText}>찾아요</Text>
        </Pressable>
        <Pressable
          onPress={() =>
            router.push({
              pathname: "/posts/create",
              params: { kind: "found" },
            })
          }
          accessibilityRole="button"
          accessibilityHint="게시물 등록 화면으로 이동합니다."
          style={[styles.button, styles.foundButton]}
        >
          <Text style={styles.foundButtonText}>주웠어요</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  heading: {
    fontSize: 22,
    fontWeight: "700",
    color: "#172033",
    textAlign: "center",
  },
  actions: { flexDirection: "row", gap: 12 },
  button: {
    flex: 1,
    minHeight: 60,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 12,
    paddingVertical: 18,
    borderRadius: 16,
  },
  lostButton: { backgroundColor: "#2563EB" },
  foundButton: { backgroundColor: "#EFF6FF" },
  lostButtonText: { color: "#FFFFFF", fontSize: 18, fontWeight: "700" },
  foundButtonText: { color: "#1D4ED8", fontSize: 18, fontWeight: "700" },
});

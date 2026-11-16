import Icon from "@/components/Icon";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function PostDetailActions() {
  const router = useRouter();
  // UI-only until an interest API is agreed; not persisted across screen visits.
  const [isInterested, setIsInterested] = useState(false);

  return (
    <View style={styles.actions}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={isInterested ? "관심 해제" : "관심 등록"}
        accessibilityState={{ selected: isInterested }}
        onPress={() => setIsInterested((previous) => !previous)}
        style={styles.interestButton}
      >
        <Icon
          source={
            isInterested
              ? require("../../../assets/home/selected-interesting-icon.svg")
              : require("../../../assets/home/interesting-icon.svg")
          }
          size={24}
        />
      </Pressable>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="채팅하기"
        accessibilityHint="채팅 탭으로 이동합니다."
        onPress={() => router.navigate("/(protected)/(tabs)/chat")}
        style={styles.chatButton}
      >
        <Text style={styles.chatButtonText}>채팅하기</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  actions: {
    flexDirection: "row",
    flexShrink: 0,
    gap: 12,
    paddingHorizontal: 16,
    alignItems: "center",
    paddingTop: 12,
    paddingBottom: 22,
    backgroundColor: "#FFFFFF",
    boxShadow: "0px -4px 12px 0px #CCCCCC66",
  },
  interestButton: {
    width: 28,
    height: 28,
    alignItems: "center",
    justifyContent: "center",
  },
  chatButton: {
    flex: 1,
    minHeight: 56,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
    backgroundColor: "#222222",
  },
  chatButtonText: { color: "#FFFFFF", fontSize: 16, fontWeight: "600" },
});

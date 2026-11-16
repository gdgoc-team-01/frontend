import Icon from "@/components/Icon";
import ReportBottomSheet from "@/components/ui/ReportBottomSheet";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";

export default function PostDetailHeader() {
  const router = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <View>
      <View style={styles.header}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="게시글 목록으로 돌아가기"
          onPress={() => router.dismissTo("/(protected)/(tabs)/posts")}
          style={styles.button}
        >
          <Icon
            source={require("../../../assets/upper-bar-icons/back-icon.svg")}
          />
        </Pressable>
        <View style={styles.actions}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="홈으로 이동"
            onPress={() => router.dismissTo("/(protected)/(tabs)")}
            style={styles.button}
          >
            <Icon
              source={require("../../../assets/upper-bar-icons/home-icon.svg")}
            />
          </Pressable>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="게시글 메뉴"
            accessibilityState={{ expanded: isMenuOpen }}
            onPress={() => setIsMenuOpen(!isMenuOpen)}
            style={styles.button}
          >
            <Icon
              source={require("../../../assets/upper-bar-icons/dot-icon.svg")}
            />
          </Pressable>
        </View>
      </View>
      <ReportBottomSheet
        visible={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  actions: { flexDirection: "row", gap: 4 },
  button: {
    width: 48,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
  },
});

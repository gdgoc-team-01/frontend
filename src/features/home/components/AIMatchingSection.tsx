import Icon from "@/components/Icon";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { memo } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

function AIMatchingSection() {
  const router = useRouter();

  return (
    <View>
      <Text accessibilityRole="header" style={styles.heading}>
        AI가 매칭해 드려요
      </Text>
      <View style={styles.actions}>
        <Pressable
          onPress={() =>
            router.push({
              pathname: "/posts/createPost",
              params: { kind: "lost" },
            })
          }
          accessibilityRole="button"
          accessibilityHint="게시물 등록 화면으로 이동합니다."
          style={styles.button}
        >
          <View style={styles.textSection}>
            <Icon
              source={require("../../../assets/home/find-hobanu-icon.svg")}
              size={40}
              boxSize={40}
            />
            <Text style={styles.buttonText}>찾아요</Text>
          </View>
          <Image
            source={require("../../../assets/upper-bar-icons/next-icon.svg")}
            style={styles.arrow}
            contentFit="contain"
            accessible={false}
          />
        </Pressable>
        <Pressable
          onPress={() =>
            router.push({
              pathname: "/posts/createPost",
              params: { kind: "found" },
            })
          }
          accessibilityRole="button"
          accessibilityHint="게시물 등록 화면으로 이동합니다."
          style={styles.button}
        >
          <View style={styles.textSection}>
            <Icon
              source={require("../../../assets/home/found-hobanu-icon.svg")}
              size={40}
              boxSize={40}
            />
            <Text style={styles.buttonText}>주웠어요</Text>
          </View>
          <Image
            source={require("../../../assets/upper-bar-icons/next-icon.svg")}
            style={styles.arrow}
            contentFit="contain"
            accessible={false}
          />
        </Pressable>
      </View>
    </View>
  );
}

export default memo(AIMatchingSection);

const styles = StyleSheet.create({
  heading: {
    fontFamily: "Pretendard-SemiBold",
    fontSize: 20,
    lineHeight: 24,
    color: "#222222",
    marginBottom: 12,
  },
  actions: { flexDirection: "row", gap: 12 },
  button: {
    flex: 1,
    minWidth: 0,
    minHeight: 66,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderRadius: 16,
    borderColor: "#E60000",
    borderWidth: 1,
    backgroundColor: "#FFFFFF",
    padding: 12,
    gap: 4,
  },
  buttonText: {
    fontFamily: "Pretendard-SemiBold",
    fontSize: 18,
    lineHeight: 22,
    color: "#222222",
    flexShrink: 1,
  },
  arrow: { width: 8, height: 16, flexShrink: 0 },
  textSection: {
    flexShrink: 1,
    flexDirection: "row",
    gap: 8,
    alignItems: "center",
  },
});

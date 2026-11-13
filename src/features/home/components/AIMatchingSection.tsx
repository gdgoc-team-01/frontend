import Icon from "@/components/Icon";
import { useRouter } from "expo-router";
import { memo } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

function AIMatchingSection() {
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
          style={styles.button}
        >
          <View style={styles.textSection}>
            <Text style={styles.buttonText}>찾아요</Text>
            <Icon
              source={require("../../../assets/upper-bar-icons/next-icon.svg")}
              size={16}
            ></Icon>
          </View>
          <View style={styles.iconSection}>
            <Icon
              source={require("../../../assets/icons/find-hobanu-icon.svg")}
              size={60}
              boxSize={60}
            />
          </View>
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
          style={styles.button}
        >
          <View style={styles.textSection}>
            <Text style={styles.buttonText}>주웠어요</Text>
            <Icon
              source={require("../../../assets/upper-bar-icons/next-icon.svg")}
              size={16}
            ></Icon>
          </View>
          <View style={styles.iconSection}>
            <Icon
              source={require("../../../assets/icons/find-hobanu-icon.svg")}
              size={60}
              boxSize={60}
            />
          </View>
        </Pressable>
      </View>
    </View>
  );
}

export default memo(AIMatchingSection);

const styles = StyleSheet.create({
  heading: {
    fontSize: 18,
    fontWeight: "700",
    color: "#222222",
    marginBottom: 12,
    marginLeft: 4,
  },
  actions: { flexDirection: "row", gap: 12 },
  button: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 16,
    borderColor: "#CCCCCC",
    borderWidth: 0.4,
    padding: 16,
    gap: 8,
  },
  buttonText: { fontSize: 18, fontWeight: "600" },
  iconSection: { alignSelf: "flex-start", transform: [{ translateX: -4 }] },
  textSection: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 8,
    alignItems: "center",
  },
});

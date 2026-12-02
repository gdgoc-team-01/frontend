import Icon from "@/components/Icon";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function AccountHeader({
  title,
  backLabel,
  onBack,
}: {
  title: string;
  backLabel: string;
  onBack: () => void;
}) {
  return (
    <View style={styles.slot}>
      <View style={styles.row}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={backLabel}
          hitSlop={8}
          onPress={onBack}
        >
          <Icon
            source={require("../../../assets/upper-bar-icons/post-create-back-icon.svg")}
            size={28}
            boxSize={28}
          />
        </Pressable>
        <Text accessibilityRole="header" style={styles.title}>
          {title}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  slot: { minHeight: 49, justifyContent: "flex-end" },
  row: { flexDirection: "row", alignItems: "center", gap: 8 },
  title: {
    fontFamily: "Pretendard-SemiBold",
    fontSize: 20,
    lineHeight: 24,
    color: "#222222",
  },
});

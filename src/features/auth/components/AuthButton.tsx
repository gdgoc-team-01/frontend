import { ActivityIndicator, Pressable, StyleSheet, Text } from "react-native";

type AuthButtonProps = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
};

export default function AuthButton({
  label,
  onPress,
  disabled = false,
  loading = false,
}: AuthButtonProps) {
  const unavailable = disabled || loading;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: unavailable, busy: loading }}
      disabled={unavailable}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        unavailable && styles.disabled,
        pressed && styles.pressed,
      ]}
    >
      {loading ? (
        <ActivityIndicator color="#FFFFFF" />
      ) : (
        <Text style={styles.label}>{label}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 44,
    padding: 16,
    borderRadius: 12,
    backgroundColor: "#222222",
    alignItems: "center",
    justifyContent: "center",
  },
  disabled: { backgroundColor: "#CCCCCC" },
  pressed: { opacity: 0.8 },
  label: {
    fontFamily: "Pretendard-SemiBold",
    fontSize: 16,
    lineHeight: 20,
    color: "#FFFFFF",
    textAlign: "center",
  },
});

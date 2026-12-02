import { Modal, Pressable, StyleSheet, Text, View } from "react-native";

export default function AccountConfirmation({
  title,
  onCancel,
  onConfirm,
}: {
  title: string;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  return (
    <Modal transparent visible animationType="fade" onRequestClose={onCancel}>
      <View style={styles.overlay}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="확인 창 닫기"
          onPress={onCancel}
          style={StyleSheet.absoluteFill}
        />
        <View accessibilityViewIsModal style={styles.dialog}>
          <Text accessibilityRole="header" style={styles.title}>
            {title}
          </Text>
          <View style={styles.actions}>
            <Pressable
              accessibilityRole="button"
              onPress={onConfirm}
              style={[styles.button, styles.confirm]}
            >
              <Text style={styles.confirmLabel}>네</Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              onPress={onCancel}
              style={[styles.button, styles.cancel]}
            >
              <Text style={styles.cancelLabel}>아니요</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#00000066",
  },
  dialog: {
    width: "86%",
    maxWidth: 304,
    minHeight: 135,
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    gap: 24,
  },
  title: {
    width: "89.5%",
    fontFamily: "Pretendard-SemiBold",
    fontSize: 16,
    color: "#222222",
    textAlign: "center",
  },
  actions: { width: "89.5%", flexDirection: "row", gap: 12 },
  button: {
    flex: 1,
    minHeight: 44,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
  },
  confirm: { backgroundColor: "#F2F2F2" },
  cancel: { backgroundColor: "#222222" },
  confirmLabel: {
    fontFamily: "Pretendard-Medium",
    fontSize: 16,
    color: "#797979",
  },
  cancelLabel: {
    fontFamily: "Pretendard-SemiBold",
    fontSize: 16,
    color: "#FFFFFF",
  },
});

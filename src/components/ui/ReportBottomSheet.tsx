import Icon from "@/components/Icon";
import BottomSheet, {
  BottomSheetBackdrop,
  BottomSheetView,
  type BottomSheetBackdropProps,
} from "@gorhom/bottom-sheet";
import { useCallback, useState } from "react";
import { Modal, Pressable, StyleSheet, Text } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type ReportBottomSheetProps = {
  visible: boolean;
  onClose: () => void;
  // The caller owns the report flow; no backend contract is assumed here.
  onReport?: () => void;
  bottomPadding?: number;
};

const snapPoints = ["20%"];

export default function ReportBottomSheet({
  visible,
  onClose,
  onReport,
  bottomPadding,
}: ReportBottomSheetProps) {
  const insets = useSafeAreaInsets();
  const [showUnavailableMessage, setShowUnavailableMessage] = useState(false);
  const renderBackdrop = useCallback(
    (props: BottomSheetBackdropProps) => (
      <BottomSheetBackdrop
        {...props}
        appearsOnIndex={0}
        disappearsOnIndex={-1}
        pressBehavior="close"
        accessibilityLabel="신고 메뉴 닫기"
      />
    ),
    [],
  );

  if (!visible) return null;

  return (
    <Modal transparent visible animationType="none" onRequestClose={onClose}>
      <GestureHandlerRootView style={styles.modal}>
        <BottomSheet
          index={0}
          snapPoints={snapPoints}
          enableDynamicSizing={false}
          enableOverDrag={false}
          enablePanDownToClose
          topInset={insets.top}
          onClose={onClose}
          backdropComponent={renderBackdrop}
          backgroundStyle={styles.background}
          handleIndicatorStyle={styles.handle}
        >
          <BottomSheetView
            style={[styles.content, { paddingBottom: bottomPadding ?? insets.bottom + 16 }]}
          >
            <Pressable
              accessibilityRole="button"
              onPress={() => {
                if (onReport) {
                  onReport();
                } else {
                  setShowUnavailableMessage(true);
                }
              }}
              style={styles.reportButton}
            >
              <Icon
                source={require("../../assets/home/warning-icon.svg")}
                size={28}
              />
              <Text style={styles.reportText}>신고하기</Text>
            </Pressable>
            {showUnavailableMessage && (
              <Text accessibilityRole="alert" style={styles.message}>
                신고 기능은 준비 중입니다. 신고가 전송되지 않았습니다.
              </Text>
            )}
          </BottomSheetView>
        </BottomSheet>
      </GestureHandlerRootView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modal: { flex: 1 },
  background: {
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  handle: { width: 51, backgroundColor: "#797979" },
  content: {
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    paddingRight: 16,
    paddingLeft: 16,
    paddingTop: 12,
  },
  reportButton: {
    flexDirection: "row",
    alignItems: "center",
    minHeight: 56,
    paddingVertical: 16,
    paddingHorizontal: 16,
    gap: 12,
    backgroundColor: "#f2f2f2",
    borderRadius: 12,
  },
  reportText: { fontSize: 16, fontWeight: 600, color: "#222222" },
  message: { fontSize: 16, lineHeight: 24, color: "#475569" },
});

import Icon from "@/components/Icon";
import { Image } from "expo-image";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type PostCreateCompleteScreenProps = {
  onBack: () => void;
  onHome: () => void;
  onPrimary?: () => void;
  primaryLabel?: string;
};

export default function PostCreateCompleteScreen({
  onBack,
  onHome,
  onPrimary = onHome,
  primaryLabel = "내가 쓴 글 확인하기",
}: PostCreateCompleteScreenProps) {
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.header}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="뒤로가기"
          hitSlop={8}
          onPress={onBack}
        >
          <Icon
            source={require("../../../assets/upper-bar-icons/back-icon.svg")}
            size={24}
            boxSize={24}
          />
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="홈으로 이동"
          hitSlop={8}
          onPress={onHome}
          style={styles.headerButton}
        >
          <Icon
            source={require("../../../assets/upper-bar-icons/home-icon.svg")}
            size={24}
            boxSize={24}
          />
        </Pressable>
      </View>
      <View style={styles.message}>
        <View style={styles.illustrationFrame}>
          <Image
            accessible={false}
            source={require("../../../assets/posts/post-create-complete.png")}
            contentFit="contain"
            style={styles.illustration}
          />
        </View>
        <Text accessibilityRole="header" style={styles.heading}>
          게시글 등록 완료!
        </Text>
      </View>

      <Pressable
        accessibilityRole="button"
        onPress={onPrimary}
        style={styles.confirmButton}
      >
        <Text style={styles.confirmLabel}>{primaryLabel}</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#FFFFFF", paddingHorizontal: 16 },
  message: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 24,
    transform: [{ translateY: -30 }],
  },
  illustrationFrame: { width: 140, height: 138, overflow: "hidden" },
  illustration: {
    position: "absolute",
    left: -16.3,
    top: -9.8,
    width: 172.6,
    height: 157.6,
  },
  heading: {
    fontFamily: "Pretendard-SemiBold",
    fontSize: 20,
    lineHeight: 24,
    color: "#222222",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingTop: 24,
    paddingBottom: 20,
  },
  headerButton: {
    width: 28,
    height: 28,
    alignItems: "center",
    justifyContent: "center",
  },
  homeIcon: { width: 20.02, height: 22.08 },
  confirmButton: {
    minHeight: 56,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
    backgroundColor: "#222222",
    marginBottom: 18,
  },
  confirmLabel: {
    fontFamily: "Pretendard-SemiBold",
    fontSize: 16,
    color: "#FFFFFF",
  },
  previewHeader: {
    width: "92%",
    alignSelf: "center",
    minHeight: 56,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  previewScroll: { flex: 1, width: "92%", alignSelf: "center" },
  previewContent: { gap: 12 },
  previewText: {
    fontFamily: "Pretendard-Regular",
    fontSize: 16,
    color: "#222222",
  },
  previewImage: { width: "100%", aspectRatio: 1 },
});

import { Image } from "expo-image";
import { Pressable, StyleSheet, Text, View } from "react-native";

const stageIcons = {
  time: require("../../../assets/matching/time.svg"),
  location: require("../../../assets/matching/location.svg"),
  details: require("../../../assets/matching/item.svg"),
};

export function MatchingHeader({
  title,
  onBack,
  onHome,
}: {
  title?: string;
  onBack: () => void;
  onHome: () => void;
}) {
  return (
    <View style={styles.header}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="뒤로가기"
        hitSlop={8}
        onPress={onBack}
      >
        <Image
          accessible={false}
          source={require("../../../assets/upper-bar-icons/post-create-back-icon.svg")}
          style={styles.backIcon}
        />
      </Pressable>
      {!!title && (
        <Text accessibilityRole="header" style={styles.heading}>
          {title}
        </Text>
      )}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="홈으로 이동"
        hitSlop={8}
        onPress={onHome}
        style={styles.homeButton}
      >
        <Image
          accessible={false}
          source={require("../../../assets/posts/post-create-complete-home.svg")}
          style={styles.homeIcon}
        />
      </Pressable>
    </View>
  );
}

export function MatchingProgress({ step }: { step: number }) {
  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 1, max: 3, now: step }}
      style={styles.progress}
    >
      {[1, 2, 3].map((index) => (
        <View
          key={index}
          style={[
            styles.progressSegment,
            index === step && styles.progressActive,
          ]}
        />
      ))}
    </View>
  );
}

export function MatchingPrompt({
  icon,
  text,
}: {
  icon: keyof typeof stageIcons;
  text: string;
}) {
  return (
    <View style={styles.prompt}>
      <Image
        accessible={false}
        source={stageIcons[icon]}
        style={styles.stageIcon}
      />
      <Text accessibilityRole="header" style={styles.heading}>
        {text}
      </Text>
    </View>
  );
}

export function MatchingButton({
  label,
  onPress,
  disabled = false,
  secondary = false,
  compact = false,
}: {
  label: string;
  onPress?: () => void;
  disabled?: boolean;
  secondary?: boolean;
  compact?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={[
        styles.button,
        compact && styles.compact,
        secondary && styles.secondary,
        disabled && styles.disabled,
      ]}
    >
      <Text style={[styles.buttonLabel, secondary && styles.muted]}>
        {label}
      </Text>
    </Pressable>
  );
}

export function MatchingSelect({
  value,
  placeholder,
  label,
  onPress,
}: {
  value?: string;
  placeholder: string;
  label: string;
  onPress?: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${label}, ${value ?? placeholder}`}
      accessibilityState={{ disabled: !onPress }}
      disabled={!onPress}
      style={styles.select}
      onPress={onPress}
    >
      <View style={styles.selectContent}>
        <Text style={[styles.selectLabel, !value && styles.muted]}>
          {value ?? placeholder}
        </Text>
        <Image
          accessible={false}
          source={require("../../../assets/matching/down.svg")}
          style={styles.downIcon}
        />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  header: {
    minHeight: 60,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  backIcon: { width: 28, height: 28 },
  homeButton: {
    width: 28,
    height: 28,
    alignItems: "center",
    justifyContent: "center",
  },
  homeIcon: { width: 20.02, height: 22.08 },
  heading: {
    fontFamily: "Pretendard-SemiBold",
    fontSize: 20,
    lineHeight: 24,
    color: "#222222",
    flexShrink: 1,
  },
  progress: { flexDirection: "row", gap: 8 },
  progressSegment: {
    flex: 1,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#F2F2F2",
  },
  progressActive: { backgroundColor: "#E60000" },
  prompt: { flexDirection: "row", alignItems: "center", gap: 8 },
  stageIcon: { width: 32, height: 32 },
  button: {
    minHeight: 56,
    width: "100%",
    minWidth: 0,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#222222",
    marginBottom: 16,
  },
  compact: { flex: 1, minHeight: 44 },
  secondary: { backgroundColor: "#F2F2F2" },
  disabled: { backgroundColor: "#C9C9C9" },
  buttonLabel: {
    fontFamily: "Pretendard-SemiBold",
    fontSize: 16,
    color: "#FFFFFF",
    textAlign: "center",
  },
  select: {
    flexGrow: 1,
    flexBasis: 0,
    minHeight: 54,
    backgroundColor: "#F2F2F2",
    borderRadius: 12,
    justifyContent: "center",
  },
  selectContent: {
    minWidth: 0,
    width: "82%",
    alignSelf: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 6,
  },
  selectLabel: {
    fontFamily: "Pretendard-Regular",
    fontSize: 16,
    color: "#222222",
    flexShrink: 1,
  },
  downIcon: { width: 16, height: 8 },
  muted: { color: "#797979" },
});

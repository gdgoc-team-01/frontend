import { Image } from "expo-image";
import { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";
import Animated, {
  cancelAnimation,
  Easing,
  Extrapolation,
  interpolate,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
  type SharedValue,
} from "react-native-reanimated";
import { MatchingHeader } from "./MatchingControls";

const frames = [
  require("../../../assets/matching/loading-start.png"),
  require("../../../assets/matching/loading-flow.png"),
  require("../../../assets/matching/loading-breathe.png"),
  require("../../../assets/matching/loading-return.png"),
];
const transitionDurations = [1600, 1800, 1600, 1800];
const label = "AI가 유사한 게시글을 찾고 있어요.";

export function MatchingLoading({
  onBack,
  onHome,
}: {
  onBack: () => void;
  onHome: () => void;
}) {
  const progress = useSharedValue(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const easing = Easing.inOut(Easing.ease);
    const transitions = transitionDurations.map((duration, index) =>
      withTiming(index + 1, { duration, easing }),
    );
    progress.value = withRepeat(withSequence(...transitions), -1);
    return () => cancelAnimation(progress);
  }, [progress, reducedMotion]);

  return (
    <View style={styles.screen}>
      <View
        accessible
        accessibilityRole="progressbar"
        accessibilityLabel={label}
        accessibilityLiveRegion="polite"
        style={styles.body}
      >
        <View style={styles.orb}>
          {reducedMotion ? (
            <Image source={frames[0]} style={styles.image} accessible={false} />
          ) : (
            frames.map((_, index) => (
              <AnimationFrame key={index} index={index} progress={progress} />
            ))
          )}
        </View>
        <Text style={styles.label}>{label}</Text>
      </View>
      <View style={styles.header}>
        <MatchingHeader onBack={onBack} onHome={onHome} />
      </View>
    </View>
  );
}

function AnimationFrame({
  index,
  progress,
}: {
  index: number;
  progress: SharedValue<number>;
}) {
  const opacity = useAnimatedStyle(() => ({
    opacity: index === 0
      ? interpolate(progress.value, [0, 1, 3, 4], [1, 0, 0, 1], Extrapolation.CLAMP)
      : interpolate(progress.value, [index - 1, index, index + 1], [0, 1, 0], Extrapolation.CLAMP),
  }));

  return (
    <Animated.View style={[StyleSheet.absoluteFill, opacity]}>
      <Image source={frames[index]} style={styles.image} accessible={false} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  body: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 24,
    transform: [{ translateY: -32 }],
  },
  orb: { width: 240, height: 240 },
  image: { width: 240, height: 240 },
  label: {
    fontFamily: "Pretendard-Medium",
    fontSize: 20,
    lineHeight: 24,
    color: "#222222",
    textAlign: "center",
  },
  header: { position: "absolute", top: 0, left: 0, right: 0 },
});

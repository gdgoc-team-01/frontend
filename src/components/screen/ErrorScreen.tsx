import { Image, type ImageProps } from "expo-image";
import type { ReactNode } from "react";
import { Button, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type ErrorType = "network" | "not-found" | "server-error" | "service-checking";

type ErrorScreenContent = {
  title: string;

  icon: NonNullable<ImageProps["source"]>;
  buttonLabel: string;
};

export type ErrorScreenProps = Partial<ErrorScreenContent> & {
  error: ErrorType;
  onPress: () => void;
  header?: ReactNode;
};

const errorContent = {
  network: {
    title: "페이지를 찾을 수 없어요",
    icon: require("../../assets/error/network-error-icon.svg"),
    buttonLabel: "다시 시도",
  },
  "not-found": {
    title: "페이지를 찾을 수 없어요",
    icon: require("../../assets/error/page-not-found-icon.svg"),
    buttonLabel: "뒤로 가기",
  },
  "server-error": {
    title: "일시적인 오류가 발생했어요",
    icon: require("../../assets/error/server-error-icon.svg"),
    buttonLabel: "다시 시도",
  },
  "service-checking": {
    title: "서비스 점검 중이에요",
    icon: require("../../assets/error/service-checking-icon.svg"),
    buttonLabel: "다시 확인",
  },
} satisfies Record<ErrorType, ErrorScreenContent>;

export default function ErrorScreen({
  error,
  title,
  icon,
  buttonLabel,
  onPress,
  header,
}: ErrorScreenProps) {
  const defaults = errorContent[error];

  return (
    <SafeAreaView edges={["top"]} style={styles.screen}>
      {header}
      <View style={styles.container}>
        <Image
          source={icon ?? defaults.icon}
          style={styles.icon}
          contentFit="contain"
          accessible={false}
        />
        <Text accessibilityRole="header" style={styles.title}>
          {title ?? defaults.title}
        </Text>
        <Button title={buttonLabel ?? defaults.buttonLabel} onPress={onPress} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#FFFFFF" },
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  icon: { width: 180, height: 125, maxWidth: "100%" },
  title: {
    fontFamily: "Pretendard-SemiBold",
    fontSize: 20,
    color: "#222222",
    textAlign: "center",
  },
  description: {
    fontFamily: "Pretendard-Regular",
    fontSize: 16,
    color: "#595959",
    textAlign: "center",
  },
});

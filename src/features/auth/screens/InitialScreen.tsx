import { isMockApiEnabled } from "@/lib/apiMode";
import { useAuthStore } from "@/stores/isLoggedInStore";
import { Image } from "expo-image";
import { useLocalSearchParams, useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { openGoogleLogin } from "../api/googleLogin";
import AuthButton from "../components/AuthButton";

export default function InitialScreen() {
  const router = useRouter();
  const setAuthenticated = useAuthStore((state) => state.setAuthenticated);
  const { error } = useLocalSearchParams<{ error?: string }>();
  const { height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const [isOpening, setIsOpening] = useState(false);
  const [googleLoginFailed, setGoogleLoginFailed] = useState(false);
  const loginFailed = googleLoginFailed || error === "login-failed";

  async function openLogin() {
    if (isOpening) return;

    if (isMockApiEnabled) {
      setAuthenticated();
      return;
    }

    setIsOpening(true);
    setGoogleLoginFailed(false);
    if (error === "login-failed") router.setParams({ error: undefined });

    try {
      if (await openGoogleLogin()) setAuthenticated();
    } catch {
      setGoogleLoginFailed(true);
    } finally {
      setIsOpening(false);
    }
  }

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar style="dark" />
      <View
        style={[
          styles.content,
          {
            paddingTop: Math.max(24, height / 2 - 210 - insets.top),
            paddingBottom: 24,
          },
        ]}
      >
        <Image
          source={require("../../../assets/auth/entry-brand.png")}
          style={styles.brand}
          contentFit="contain"
          accessible
          accessibilityLabel="호반우레이더"
        />
        <View style={styles.footer}>
          {loginFailed && (
            <Text
              accessibilityRole="alert"
              accessibilityLiveRegion="polite"
              style={styles.loginError}
            >
              로그인에 실패하였습니다. 다시 시도해 주세요.
            </Text>
          )}
          <AuthButton
            label={isMockApiEnabled ? "UI 미리보기 시작" : "경북대학교 계정으로 로그인"}
            loading={isOpening}
            onPress={() => void openLogin()}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#FFFFFF" },
  content: { flex: 1, paddingHorizontal: 16 },
  brand: { width: 238, height: 206, alignSelf: "center" },
  footer: {
    width: "100%",
    maxWidth: 420,
    alignSelf: "center",
    marginTop: "auto",
    gap: 12,
  },
  loginError: {
    fontFamily: "Pretendard-Regular",
    fontSize: 14,
    lineHeight: 17,
    color: "#E60000",
    textAlign: "center",
  },
});

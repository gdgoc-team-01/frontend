import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useRef, useState, type ComponentRef } from "react";
import {
  Alert,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import AuthButton from "../components/AuthButton";
import LoginField from "../components/LoginField";

export default function LoginScreen() {
  const router = useRouter();
  const { height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const passwordRef = useRef<ComponentRef<typeof TextInput>>(null);
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  // UI selection only; persistent ID storage will follow the approved auth flow.
  const [rememberIdentifier, setRememberIdentifier] = useState(false);
  const canSubmit = identifier.trim().length > 0 && password.length > 0;

  function handleSubmit() {
    if (!canSubmit) return;
    Keyboard.dismiss();
    setPassword("");
    // UI preview only: no authentication, mail delivery or credential persistence.
    router.push("/(auth)/verify");
  }

  function handleAccountHelp(kind: "identifier" | "password") {
    Alert.alert(
      kind === "identifier" ? "아이디 찾기" : "비밀번호 찾기",
      "현재 계정 찾기를 이용할 수 없습니다. 잠시 후 다시 시도해 주세요.",
    );
  }

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar style="dark" />
      <KeyboardAvoidingView
        style={styles.keyboardArea}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <View style={styles.content}>
          <View style={styles.container}>
            <Image
              source={require("../../../assets/auth/login-brand.png")}
              style={styles.brand}
              contentFit="contain"
              accessible
              accessibilityLabel="호반우레이더"
            />

            <View style={styles.form}>
              <LoginField
                label="아이디"
                placeholder="ID"
                value={identifier}
                onChangeText={setIdentifier}
                keyboardType="email-address"
                autoComplete="username"
                textContentType="username"
                returnKeyType="next"
                submitBehavior="submit"
                onSubmitEditing={() => passwordRef.current?.focus()}
              />
              <LoginField
                inputRef={passwordRef}
                label="비밀번호"
                placeholder="Password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                autoComplete="current-password"
                textContentType="password"
                returnKeyType="go"
                onSubmitEditing={handleSubmit}
              />

              <Pressable
                accessibilityRole="checkbox"
                accessibilityLabel="아이디 기억하기"
                accessibilityState={{ checked: rememberIdentifier }}
                onPress={() => setRememberIdentifier((current) => !current)}
                style={styles.rememberRow}
              >
                <View
                  style={[
                    styles.checkbox,
                    rememberIdentifier && styles.checkboxSelected,
                  ]}
                >
                  {rememberIdentifier && (
                    <Image
                      source={require("../../../assets/auth/check.svg")}
                      style={styles.checkmark}
                      contentFit="contain"
                      accessible={false}
                    />
                  )}
                </View>
                <Text style={styles.rememberLabel}>아이디 기억하기</Text>
              </Pressable>

              <AuthButton
                label="로그인"
                disabled={!canSubmit}
                onPress={handleSubmit}
              />
            </View>

            <View style={styles.recoveryRow}>
              <Pressable
                accessibilityRole="button"
                onPress={() => handleAccountHelp("identifier")}
                style={styles.recoveryButton}
              >
                <Text style={styles.recoveryLabel}>아이디 찾기</Text>
              </Pressable>
              <Text accessible={false} style={styles.recoveryLabel}>
                |
              </Text>
              <Pressable
                accessibilityRole="button"
                onPress={() => handleAccountHelp("password")}
                style={styles.recoveryButton}
              >
                <Text style={styles.recoveryLabel}>비밀번호 찾기</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#F2F2F2" },
  keyboardArea: { flex: 1 },
  content: {
    flex: 1,
    paddingHorizontal: 16,
    paddingBottom: 24,
    paddingTop: 90,
  },
  container: { width: "100%", maxWidth: 420, alignSelf: "center" },
  brand: { width: 148, height: 116, alignSelf: "center", marginBottom: 50 },
  form: { gap: 12 },
  rememberRow: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 4,
    paddingHorizontal: 4,
    minHeight: 44,
    marginVertical: -14,
  },
  checkbox: {
    width: 16,
    height: 16,
    borderRadius: 4,
    borderWidth: 0.4,
    borderColor: "#CCCCCC",
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  checkboxSelected: { backgroundColor: "#E60000", borderColor: "#E60000" },
  checkmark: { width: 12, height: 11 },
  rememberLabel: {
    fontFamily: "Pretendard-Regular",
    fontSize: 12,
    lineHeight: 16,
    color: "#919191",
  },
  recoveryRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginTop: 2,
  },
  recoveryButton: { minHeight: 44, minWidth: 44, justifyContent: "center" },
  recoveryLabel: {
    fontFamily: "Pretendard-Regular",
    fontSize: 12,
    lineHeight: 16,
    color: "#797979",
  },
});

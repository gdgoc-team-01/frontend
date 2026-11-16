import { useAuthStore } from "@/stores/isLoggedInStore";
import { useState } from "react";
import { Keyboard, StyleSheet, Text, View } from "react-native";
import AuthButton from "../components/AuthButton";
import AuthStepLayout from "../components/AuthStepLayout";
import LoginField from "../components/LoginField";
import { mockUser } from "../mocks/auth";

export default function NicknameScreen() {
  // Figma's sample suggestion; replace with approved nickname suggestions later.
  const [nickname, setNickname] = useState("달리는 사막 여우");
  const [error, setError] = useState<string | null>(null);
  const nicknameLength = [...nickname.trim()].length;
  const canSubmit = nicknameLength > 0 && nicknameLength <= 12;
  const isLoggedIn = useAuthStore((state) => state.setAuthenticated);

  function handleSubmit() {
    if (!canSubmit) return;
    Keyboard.dismiss();
    // No fabricated user/session: account creation awaits the approved auth API.
    isLoggedIn(mockUser);
  }

  return (
    <AuthStepLayout fallbackPath="/(auth)/verify" referenceTop={341}>
      <Text accessibilityRole="header" style={styles.title}>
        닉네임을 적어주세요
      </Text>
      <View style={styles.form}>
        <LoginField
          label="닉네임, 12자 이내"
          placeholder="12자 이내"
          value={nickname}
          onChangeText={(value) => {
            setNickname(value);
            setError(null);
          }}
          autoComplete="off"
          textContentType="nickname"
          returnKeyType="done"
          onSubmitEditing={handleSubmit}
        />
        {(error || nicknameLength > 12) && (
          <Text
            accessibilityRole="alert"
            accessibilityLiveRegion="polite"
            style={styles.error}
          >
            {nicknameLength > 12
              ? "닉네임은 12자 이내로 입력해 주세요."
              : error}
          </Text>
        )}
        <AuthButton
          label="시작하기"
          disabled={!canSubmit}
          onPress={handleSubmit}
        />
      </View>
    </AuthStepLayout>
  );
}

const styles = StyleSheet.create({
  title: {
    fontFamily: "Pretendard-SemiBold",
    fontSize: 18,
    lineHeight: 24,
    color: "#222222",
    paddingHorizontal: 4,
    marginBottom: 16,
  },
  form: { gap: 16, marginBottom: 16 },
  error: {
    fontFamily: "Pretendard-Regular",
    fontSize: 12,
    lineHeight: 18,
    color: "#E60000",
  },
});

import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  AppState,
  Keyboard,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import AuthButton from "../components/AuthButton";
import AuthStepLayout from "../components/AuthStepLayout";
import LoginField from "../components/LoginField";
import {
  formatVerificationTime,
  getRemainingSeconds,
  VERIFICATION_PREVIEW_DURATION_MS,
} from "../utils/verificationTime";

export default function VerifyScreen() {
  const router = useRouter();
  const [code, setCode] = useState("");
  const [deadline, setDeadline] = useState(
    () => Date.now() + VERIFICATION_PREVIEW_DURATION_MS,
  );
  const [remaining, setRemaining] = useState(180);
  const [error, setError] = useState<string | null>(null);
  const expired = remaining === 0;
  const canSubmit = !expired && /^[0-9]{6}$/.test(code);

  useEffect(() => {
    const update = () =>
      setRemaining(getRemainingSeconds(deadline, Date.now()));
    update();
    const interval = setInterval(update, 1000);
    const subscription = AppState.addEventListener("change", (state) => {
      if (state === "active") update();
    });
    return () => {
      clearInterval(interval);
      subscription.remove();
    };
  }, [deadline]);

  function handleSubmit() {
    if (Date.now() >= deadline) {
      setRemaining(0);
      setError("입력 시간이 만료되었어요. 인증 메일을 다시 요청해 주세요.");
      return;
    }
    if (!canSubmit) return;
    Keyboard.dismiss();
    setCode("");
    // UI preview only: this navigation does not verify a code or authenticate a user.
    router.push("/(auth)/nickname");
  }

  function handleResend() {
    // UI preview only: resets the displayed timer without sending email.
    setDeadline(Date.now() + VERIFICATION_PREVIEW_DURATION_MS);
    setRemaining(180);
    setCode("");
    setError(null);
  }

  return (
    <AuthStepLayout fallbackPath="/(auth)/login" referenceTop={327.5}>
      <View style={styles.heading}>
        <Text accessibilityRole="header" style={styles.title}>
          인증코드 입력
        </Text>
        <Text style={styles.description}>
          경북대학교 계정으로 전송된 인증코드를 입력해 주세요.
        </Text>
      </View>
      <View style={styles.form}>
        <LoginField
          label="인증코드, 숫자 6자리"
          value={code}
          onChangeText={(value) => {
            setCode(value.replace(/[^0-9]/g, "").slice(0, 6));
            setError(null);
          }}
          keyboardType="number-pad"
          maxLength={6}
          autoComplete="one-time-code"
          textContentType="oneTimeCode"
          returnKeyType="done"
          onSubmitEditing={handleSubmit}
          trailing={
            <Text
              accessibilityLabel={`입력 남은 시간 ${formatVerificationTime(remaining)}`}
              style={[styles.timer, expired && styles.expired]}
            >
              {formatVerificationTime(remaining)}
            </Text>
          }
        />
        {(error || expired) && (
          <Text
            accessibilityRole="alert"
            accessibilityLiveRegion="polite"
            style={styles.error}
          >
            {error ??
              "입력 시간이 만료되었어요. 인증 메일을 다시 요청해 주세요."}
          </Text>
        )}
        <AuthButton label="입력 완료" onPress={handleSubmit} />
      </View>
      <View style={styles.resendRow}>
        <Text style={styles.resendLabel}>인증 메일을 받지 못했나요?</Text>
        <Pressable
          accessibilityRole="button"
          onPress={handleResend}
          style={styles.resendButton}
        >
          <Text style={[styles.resendLabel, styles.underline]}>
            인증 메일 재발송
          </Text>
        </Pressable>
      </View>
    </AuthStepLayout>
  );
}

const styles = StyleSheet.create({
  heading: { paddingHorizontal: 4, gap: 4, marginBottom: 20 },
  title: {
    fontFamily: "Pretendard-SemiBold",
    fontSize: 20,
    lineHeight: 24,
    color: "#222222",
  },
  description: {
    fontFamily: "Pretendard-Regular",
    fontSize: 14,
    lineHeight: 20,
    color: "#222222",
  },
  form: { gap: 16 },
  timer: {
    fontFamily: "Pretendard-Regular",
    fontSize: 16,
    lineHeight: 24,
    color: "#222222",
    fontVariant: ["tabular-nums"],
  },
  expired: { color: "#E60000" },
  error: {
    fontFamily: "Pretendard-Regular",
    fontSize: 12,
    lineHeight: 18,
    color: "#E60000",
  },
  resendRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "center",
    columnGap: 4,
    marginTop: 2,
  },
  resendButton: { minHeight: 44, justifyContent: "center" },
  resendLabel: {
    fontFamily: "Pretendard-Regular",
    fontSize: 12,
    lineHeight: 16,
    color: "#797979",
  },
  underline: { textDecorationLine: "underline" },
});

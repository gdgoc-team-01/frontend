import { useAccountStore } from "@/stores/accountStore";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AccountHeader from "../components/AccountHeader";
import AccountProfile from "../components/AccountProfile";

export default function EditNicknameScreen() {
  const router = useRouter();
  const savedNickname = useAccountStore((state) => state.accountInfo.nickname);
  const setNickname = useAccountStore((state) => state.setNickname);
  const [nickname, setDraft] = useState(savedNickname);
  const trimmedNickname = nickname.trim();
  const tooLong = [...trimmedNickname].length > 12;
  const canSave = trimmedNickname.length > 0 && !tooLong;

  function goBack() {
    if (router.canGoBack()) router.back();
    else router.replace("/mypage/account");
  }

  function handleSave() {
    if (!canSave) return;
    Keyboard.dismiss();
    setNickname(trimmedNickname);
    goBack();
  }

  return (
    <SafeAreaView style={styles.screen}>
      <KeyboardAvoidingView
        style={styles.screen}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.content}>
            <AccountHeader
              title="닉네임"
              backLabel="계정 화면으로 돌아가기"
              onBack={goBack}
            />
            <AccountProfile variant="nickname" userName={savedNickname} />
            <View style={styles.form}>
              <View style={styles.field}>
                <Text style={styles.label}>닉네임</Text>
                <View style={styles.inputFrame}>
                  <TextInput
                    accessibilityLabel="닉네임, 12자 이내"
                    autoCapitalize="none"
                    autoCorrect={false}
                    value={nickname}
                    onChangeText={setDraft}
                    returnKeyType="done"
                    onSubmitEditing={handleSave}
                    style={styles.input}
                  />
                </View>
                {tooLong && (
                  <Text accessibilityRole="alert" style={styles.error}>
                    닉네임은 12자 이내로 입력해 주세요.
                  </Text>
                )}
              </View>
              <Pressable
                accessibilityRole="button"
                accessibilityState={{ disabled: !canSave }}
                disabled={!canSave}
                onPress={handleSave}
                style={[styles.saveButton, !canSave && styles.disabled]}
              >
                <Text style={styles.saveLabel}>수정하기</Text>
              </Pressable>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#FFFFFF" },
  content: { width: "92%", alignSelf: "center", gap: 20 },
  form: { gap: 12 },
  field: { gap: 8 },
  label: {
    fontFamily: "Pretendard-Medium",
    fontSize: 16,
    lineHeight: 19,
    color: "#222222",
  },
  inputFrame: {
    minHeight: 52,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 0.4,
    borderColor: "#ACACAC",
    borderRadius: 12,
    backgroundColor: "#F2F2F2",
    paddingHorizontal: 8,
  },
  input: {
    minHeight: 44,
    width: "100%",
    fontFamily: "Pretendard-Regular",
    fontSize: 16,
    color: "#222222",
  },
  error: {
    fontFamily: "Pretendard-Regular",
    fontSize: 12,
    color: "#B00020",
  },
  saveButton: {
    minHeight: 52,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
    backgroundColor: "#222222",
  },
  disabled: { backgroundColor: "#C9C9C9" },
  saveLabel: {
    fontFamily: "Pretendard-SemiBold",
    fontSize: 16,
    color: "#FFFFFF",
  },
});

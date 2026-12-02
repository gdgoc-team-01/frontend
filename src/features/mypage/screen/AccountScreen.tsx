import { useAccountStore } from "@/stores/accountStore";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AccountConfirmation from "../components/AccountConfirmation";
import AccountHeader from "../components/AccountHeader";
import AccountProfile from "../components/AccountProfile";

const chevron = require("../../../assets/mypage/chevron.svg");

const confirmations = {
  logout: {
    title: "로그아웃하시겠습니까?",
    notice: "로그아웃 기능은 준비 중이에요.",
  },
  withdrawal: {
    title: "정말 탈퇴하겠습니까?",
    notice: "계정 탈퇴 기능은 준비 중이에요.",
  },
};

type AccountAction = keyof typeof confirmations;

export default function AccountScreen() {
  const router = useRouter();
  const accountInfo = useAccountStore((state) => state.accountInfo);
  const [action, setAction] = useState<AccountAction | null>(null);
  const [notice, setNotice] = useState("");

  function openConfirmation(nextAction: AccountAction) {
    setNotice("");
    setAction(nextAction);
  }

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <AccountHeader
            title="계정"
            backLabel="마이페이지로 돌아가기"
            onBack={() => {
              if (router.canGoBack()) router.back();
              else router.replace("/(protected)/(tabs)/mypage");
            }}
          />
          <AccountProfile userName={accountInfo.nickname} />

          <View style={styles.card}>
            <View style={styles.cardContent}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={`닉네임 수정, 현재 닉네임 ${accountInfo.nickname}`}
                hitSlop={12}
                onPress={() => router.push("/mypage/nickname")}
                style={styles.row}
              >
                <Text style={styles.label}>닉네임</Text>
                <Text style={styles.value}>{accountInfo.nickname}</Text>
              </Pressable>
              <View style={styles.row}>
                <Text style={styles.label}>로그인 정보</Text>
                <Text style={styles.value}>경북대학교 계정</Text>
              </View>
              <Pressable
                accessibilityRole="button"
                hitSlop={12}
                onPress={() => openConfirmation("logout")}
                style={styles.row}
              >
                <Text style={styles.label}>로그아웃</Text>
                <Image
                  source={chevron}
                  style={styles.chevron}
                  accessible={false}
                />
              </Pressable>
              <Pressable
                accessibilityRole="button"
                hitSlop={12}
                onPress={() => openConfirmation("withdrawal")}
                style={styles.row}
              >
                <Text style={styles.label}>계정 탈퇴</Text>
                <Image
                  source={chevron}
                  style={styles.chevron}
                  accessible={false}
                />
              </Pressable>
            </View>
          </View>
          {!!notice && (
            <Text accessibilityRole="alert" style={styles.value}>
              {notice}
            </Text>
          )}
        </View>
      </ScrollView>
      {action && (
        <AccountConfirmation
          title={confirmations[action].title}
          onCancel={() => setAction(null)}
          onConfirm={() => {
            setNotice(confirmations[action].notice);
            setAction(null);
          }}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#F2F2F2" },
  content: { width: "92%", alignSelf: "center", gap: 20 },
  card: {
    minHeight: 204,
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
  },
  cardContent: { width: "89%", alignSelf: "center", gap: 32 },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  label: {
    fontFamily: "Pretendard-Medium",
    fontSize: 16,
    lineHeight: 19,
    color: "#222222",
  },
  value: {
    flexShrink: 1,
    textAlign: "right",
    fontFamily: "Pretendard-Medium",
    fontSize: 16,
    lineHeight: 19,
    color: "#797979",
  },
  chevron: { width: 9, height: 17 },
});

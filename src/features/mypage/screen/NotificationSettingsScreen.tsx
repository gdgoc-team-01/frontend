import { useAccountStore } from "@/stores/accountStore";
import { useRouter } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AccountHeader from "../components/AccountHeader";

const settings = [
  {
    key: "pushNotification",
    label: "푸시 알림",
    description: "기기 권한 알림 설정",
  },
  {
    key: "matchingNotification",
    label: "새로운 매칭 글 알림",
    description: "신규 매칭, 유사 게시글 등록, 매칭 업데이트",
  },
  {
    key: "chatNotification",
    label: "채팅 알림",
    description: "새 메시지, 답장, 채팅 요청",
  },
] as const;

export default function NotificationSettingsScreen() {
  const router = useRouter();
  const notificationState = useAccountStore((state) => state.notificationState);
  const changeNotificationState = useAccountStore(
    (state) => state.changeNotificationState,
  );

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <AccountHeader
          title="알림 설정"
          backLabel="마이페이지로 돌아가기"
          onBack={() => {
            if (router.canGoBack()) router.back();
            else router.replace("/(protected)/(tabs)/mypage");
          }}
        />
        <View>
          {settings.map(({ key, label, description }, index) => {
            const checked = notificationState[key];
            return (
              <Pressable
                key={key}
                accessibilityRole="switch"
                accessibilityLabel={label}
                accessibilityHint={description}
                accessibilityState={{ checked }}
                onPress={() => {
                  changeNotificationState(key);
                }}
                style={[
                  styles.row,
                  index < settings.length - 1 && styles.separator,
                ]}
              >
                <View style={styles.rowText}>
                  <Text style={styles.label}>{label}</Text>
                  <Text style={styles.description}>{description}</Text>
                </View>
                <View style={[styles.track, checked && styles.checkedTrack]}>
                  <View
                    style={[styles.thumb, checked && styles.checkedThumb]}
                  />
                </View>
              </Pressable>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#FFFFFF" },
  content: { width: "92%", alignSelf: "center", gap: 8 },
  row: {
    minHeight: 76,
    flexDirection: "row",
    alignItems: "center",
  },
  separator: { borderBottomWidth: 1, borderBottomColor: "#F2F2F2" },
  rowText: { flex: 1, gap: 8 },
  label: {
    fontFamily: "Pretendard-Medium",
    fontSize: 16,
    lineHeight: 19,
    color: "#222222",
  },
  description: {
    fontFamily: "Pretendard-Regular",
    fontSize: 14,
    lineHeight: 17,
    color: "#222222",
  },
  track: {
    width: 50,
    height: 27,
    borderRadius: 100,
    backgroundColor: "#CCCCCC",
    justifyContent: "center",
  },
  checkedTrack: { backgroundColor: "#E60000" },
  thumb: {
    position: "absolute",
    top: 2,
    left: 3,
    width: 23,
    height: 23,
    borderRadius: 100,
    backgroundColor: "#FFFFFF",
    boxShadow: "0px 2px 4px rgba(39, 39, 39, 0.1)",
  },
  checkedThumb: { left: 24 },
});

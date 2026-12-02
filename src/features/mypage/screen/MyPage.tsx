import Icon from "@/components/Icon";
import { logoutGoogleSession } from "@/features/auth/api/googleLogin";
import { isMockApiEnabled } from "@/lib/apiMode";
import { useAuthStore } from "@/stores/isLoggedInStore";
import { useMutation } from "@tanstack/react-query";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import type { ComponentProps } from "react";
import { Alert, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { postCollections, type PostCollection } from "../postCollections";

const chevron = require("../../../assets/mypage/chevron.svg");

const postShortcuts = [
  {
    collection: "favorites",
    icon: require("../../../assets/mypage/interesting-icon.svg"),
  },
  {
    collection: "authored",
    icon: require("../../../assets/mypage/post-icon.svg"),
  },
  {
    collection: "recent",
    icon: require("../../../assets/mypage/recent-icon.svg"),
  },
] as const;

const menuItems: readonly {
  label: string;
  icon: ComponentProps<typeof Icon>["source"];
  collection?: PostCollection;
  href?: "/mypage/matching-results" | "/mypage/notification-settings";
}[] = [
  {
    label: "내 매칭 결과",
    icon: require("../../../assets/mypage/match.svg"),
    href: "/mypage/matching-results",
  },
  {
    label: postCollections.recovered.title,
    icon: require("../../../assets/mypage/found.svg"),
    collection: "recovered",
  },
  {
    label: postCollections.returned.title,
    icon: require("../../../assets/mypage/returned.svg"),
    collection: "returned",
  },
  {
    label: "알림 설정",
    icon: require("../../../assets/mypage/notifications.svg"),
    href: "/mypage/notification-settings",
  },
];

export default function MyPage() {
  const router = useRouter();
  const setUnauthenticated = useAuthStore((state) => state.setUnauthenticated);
  const logout = useMutation({
    mutationFn: async () => {
      if (!isMockApiEnabled) await logoutGoogleSession();
    },
    onSuccess: setUnauthenticated,
    onError: () => Alert.alert("로그아웃에 실패했어요. 다시 시도해 주세요."),
  });

  function openCollection(collection: PostCollection) {
    router.push({
      pathname: "/mypage/posts/[collection]",
      params: { collection },
    });
  }

  return (
    <SafeAreaView edges={["top", "left", "right"]} style={styles.screen}>
      <View>
        <View style={styles.content}>
          <View style={styles.header}>
            <Text accessibilityRole="header" style={styles.heading}>
              마이페이지
            </Text>
          </View>

          <View style={styles.sections}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="계정 화면 열기"
              onPress={() => router.push("/mypage/account")}
              style={[styles.card, styles.profileCard]}
            >
              <View style={[styles.cardContent, styles.profileRow]}>
                <View style={styles.avatarFrame}>
                  <Image
                    source={require("../../../assets/mypage/avatar-background.svg")}
                    style={styles.avatarBackground}
                    accessible={false}
                  />
                  <Image
                    source={require("../../../assets/mypage/avatar.png")}
                    style={styles.avatar}
                    accessible={false}
                  />
                </View>
                <View style={styles.profileDetails}>
                  <Text style={styles.profileName}>이름</Text>
                  <Text style={styles.affiliation}>소속</Text>
                </View>
                <Image
                  source={chevron}
                  style={styles.chevron}
                  accessible={false}
                />
              </View>
            </Pressable>

            <View style={[styles.card, styles.shortcutCard]}>
              <View style={[styles.cardContent, styles.shortcuts]}>
                {postShortcuts.map(({ collection, icon }) => (
                  <Pressable
                    key={collection}
                    accessibilityRole="button"
                    onPress={() => openCollection(collection)}
                    style={styles.shortcut}
                  >
                    <Icon source={icon} size={40} boxSize={40} />
                    <Text style={[styles.label, styles.shortcutLabel]}>
                      {postCollections[collection].title}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>

            <View style={[styles.card, styles.menuCard]}>
              <View style={[styles.cardContent, styles.menu]}>
                {menuItems.map(({ label, icon, collection, href }) => {
                  const onPress = collection
                    ? () => openCollection(collection)
                    : href
                      ? () => router.push(href)
                      : undefined;
                  const content = (
                    <>
                      <Icon source={icon} size={24} boxSize={24} />
                      <Text style={[styles.label, styles.menuLabel]}>
                        {label}
                      </Text>
                      <Image
                        source={chevron}
                        style={styles.chevron}
                        accessible={false}
                      />
                    </>
                  );

                  return onPress ? (
                    <Pressable
                      key={label}
                      accessibilityRole="button"
                      onPress={onPress}
                      style={styles.menuRow}
                    >
                      {content}
                    </Pressable>
                  ) : (
                    <View key={label} style={styles.menuRow}>
                      {content}
                    </View>
                  );
                })}
              </View>
            </View>
          </View>

          <View
            style={{
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Pressable
              accessibilityRole="button"
              accessibilityState={{ disabled: logout.isPending, busy: logout.isPending }}
              disabled={logout.isPending}
              onPress={() => logout.mutate()}
            >
              <Text style={styles.logout}>로그아웃</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#F2F2F2", paddingHorizontal: 16 },
  content: { width: "100%", alignSelf: "center", justifyContent: "center" },
  header: { justifyContent: "center", paddingTop: 24, paddingBottom: 22 },
  heading: {
    fontFamily: "Pretendard-SemiBold",
    fontSize: 20,
    lineHeight: 24,
    color: "#222222",
  },
  sections: { gap: 12 },
  card: {
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    paddingHorizontal: 16,
  },
  cardContent: { width: "100%", alignSelf: "center" },
  profileCard: { minHeight: 88 },
  profileRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  avatarFrame: {
    width: 60,
    height: 60,
    borderRadius: 30,
    overflow: "hidden",
  },
  avatarBackground: { width: 60, height: 60 },
  avatar: { position: "absolute", left: 3, top: 2, width: 55, height: 55 },
  profileDetails: { flex: 1, gap: 8 },
  profileName: {
    fontFamily: "Pretendard-SemiBold",
    fontSize: 16,
    lineHeight: 19,
    color: "#222222",
  },
  affiliation: {
    fontFamily: "Pretendard-Regular",
    fontSize: 14,
    lineHeight: 17,
    color: "#222222",
  },
  chevron: { width: 9, height: 17 },
  shortcutCard: { minHeight: 108 },
  shortcuts: { flexDirection: "row", gap: 8 },
  shortcut: { flex: 1, alignItems: "center", gap: 12 },
  shortcutIcon: { width: 40, height: 40, overflow: "hidden" },
  shortcutImage: { position: "absolute", width: 152.168, height: 50.724 },
  shortcutLabel: { textAlign: "center" },
  label: {
    fontFamily: "Pretendard-Medium",
    fontSize: 15,
    lineHeight: 18,
    color: "#222222",
  },
  menuCard: { minHeight: 244 },
  menu: { minHeight: 204, justifyContent: "space-between", gap: 12 },
  menuRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  menuLabel: { flex: 1 },
  logout: {
    alignSelf: "center",
    minHeight: 30,
    textAlignVertical: "center",
    fontFamily: "Pretendard-Regular",
    fontSize: 12,
    lineHeight: 30,
    color: "#797979",
    textDecorationLine: "underline",
  },
});

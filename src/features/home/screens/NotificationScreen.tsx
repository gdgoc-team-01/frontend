import Icon from "@/components/Icon";
import { useNotificationStore } from "@/stores/notificationStore";
import { formatTimeAgo } from "@/utils/formatTimeAgo";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function NotificationScreen() {
  const router = useRouter();
  const notifications = useNotificationStore((state) => state.notifications);
  const markAsRead = useNotificationStore((state) => state.markAsRead);

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar style="dark" />
      <View style={styles.header}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="뒤로가기"
          onPress={() => {
            if (router.canGoBack()) router.back();
            else router.replace("/(protected)/(tabs)");
          }}
          style={styles.backButton}
        >
          <Icon
            source={require("../../../assets/upper-bar-icons/back-icon.svg")}
          />
        </Pressable>
        <Text accessibilityRole="header" style={styles.heading}>
          알림
        </Text>
      </View>
      <FlatList
        data={notifications}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={
          notifications.length === 0 ? styles.emptyList : undefined
        }
        renderItem={({ item }) => {
          const timeLabel = formatTimeAgo(item.createdAt) || "시각 정보 없음";

          return (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`${item.read ? "읽은 알림" : "새 알림"}, ${item.title}, ${item.description}, ${timeLabel}`}
              accessibilityHint="해당 게시물 상세 화면으로 이동합니다."
              onPress={() => {
                if (!item.read) {
                  markAsRead(item.id);
                }
                router.push({
                  pathname: "/(protected)/posts/[id]",
                  params: { id: item.postId },
                });
              }}
              style={({ pressed }) => [
                styles.notification,
                !item.read && styles.unread,
                pressed && styles.pressed,
              ]}
            >
              <View style={styles.iconCircle}>
                <Icon
                  source={require("../../../assets/home/noti-icon.svg")}
                  size={28}
                />
              </View>
              <View style={styles.contents}>
                <View style={styles.message}>
                  <Text
                    numberOfLines={1}
                    ellipsizeMode="tail"
                    style={[styles.title, item.read && styles.readText]}
                  >
                    {item.title}
                  </Text>
                  <Text
                    numberOfLines={2}
                    ellipsizeMode="tail"
                    style={[styles.description, item.read && styles.readText]}
                  >
                    {item.description}
                  </Text>
                </View>
                <Text style={styles.time}>{timeLabel}</Text>
              </View>
            </Pressable>
          );
        }}
        ListEmptyComponent={
          <Text style={styles.emptyText}>아직 도착한 알림이 없어요.</Text>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#FFFFFF" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: 16,
    paddingHorizontal: 8,
    marginBottom: 12,
  },
  backButton: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  heading: {
    fontFamily: "Pretendard-SemiBold",
    fontSize: 20,
    lineHeight: 24,
    color: "#222222",
  },
  notification: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 16,
    padding: 16,
    minHeight: 95,
  },
  unread: { backgroundColor: "#FEF3F3" },
  pressed: { opacity: 0.7 },
  iconCircle: {
    borderWidth: 1.6,
    borderColor: "#DCDCDC",
    borderRadius: 100,
    padding: 4,
  },
  contents: { flex: 1, minWidth: 0, gap: 8, paddingVertical: 4 },
  message: { gap: 4 },
  title: {
    fontFamily: "Pretendard-SemiBold",
    fontSize: 14,
    lineHeight: 17,
    color: "#222222",
  },
  description: {
    fontFamily: "Pretendard-Regular",
    fontSize: 12,
    lineHeight: 16,
    color: "#222222",
  },
  readText: { color: "#797979" },
  time: {
    fontFamily: "Pretendard-Regular",
    fontSize: 10,
    lineHeight: 12,
    color: "#797979",
  },
  emptyList: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  emptyText: {
    fontFamily: "Pretendard-Regular",
    fontSize: 14,
    lineHeight: 20,
    color: "#797979",
  },
});

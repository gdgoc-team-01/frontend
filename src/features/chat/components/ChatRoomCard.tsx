import { Pressable, StyleSheet, Text, View } from "react-native";

type ChatRoomCardProps = {
  title: string;
  subtitle: string;
  onPress: () => void;
};

export default function ChatRoomCard({
  title,
  subtitle,
  onPress,
}: ChatRoomCardProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${title}, 게시물 상세 보기`}
      onPress={onPress}
      style={styles.card}
    >
      <View style={styles.thumbnail} accessible={false} />
      <View style={styles.info}>
        <Text numberOfLines={1} ellipsizeMode="tail" style={styles.title}>
          {title}
        </Text>
        <Text numberOfLines={1} ellipsizeMode="tail" style={styles.subtitle}>
          {subtitle}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 16,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: "#DCDCDC",
    borderRadius: 16,
  },
  thumbnail: {
    width: 58,
    height: 58,
    borderRadius: 8,
    backgroundColor: "#D9D9D9",
  },
  info: { flex: 1, minWidth: 0, gap: 12 },
  title: {
    fontFamily: "Pretendard-SemiBold",
    fontSize: 15,
    lineHeight: 18,
    color: "#222222",
  },
  subtitle: {
    fontFamily: "Pretendard-Regular",
    fontSize: 11,
    lineHeight: 15,
    color: "#222222",
  },
});

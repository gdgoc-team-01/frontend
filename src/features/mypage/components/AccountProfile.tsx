import { Image } from "expo-image";
import { StyleSheet, Text, View } from "react-native";

export default function AccountProfile({
  variant = "account",
  userName,
}: {
  variant?: "account" | "nickname";
  userName: string;
}) {
  const isEditor = variant === "nickname";

  return (
    <View style={[styles.profile, isEditor && styles.editorProfile]}>
      <View style={styles.avatarFrame}>
        <Image
          source={
            isEditor
              ? require("../../../assets/mypage/nickname-avatar-background.svg")
              : require("../../../assets/mypage/account-avatar-background.svg")
          }
          style={styles.avatarBackground}
          accessible={false}
        />
        <Image
          source={require("../../../assets/mypage/avatar.png")}
          style={styles.avatar}
          accessible={false}
        />
      </View>
      <Text style={[styles.name, isEditor && styles.editorName]}>
        {userName}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  profile: {
    minHeight: 185,
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
  },
  editorProfile: { minHeight: 177, gap: 20 },
  avatarFrame: {
    width: 113,
    height: 113,
    borderRadius: 56.5,
    overflow: "hidden",
  },
  avatarBackground: { width: 113, height: 113 },
  avatar: {
    position: "absolute",
    left: 5.65,
    top: 3.77,
    width: 103.583,
    height: 103.583,
  },
  name: {
    fontFamily: "Pretendard-SemiBold",
    fontSize: 20,
    lineHeight: 24,
    color: "#222222",
  },
  editorName: { fontSize: 18, lineHeight: 22 },
});

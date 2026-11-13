import { StyleSheet, Text, View } from "react-native";

export default function PostCreateScreen() {
  return (
    <View style={styles.screen}>
      <Text style={styles.heading} accessibilityRole="header">게시물 등록</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
  },
  heading: { fontSize: 24, fontWeight: "700", color: "#172033" },
});

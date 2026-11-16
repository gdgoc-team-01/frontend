import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import {
  StyleSheet,
  useWindowDimensions,
  View,
} from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import AuthButton from "../components/AuthButton";

export default function InitialScreen() {
  const router = useRouter();
  const { height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar style="dark" />
      <View
        style={[
          styles.content,
          {
            paddingTop: Math.max(24, height / 2 - 210 - insets.top),
            paddingBottom: 24,
          },
        ]}
      >
        <Image
          source={require("../../../assets/auth/entry-brand.png")}
          style={styles.brand}
          contentFit="contain"
          accessible
          accessibilityLabel="호반우레이더"
        />
        <View style={styles.footer}>
          <AuthButton
            label="경북대학교 계정으로 로그인"
            onPress={() => router.push("/(auth)/login")}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#FFFFFF" },
  content: { flex: 1, paddingHorizontal: 16 },
  brand: { width: 238, height: 206, alignSelf: "center" },
  footer: {
    width: "100%",
    maxWidth: 420,
    alignSelf: "center",
    marginTop: "auto",
  },
});

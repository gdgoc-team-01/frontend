import Icon from "@/components/Icon";
import { useRouter, type Href } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState, type ReactNode } from "react";
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  useWindowDimensions,
  View,
} from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

type AuthStepLayoutProps = {
  children: ReactNode;
  fallbackPath: Href;
  referenceTop: number;
};

export default function AuthStepLayout({
  children,
  fallbackPath,
  referenceTop,
}: AuthStepLayoutProps) {
  const router = useRouter();
  const { height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const contentTop = height / 2 + referenceTop - 426;
  const [keyboardVisible, setKeyboardVisible] = useState(() => Keyboard.isVisible());

  useEffect(() => {
    const show = Keyboard.addListener(
      Platform.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow",
      () => setKeyboardVisible(true),
    );
    const hide = Keyboard.addListener(
      Platform.OS === "ios" ? "keyboardWillHide" : "keyboardDidHide",
      () => setKeyboardVisible(false),
    );
    return () => {
      show.remove();
      hide.remove();
    };
  }, []);

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar style="dark" />
      <View style={styles.header}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="뒤로가기"
          onPress={() => {
            if (router.canGoBack()) router.back();
            else router.replace(fallbackPath);
          }}
          style={styles.backButton}
        >
          <Icon
            source={require("../../../assets/upper-bar-icons/back-icon.svg")}
          />
        </Pressable>
      </View>
      <KeyboardAvoidingView
        style={styles.body}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <View
          style={[
            styles.bodyContent,
            { marginBottom: keyboardVisible ? 0 : 50 },
          ]}
        >
          <View style={styles.content}>{children}</View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#F2F2F2" },
  header: { paddingHorizontal: 8 },
  backButton: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  body: { flex: 1 },
  bodyContent: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 16,
  },
  content: { width: "100%", maxWidth: 420, alignSelf: "center" },
});

import { hasGoogleSession } from "@/features/auth/api/googleLogin";
import { chatQueryKey } from "@/features/chat/hooks/chatQueryKeys";
import { isMockApiEnabled } from "@/lib/apiMode";
import { useAuthStore } from "@/stores/isLoggedInStore";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect, useState } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";

void SplashScreen.preventAutoHideAsync().catch(() => undefined);

const queryClient = new QueryClient();

export default function RootLayout() {
  const isLoggedIn = useAuthStore((status) => status.status);
  const setAuthenticated = useAuthStore((status) => status.setAuthenticated);
  const [isRestoringSession, setIsRestoringSession] = useState(!isMockApiEnabled);
  const [fontsLoaded, fontError] = useFonts({
    "Pretendard-Regular": require("../assets/fonts/Pretendard-Regular.otf"),
    "Pretendard-Medium": require("../assets/fonts/Pretendard-Medium.otf"),
    "Pretendard-SemiBold": require("../assets/fonts/Pretendard-SemiBold.otf"),
  });

  useEffect(() => {
    if (isMockApiEnabled) return;

    const controller = new AbortController();
    void hasGoogleSession(controller.signal)
      .then((hasSession) => {
        if (hasSession && !controller.signal.aborted) setAuthenticated();
      })
      .catch(() => undefined)
      .finally(() => {
        if (!controller.signal.aborted) setIsRestoringSession(false);
      });

    return () => controller.abort();
  }, [setAuthenticated]);

  useEffect(() => {
    if (!isRestoringSession && (fontsLoaded || fontError)) {
      void SplashScreen.hideAsync().catch(() => undefined);
    }
  }, [fontsLoaded, fontError, isRestoringSession]);

  useEffect(() => {
    if (!isLoggedIn) queryClient.removeQueries({ queryKey: chatQueryKey });
  }, [isLoggedIn]);

  if (isRestoringSession || (!fontsLoaded && !fontError)) return null;

  return (
    <QueryClientProvider client={queryClient}>
      <GestureHandlerRootView style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
        <Stack
          screenOptions={{
            contentStyle: { backgroundColor: "#FFFFFF" },
            headerStyle: { backgroundColor: "#FFFFFF" },
          }}
        >
          <Stack.Protected guard={isLoggedIn}>
            <Stack.Screen name="(protected)" options={{ headerShown: false }} />
          </Stack.Protected>

          <Stack.Protected guard={!isLoggedIn}>
            <Stack.Screen name="(auth)" options={{ headerShown: false }} />
          </Stack.Protected>
        </Stack>
      </GestureHandlerRootView>
    </QueryClientProvider>
  );
}

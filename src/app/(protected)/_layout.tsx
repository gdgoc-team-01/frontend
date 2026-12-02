import { Stack } from "expo-router";

export default function ProtectedLayout() {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="notifications" options={{ headerShown: false }} />
      <Stack.Screen name="mypage/account" options={{ headerShown: false }} />
      <Stack.Screen name="mypage/nickname" options={{ headerShown: false }} />
      <Stack.Screen
        name="mypage/matching-results"
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="mypage/notification-settings"
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="mypage/posts/[collection]"
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="mypage/posts/edit/[id]"
        options={{ headerShown: false }}
      />
      <Stack.Screen name="chats/[roomid]" options={{ headerShown: false }} />
      <Stack.Screen
        name="posts/match"
        options={{ headerShown: false, gestureEnabled: false }}
      />

      <Stack.Screen
        name="posts/createPost"
        options={{
          title: "게시글 작성",
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="posts/[id]"
        options={{
          title: "게시글 상세",
          headerShown: false,
        }}
      />
    </Stack>
  );
}

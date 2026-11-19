import { Stack } from "expo-router";

export default function ProtectedLayout() {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="notifications" options={{ headerShown: false }} />
      <Stack.Screen name="chats/[roomid]" options={{ headerShown: false }} />

      <Stack.Screen
        name="posts/create"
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

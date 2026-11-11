import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "크누 찾아" }} />
      <Stack.Screen name="posts/[id]" options={{ title: "게시글 상세" }} />
    </Stack>
  );
}

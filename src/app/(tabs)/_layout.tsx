// app/(tabs)/_layout.tsx
import { Tabs } from "expo-router";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        sceneStyle: { backgroundColor: "#FFFFFF" },
        headerStyle: { backgroundColor: "#FFFFFF" },
        tabBarActiveTintColor: "#2563EB",
        tabBarInactiveTintColor: "#888888",
        tabBarStyle: {
          backgroundColor: "#FFFFFF",
          borderTopColor: "#EEEEEE",
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          headerShown: false,
          title: "홈",
        }}
      />

      <Tabs.Screen
        name="posts"
        options={{
          headerShown: false,
          title: "게시글",
        }}
      />

      <Tabs.Screen
        name="chat"
        options={{
          headerShown: false,
          title: "채팅",
        }}
      />

      <Tabs.Screen
        name="mypage"
        options={{
          headerShown: false,
          title: "마이페이지",
        }}
      />
    </Tabs>
  );
}

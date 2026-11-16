// app/(tabs)/_layout.tsx
import Icon from "@/components/Icon";
import { Tabs } from "expo-router";

const tabIcons = {
  home: {
    default: require("../../../assets/tabs-icons/default-icons/home-icon.svg"),
    selected: require("../../../assets/tabs-icons/selected-icons/home-icon.svg"),
  },
  posts: {
    default: require("../../../assets/tabs-icons/default-icons/post-icon.svg"),
    selected: require("../../../assets/tabs-icons/selected-icons/post-icon.svg"),
  },
  chat: {
    default: require("../../../assets/tabs-icons/default-icons/chat-icon.svg"),
    selected: require("../../../assets/tabs-icons/selected-icons/chat-icon.svg"),
  },
  mypage: {
    default: require("../../../assets/tabs-icons/default-icons/mypage-icon.svg"),
    selected: require("../../../assets/tabs-icons/selected-icons/mypage-icon.svg"),
  },
};

function TabIcon({
  name,
  focused,
}: {
  name: keyof typeof tabIcons;
  focused: boolean;
}) {
  return (
    <Icon
      source={focused ? tabIcons[name].selected : tabIcons[name].default}
      size={24}
    />
  );
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={({ navigation }) => ({
        sceneStyle: { backgroundColor: "#FFFFFF" },
        headerStyle: { backgroundColor: "#FFFFFF" },
        tabBarActiveTintColor: "#E60000",
        tabBarInactiveTintColor: "#CCCCCC",
        tabBarLabelStyle: {
          fontFamily: navigation.isFocused()
            ? "Pretendard-SemiBold"
            : "Pretendard-Medium",
          fontSize: 12,
          fontWeight: "normal",
        },
        tabBarStyle: {
          backgroundColor: "#FFFFFF",
          borderTopColor: "#EEEEEE",
          paddingBottom: 20,
        },
      })}
    >
      <Tabs.Screen
        name="index"
        options={{
          headerShown: false,
          title: "홈",
          tabBarIcon: ({ focused }) => (
            <TabIcon name="home" focused={focused} />
          ),
        }}
      />

      <Tabs.Screen
        name="posts"
        options={{
          headerShown: false,
          title: "게시글",
          tabBarIcon: ({ focused }) => (
            <TabIcon name="posts" focused={focused} />
          ),
        }}
      />

      <Tabs.Screen
        name="chat"
        options={{
          headerShown: false,
          title: "채팅",
          tabBarIcon: ({ focused }) => (
            <TabIcon name="chat" focused={focused} />
          ),
        }}
      />

      <Tabs.Screen
        name="mypage"
        options={{
          headerShown: false,
          title: "마이페이지",
          tabBarIcon: ({ focused }) => (
            <TabIcon name="mypage" focused={focused} />
          ),
        }}
      />
    </Tabs>
  );
}

import { useLocalSearchParams } from "expo-router";

import PostDetailScreen from "@/features/posts/screens/PostDetailScreen";

export default function PostDetailRoute() {
  const { id } = useLocalSearchParams<{ id: string | string[] }>();
  return <PostDetailScreen postId={typeof id === "string" ? id : undefined} />;
}

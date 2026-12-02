import { useLocalSearchParams } from "expo-router";

import PostDetailScreen from "@/features/posts/screens/PostDetailScreen";

export default function PostDetailRoute() {
  const { id, fromMatch } = useLocalSearchParams<{
    id: string | string[];
    fromMatch?: string;
  }>();
  // Keep int64 IDs as strings so large IDs do not lose precision.
  const postId = typeof id === "string" && /^-?[0-9]+$/.test(id) ? id : undefined;
  return (
    <PostDetailScreen
      postId={postId}
      fromMatch={fromMatch === "1"}
    />
  );
}

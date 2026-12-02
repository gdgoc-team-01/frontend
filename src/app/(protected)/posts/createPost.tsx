import PostCreateScreen from "@/features/posts/screens/PostCreateScreen";
import { Redirect, useLocalSearchParams } from "expo-router";

export default function PostCreateRoute() {
  const { kind, matchingAttemptId } = useLocalSearchParams<{
    kind?: string | string[];
    matchingAttemptId?: string | string[];
  }>();

  if (kind !== "found" && kind !== "lost") {
    return <Redirect href="/(protected)/(tabs)/posts" />;
  }

  const attemptId = typeof matchingAttemptId === "string" ? matchingAttemptId : undefined;
  return (
    <PostCreateScreen
      key={`${kind}:${attemptId ?? ""}`}
      postKind={kind}
      matchingAttemptId={attemptId}
    />
  );
}

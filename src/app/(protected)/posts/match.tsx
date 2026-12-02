import AIMatchingScreen from "@/features/matching/screens/AIMatchingScreen";
import { Redirect, useLocalSearchParams } from "expo-router";

export default function AIMatchingRoute() {
  const { kind, attemptId } = useLocalSearchParams<{
    kind?: string | string[];
    attemptId?: string | string[];
  }>();

  if (kind !== "found" && kind !== "lost") {
    return (
      <Redirect href={attemptId ? "/mypage/matching-results" : "/(protected)/(tabs)"} />
    );
  }

  if (Array.isArray(attemptId)) {
    return <Redirect href="/mypage/matching-results" />;
  }

  return (
    <AIMatchingScreen
      key={`${kind}:${attemptId ?? ""}`}
      kind={kind}
      attemptId={attemptId}
    />
  );
}

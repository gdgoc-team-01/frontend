import renderPostCreateScreen from "@/features/posts/screens/PostCreateScreen";
import { useLocalSearchParams } from "expo-router";

export default function PostCreateRoute() {
  const { kind } = useLocalSearchParams<{ kind?: string | string[] }>();

  if (kind !== "found" && kind !== "lost") return null;

  return renderPostCreateScreen(kind);
}

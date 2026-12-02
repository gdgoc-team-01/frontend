import EditPostScreen from "@/features/mypage/screen/EditPostScreen";
import { useLocalSearchParams } from "expo-router";

export default function EditPostRoute() {
  const { id } = useLocalSearchParams<{ id?: string | string[] }>();

  return <EditPostScreen postId={typeof id === "string" ? id : undefined} />;
}

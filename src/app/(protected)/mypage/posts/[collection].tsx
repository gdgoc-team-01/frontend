import { isPostCollection } from "@/features/mypage/postCollections";
import MyPostListScreen from "@/features/mypage/screen/MyPostListScreen";
import { Redirect, useLocalSearchParams } from "expo-router";

export default function MyPostCollectionRoute() {
  const { collection } = useLocalSearchParams<{
    collection?: string | string[];
  }>();

  if (!isPostCollection(collection)) {
    return <Redirect href="/(protected)/(tabs)/mypage" />;
  }

  return <MyPostListScreen key={collection} collection={collection} />;
}

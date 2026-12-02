import { useQuery } from "@tanstack/react-query";
import { getPosts } from "../api/postsApi";

export const postsListKey = ["posts", "list"] as const;

export function usePostsQuery() {
  return useQuery({
    queryKey: postsListKey,
    queryFn: ({ signal }) => getPosts(signal),
    retry: false,
  });
}

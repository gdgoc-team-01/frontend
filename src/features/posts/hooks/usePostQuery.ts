import { queryOptions, skipToken, useQuery } from "@tanstack/react-query";
import { getPost } from "../api/postsApi";

export function postQueryOptions(postId: string | undefined) {
  return queryOptions({
    queryKey: ["posts", "detail", postId],
    queryFn: postId ? ({ signal }) => getPost(postId, signal) : skipToken,
    retry: false,
  });
}

export function usePostQuery(postId: string | undefined) {
  return useQuery(postQueryOptions(postId));
}

import { useQuery } from "@tanstack/react-query";
import { getPosts, type PostListOptions } from "../api/postsApi";

export const postsListKey = ["posts", "list"] as const;

export function usePostsQuery(options: PostListOptions = {}) {
  const params = { ...options, sort: options.sort ?? "newest" } as const;

  return useQuery({
    queryKey: [...postsListKey, params],
    queryFn: ({ signal }) => getPosts(params, signal),
    retry: false,
  });
}

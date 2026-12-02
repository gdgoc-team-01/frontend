import { useAccountStore } from "@/stores/accountStore";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createPost,
  deletePost,
  updatePost,
  type PostWriteInput,
} from "../api/postsApi";
import { postQueryOptions } from "./usePostQuery";
import { postsListKey } from "./usePostsQuery";

export function useCreatePostMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createPost,
    retry: false,
    onSuccess: (post) => {
      queryClient.setQueryData(postQueryOptions(post.id).queryKey, post);
      useAccountStore.getState().recordAuthoredPost(post.id);
      void queryClient.invalidateQueries({ queryKey: postsListKey });
    },
  });
}

export function useUpdatePostMutation(postId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: PostWriteInput) => updatePost(postId, input),
    retry: false,
    onSuccess: (post) => {
      queryClient.setQueryData(postQueryOptions(postId).queryKey, post);
      void queryClient.invalidateQueries({ queryKey: postsListKey });
    },
  });
}

export function useDeletePostMutation(postId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => deletePost(postId),
    retry: false,
    onSuccess: () => {
      useAccountStore.getState().removePostReference(postId);
      queryClient.removeQueries({
        queryKey: postQueryOptions(postId).queryKey,
        exact: true,
      });
      void queryClient.invalidateQueries({ queryKey: postsListKey });
    },
  });
}

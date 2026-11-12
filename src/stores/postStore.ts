import { create } from "zustand";

import { mockPosts } from "../features/posts/mocks/posts";
import type { PublicPost, ZoneLabel } from "../features/posts/types";

type PostStore = {
  posts: readonly PublicPost[];
  setPosts: (posts: readonly PublicPost[]) => void;
  getPostsByZone: (zoneLabel: ZoneLabel) => readonly PublicPost[];
};

// Client-owned mock data for now. Do not duplicate a future Query server cache here.
// In-memory only: reloading the app restores the sample posts.
export const usePostStore = create<PostStore>()((set, get) => ({
  posts: [...mockPosts],
  setPosts: (posts) => set({ posts: [...posts] }),
  getPostsByZone: (zoneLabel) =>
    get().posts.filter((post) => post.zoneLabel === zoneLabel),
}));

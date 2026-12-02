export const postCollections = {
  favorites: {
    title: "관심 게시글",
    field: "interestingPosts",
    emptyMessage: "아직 관심 게시글이 없어요.",
  },
  authored: {
    title: "작성한 게시글",
    field: "myPosts",
    emptyMessage: "아직 작성한 게시글이 없어요.",
  },
  recent: {
    title: "최근 본 게시글",
    field: "recentPosts",
    emptyMessage: "아직 최근 본 게시글이 없어요.",
  },
  recovered: {
    title: "찾은 물건",
    field: "recoveredPostIds",
    emptyMessage: "아직 찾은 물건이 없어요.",
  },
  returned: {
    title: "돌려준 물건",
    field: "returnedPostIds",
    emptyMessage: "아직 돌려준 물건이 없어요.",
  },
} as const;

export type PostCollection = keyof typeof postCollections;

export function isPostCollection(value: unknown): value is PostCollection {
  return typeof value === "string" && Object.hasOwn(postCollections, value);
}

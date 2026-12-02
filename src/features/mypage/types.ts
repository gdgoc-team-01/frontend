export type AccountInfo = {
  userId: string;
  email: string;
  password: string;
  nickname: string;
  interestingPosts: string[] | null;
  myPosts: string[] | null;
  recentPosts: string[] | null;
  recoveredPostIds?: readonly string[];
  returnedPostIds?: readonly string[];
};

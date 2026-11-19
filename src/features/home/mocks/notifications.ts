// Local UI fixtures only, not a confirmed backend notification contract.
export type NotificationListItem = {
  id: string;
  postId: string;
  title: string;
  description: string;
  createdAt: string; // UTC ISO string from Date.toISOString()
  read: boolean;
};

export const mockNotifications: NotificationListItem[] = [
  {
    id: "1",
    postId: "sample2",
    title: "새로운 매칭 게시글이 있어요",
    description: "등록하신 분실 글과 유사한 게시글이 발견되었어요.",
    createdAt: "2026-11-16T05:30:00.000Z",
    read: false,
  },
  {
    id: "2",
    postId: "sample4",
    title: "새로운 매칭 게시글이 있어요",
    description: "등록하신 분실 글과 유사한 게시글이 발견되었어요.",
    createdAt: "2026-11-16T05:30:00.000Z",
    read: true,
  },
];

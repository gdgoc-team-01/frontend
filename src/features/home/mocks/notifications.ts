// Local UI fixtures only, not a confirmed backend notification contract.
export type NotificationListItem = {
  id: string;
  title: string;
  description: string;
  timeLabel: string;
  read: boolean;
};

export const mockNotifications: readonly NotificationListItem[] = [
  {
    id: "mock-new-match",
    title: "새로운 매칭 게시글이 있어요",
    description: "등록하신 분실 글과 유사한 게시글이 발견되었어요.",
    timeLabel: "1분 전",
    read: false,
  },
  {
    id: "mock-previous-match",
    title: "새로운 매칭 게시글이 있어요",
    description: "등록하신 분실 글과 유사한 게시글이 발견되었어요.",
    timeLabel: "3일 전",
    read: true,
  },
];

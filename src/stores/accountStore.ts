import { mockMyInfo } from "@/features/mypage/mock/myInfo";
import type { AccountInfo } from "@/features/mypage/types";
import { isMockApiEnabled } from "@/lib/apiMode";
import { previewPostCollections } from "@/lib/mocks/previewData";
import { create } from "zustand";

type NotificationState = {
  chatNotification: boolean;
  matchingNotification: boolean;
  pushNotification: boolean;
};

const mockNotification: NotificationState = {
  chatNotification: true,
  matchingNotification: true,
  pushNotification: true,
};

type AccountStore = {
  accountInfo: AccountInfo;
  notificationState: NotificationState;
  setNickname: (nickname: string) => void;
  toggleInterestingPost: (postId: string) => void;
  recordViewedPost: (postId: string) => void;
  recordAuthoredPost: (postId: string) => void;
  removePostReference: (postId: string) => void;
  changeNotificationState: (type: keyof NotificationState) => void;
};

// Local profile state for the mock account.
export const useAccountStore = create<AccountStore>((set) => ({
  accountInfo: isMockApiEnabled ? { ...mockMyInfo, ...previewPostCollections } : mockMyInfo,
  notificationState: mockNotification,
  setNickname: (nickname) =>
    set((state) => ({
      accountInfo: { ...state.accountInfo, nickname: nickname },
    })),
  toggleInterestingPost: (postId) =>
    set(({ accountInfo }) => {
      const interestingPosts = accountInfo.interestingPosts ?? [];
      return {
        accountInfo: {
          ...accountInfo,
          interestingPosts: interestingPosts.includes(postId)
            ? interestingPosts.filter((id) => id !== postId)
            : [...interestingPosts, postId],
        },
      };
    }),
  recordViewedPost: (postId) =>
    set(({ accountInfo }) => {
      const recentPosts = accountInfo.recentPosts ?? [];
      if (recentPosts[0] === postId) return { accountInfo };
      return {
        accountInfo: {
          ...accountInfo,
          recentPosts: [postId, ...recentPosts.filter((id) => id !== postId)],
        },
      };
    }),
  recordAuthoredPost: (postId) =>
    set(({ accountInfo }) => ({
      accountInfo: {
        ...accountInfo,
        myPosts: [postId, ...(accountInfo.myPosts ?? []).filter((id) => id !== postId)],
      },
    })),
  removePostReference: (postId) =>
    set(({ accountInfo }) => ({
      accountInfo: {
        ...accountInfo,
        myPosts: accountInfo.myPosts?.filter((id) => id !== postId) ?? null,
        interestingPosts: accountInfo.interestingPosts?.filter((id) => id !== postId) ?? null,
        recentPosts: accountInfo.recentPosts?.filter((id) => id !== postId) ?? null,
        recoveredPostIds: accountInfo.recoveredPostIds?.filter((id) => id !== postId),
        returnedPostIds: accountInfo.returnedPostIds?.filter((id) => id !== postId),
      },
    })),
  changeNotificationState: (type) =>
    set(({ notificationState }) => ({
      notificationState: {
        ...notificationState,
        [type]: !notificationState[type],
      },
    })),
}));

import { isMockApiEnabled } from "@/lib/apiMode";
import { previewNotifications } from "@/lib/mocks/previewData";
import { create } from "zustand";

export type NotificationListItem = {
  id: string;
  postId: string;
  title: string;
  description: string;
  createdAt: string;
  read: boolean;
};

export type NotificationStore = {
  notifications: NotificationListItem[];
  markAsRead: (notificationId: string) => void;
};

export const useNotificationStore = create<NotificationStore>((set) => ({
  notifications: isMockApiEnabled ? previewNotifications : [],
  markAsRead: (notificationId) =>
    set((state) => ({
      notifications: state.notifications.map((notification) =>
        notification.id === notificationId
          ? { ...notification, read: true }
          : notification,
      ),
    })),
}));

import {
  mockNotifications,
  type NotificationListItem,
} from "@/features/home/mocks/notifications";
import { create } from "zustand";

export type { NotificationListItem } from "@/features/home/mocks/notifications";

export type NotificationStore = {
  notifications: NotificationListItem[];
  markAsRead: (notificationId: string) => void;
};

export const useNotificationStore = create<NotificationStore>((set) => ({
  notifications: mockNotifications,
  markAsRead: (notificationId) =>
    set((state) => ({
      notifications: state.notifications.map((notification) =>
        notification.id === notificationId
          ? { ...notification, read: true }
          : notification,
      ),
    })),
}));

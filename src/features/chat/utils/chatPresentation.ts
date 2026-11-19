import { formatSeoulDate, formatSeoulTime } from "../../../utils/dateTime.ts";
import type { ChatMessage } from "../types";

export { formatSeoulTime as formatChatTime } from "../../../utils/dateTime.ts";
export { formatTimeAgo as formatChatElapsedTime } from "../../../utils/formatTimeAgo.ts";

export type ChatMessageGroup = {
  id: string;
  senderId: string;
  messages: ChatMessage[];
  dateLabel: string;
  timeLabel: string;
  showDate: boolean;
};

export function formatChatDate(value: string): string {
  return formatSeoulDate(value) || "날짜 정보 없음";
}

export function groupChatMessages(messages: readonly ChatMessage[]): ChatMessageGroup[] {
  const sorted = [...messages].sort((first, second) => {
    const firstTime = Date.parse(first.createdAt);
    const secondTime = Date.parse(second.createdAt);
    if (!Number.isFinite(firstTime)) return Number.isFinite(secondTime) ? 1 : 0;
    if (!Number.isFinite(secondTime)) return -1;
    return firstTime - secondTime;
  });
  const groups: ChatMessageGroup[] = [];
  for (const message of sorted) {
    const previous = groups[groups.length - 1];
    const dateLabel = formatChatDate(message.createdAt);
    const timeLabel = formatSeoulTime(message.createdAt);
    if (previous && previous.senderId === message.senderId &&
      previous.dateLabel === dateLabel && previous.timeLabel === timeLabel) {
      previous.messages.push(message);
    } else {
      groups.push({
        id: message.id,
        senderId: message.senderId,
        messages: [message],
        dateLabel,
        timeLabel,
        showDate: !previous || previous.dateLabel !== dateLabel,
      });
    }
  }
  return groups;
}

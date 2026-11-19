import { APP_DISPLAY_TIME_ZONE } from "./dateTime.ts";

const dateFormatter = new Intl.DateTimeFormat("ko-KR", {
  timeZone: APP_DISPLAY_TIME_ZONE,
  year: "numeric",
  month: "numeric",
  day: "numeric",
});

export function formatTimeAgo(value: string, now = Date.now()): string {
  const timestamp = Date.parse(value);
  if (!Number.isFinite(timestamp)) return "";

  const minutes = Math.max(0, Math.floor((now - timestamp) / 60_000));
  if (minutes < 1) return "방금 전";
  if (minutes < 60) return `${minutes}분 전`;
  if (minutes < 1_440) return `${Math.floor(minutes / 60)}시간 전`;
  if (minutes < 10_080) return `${Math.floor(minutes / 1_440)}일 전`;
  return dateFormatter.format(timestamp);
}

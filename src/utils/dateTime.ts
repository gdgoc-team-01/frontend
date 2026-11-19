export const APP_DISPLAY_TIME_ZONE = "Asia/Seoul";

const seoulDateFormatter = new Intl.DateTimeFormat("ko-KR", {
  timeZone: APP_DISPLAY_TIME_ZONE,
  dateStyle: "long",
});

const seoulTimeFormatter = new Intl.DateTimeFormat("ko-KR", {
  timeZone: APP_DISPLAY_TIME_ZONE,
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

export function formatSeoulDate(value: string): string {
  const timestamp = Date.parse(value);
  return Number.isFinite(timestamp) ? seoulDateFormatter.format(timestamp) : "";
}

export function formatSeoulTime(value: string): string {
  const timestamp = Date.parse(value);
  return Number.isFinite(timestamp) ? seoulTimeFormatter.format(timestamp) : "";
}

export function formatSeoulDateTime(value?: string): string {
  const timestamp = Date.parse(value ?? "");
  if (!Number.isFinite(timestamp)) return "";
  return `${seoulDateFormatter.format(timestamp)} ${seoulTimeFormatter.format(timestamp)}`;
}

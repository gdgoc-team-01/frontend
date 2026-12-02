export const APP_DISPLAY_TIME_ZONE = "Asia/Seoul";

export type DateTimeInput = { date?: string; time?: string };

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

const seoulInputFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: APP_DISPLAY_TIME_ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

export function getSeoulDateTimeInput(value = new Date()) {
  const { year, month, day, hour, minute } = Object.fromEntries(
    seoulInputFormatter.formatToParts(value).map(({ type, value }) => [type, value]),
  );
  return { date: `${year}-${month}-${day}`, time: `${hour}:${minute}` };
}

export function toSeoulTimestamp({ date, time }: DateTimeInput): string | undefined {
  if (!date || !time) return undefined;
  const timestamp = Date.parse(`${date}T${time}:00+09:00`);
  return Number.isFinite(timestamp) ? new Date(timestamp).toISOString() : undefined;
}

export function formatSeoulDate(value: string): string {
  const timestamp = Date.parse(value);
  return Number.isFinite(timestamp) ? seoulDateFormatter.format(timestamp) : "";
}

export function formatSeoulTime(value?: string): string {
  const timestamp = Date.parse(value ?? "");
  return Number.isFinite(timestamp) ? seoulTimeFormatter.format(timestamp) : "";
}

export function formatSeoulDateTime(value?: string): string {
  const timestamp = Date.parse(value ?? "");
  if (!Number.isFinite(timestamp)) return "";
  return `${seoulDateFormatter.format(timestamp)} ${seoulTimeFormatter.format(timestamp)}`;
}

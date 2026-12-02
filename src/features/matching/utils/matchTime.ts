import type { PostKind, PublicPost } from "@/features/posts/types";
import { toSeoulTimestamp, type DateTimeInput } from "@/utils/dateTime";

export type MatchTime =
  | Required<Pick<Extract<PublicPost, { kind: "lost" }>, "kind" | "time">>
  | Required<Pick<Extract<PublicPost, { kind: "found" }>, "kind" | "time">>;

export function getMatchTime(
  kind: PostKind,
  first: DateTimeInput,
  last: DateTimeInput,
): { event?: MatchTime; error?: string } {
  const firstAt = toSeoulTimestamp(first);
  const lastAt = toSeoulTimestamp(last);
  const now = Date.now();

  if (
    (firstAt && Date.parse(firstAt) > now) ||
    (kind === "lost" && lastAt && Date.parse(lastAt) > now)
  ) {
    return { error: "현재보다 늦은 시각은 선택할 수 없어요." };
  }

  if (!firstAt) return {};
  if (kind === "found") return { event: { kind, time: { foundAt: firstAt } } };
  if (!lastAt) return {};
  if (firstAt > lastAt) {
    return { error: "물건을 확인한 시각은 분실을 알아차린 시각보다 늦을 수 없어요." };
  }

  return { event: { kind, time: { lastSeenAt: firstAt, noticedMissingAt: lastAt } } };
}

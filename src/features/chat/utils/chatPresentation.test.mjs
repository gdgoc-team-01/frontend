import assert from "node:assert/strict";
import test from "node:test";
import { formatChatDate, formatChatElapsedTime, formatChatTime, groupChatMessages } from "./chatPresentation.ts";

const message = (id, senderId, createdAt) => ({
  id, senderId, createdAt, roomId: "mock-room", content: "테스트 대화",
});

test("consecutive messages from the same sender within one minute share a group", () => {
  const groups = groupChatMessages([
    message("first", "other", "2026-11-16T05:20:00.000Z"),
    message("second", "other", "2026-11-16T05:20:35.000Z"),
    message("third", "me", "2026-11-16T05:20:40.000Z"),
    message("fourth", "other", "2026-11-16T05:20:50.000Z"),
  ]);
  assert.deepEqual(groups.map((group) => group.messages.map((item) => item.id)), [
    ["first", "second"], ["third"], ["fourth"],
  ]);
  assert.deepEqual(groups.map((group) => group.showDate), [true, false, false]);
});

test("a new minute or date starts a group and each new date is labeled", () => {
  const groups = groupChatMessages([
    message("first", "me", "2026-11-16T14:58:00.000Z"),
    message("second", "me", "2026-11-16T14:59:00.000Z"),
    message("third", "me", "2026-11-16T15:00:00.000Z"),
  ]);
  assert.equal(groups.length, 3);
  assert.deepEqual(groups.map((group) => group.showDate), [true, false, true]);
  assert.equal(groups[2].dateLabel, "2026년 11월 17일");
});

test("presentation sorts a copy without modifying source messages", () => {
  const input = [
    message("later", "me", "2026-11-16T06:00:00.000Z"),
    message("earlier", "other", "2026-11-16T14:00:00+09:00"),
  ];
  const groups = groupChatMessages(input);
  assert.deepEqual(groups.map((group) => group.id), ["earlier", "later"]);
  assert.deepEqual(input.map((item) => item.id), ["later", "earlier"]);
  assert.deepEqual(groupChatMessages([]), []);
});

test("dates and times match the chat labels, with fallbacks for malformed dates", () => {
  assert.equal(formatChatDate("2026-11-16T00:05:00.000Z"), "2026년 11월 16일");
  assert.equal(formatChatTime("2026-11-16T00:05:00.000Z"), "09:05");
  assert.equal(formatChatDate("2026-11-16T15:00:00.000Z"), "2026년 11월 17일");
  assert.equal(formatChatTime("2026-11-16T15:00:00.000Z"), "00:00");
  assert.equal(formatChatTime("2026-11-16T09:05:00+09:00"), "09:05");
  assert.equal(formatChatDate("invalid"), "날짜 정보 없음");
  assert.equal(formatChatTime("invalid"), "");
});

test("chat list elapsed labels switch at minute, hour and day boundaries", () => {
  const timestamp = "2026-11-16T00:00:00.000Z";
  const startedAt = new Date(timestamp).getTime();
  assert.equal(formatChatElapsedTime(timestamp, startedAt + 59_000), "방금 전");
  assert.equal(formatChatElapsedTime(timestamp, startedAt + 60_000), "1분 전");
  assert.equal(formatChatElapsedTime(timestamp, startedAt + 3_600_000), "1시간 전");
  assert.equal(formatChatElapsedTime(timestamp, startedAt + 86_400_000), "1일 전");
});

test("future timestamps and missing time data do not produce negative or invalid labels", () => {
  const timestamp = "2026-11-16T00:00:00.000Z";
  assert.equal(formatChatElapsedTime(timestamp, new Date(timestamp).getTime() - 60_000), "방금 전");
  assert.equal(formatChatElapsedTime("invalid", Date.now()), "");
});

test("older timestamps use the Seoul date even when the UTC date is earlier", () => {
  const timestamp = "2026-11-16T16:00:00.000Z";
  const now = Date.parse("2026-11-24T16:00:00.000Z");
  assert.equal(formatChatElapsedTime(timestamp, now), "2026. 11. 17.");
});

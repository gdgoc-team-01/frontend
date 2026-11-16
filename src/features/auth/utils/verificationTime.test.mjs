import assert from "node:assert/strict";
import test from "node:test";
import {
  formatVerificationTime,
  getRemainingSeconds,
  VERIFICATION_PREVIEW_DURATION_MS,
} from "./verificationTime.ts";

test("countdown uses the deadline, including time spent in the background", () => {
  const startedAt = 1_000_000;
  const deadline = startedAt + VERIFICATION_PREVIEW_DURATION_MS;
  assert.equal(getRemainingSeconds(deadline, startedAt), 180);
  assert.equal(getRemainingSeconds(deadline, startedAt + 61_000), 119);
  assert.equal(getRemainingSeconds(deadline, startedAt + 240_000), 0);
});

test("remaining partial seconds round up and expiry never becomes negative", () => {
  assert.equal(getRemainingSeconds(10_000, 9_999), 1);
  assert.equal(getRemainingSeconds(10_000, 10_000), 0);
  assert.equal(getRemainingSeconds(10_000, 15_000), 0);
});

test("timer displays padded minutes and seconds at rollover and expiry", () => {
  assert.equal(formatVerificationTime(180), "03:00");
  assert.equal(formatVerificationTime(179), "02:59");
  assert.equal(formatVerificationTime(60), "01:00");
  assert.equal(formatVerificationTime(59), "00:59");
  assert.equal(formatVerificationTime(0), "00:00");
  assert.equal(formatVerificationTime(-1), "00:00");
});

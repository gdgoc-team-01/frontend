import type { PublicPost } from "../types";

// Fictional local fixtures. Zone names and fields are not confirmed contracts.
// No originals or public media are served by this mock.
export const mockPosts: readonly PublicPost[] = [
  {
    id: "sample1",
    createdAt: "2026-11-18T01:00:00.000Z",
    kind: "lost",
    title: "검은색 접이식 우산을 찾습니다",
    description: "손잡이가 둥근 검은색 우산입니다.",
    zoneLabel: "zone1",
    time: {
      lastSeenAt: "2026-11-17T03:00:00.000Z",
      noticedMissingAt: "2026-11-17T05:00:00.000Z",
    },
  },
  {
    id: "sample2",
    createdAt: "2026-11-18T00:00:00.000Z",
    kind: "found",
    title: "파란색 파우치를 주웠어요",
    description: "파란색 천 파우치입니다.",
    zoneLabel: "zone2",
    time: { foundAt: "2026-11-17T06:00:00.000Z" },
  },
  {
    id: "sample3",
    createdAt: "2026-11-17T01:00:00.000Z",
    kind: "lost",
    title: "검은색 접이식 우산을 찾습니다",
    description: "손잡이가 둥근 검은색 우산입니다.",
    zoneLabel: "zone1",
    time: {
      lastSeenAt: "2026-11-16T03:00:00.000Z",
      noticedMissingAt: "2026-11-16T05:00:00.000Z",
    },
  },
  {
    id: "sample4",
    createdAt: "2026-11-17T00:00:00.000Z",
    kind: "found",
    title: "파란색 파우치를 주웠어요",
    description: "파란색 천 파우치입니다.",
    zoneLabel: "zone2",
    time: { foundAt: "2026-11-16T06:00:00.000Z" },
  },
  {
    id: "sample5",
    createdAt: "2026-11-16T01:00:00.000Z",
    kind: "lost",
    title: "검은색 접이식 우산을 찾습니다",
    description: "손잡이가 둥근 검은색 우산입니다.",
    zoneLabel: "zone1",
    time: {
      lastSeenAt: "2026-11-15T03:00:00.000Z",
      noticedMissingAt: "2026-11-15T05:00:00.000Z",
    },
  },
  {
    id: "sample6",
    createdAt: "2026-11-16T00:00:00.000Z",
    kind: "found",
    title: "파란색 파우치를 주웠어요",
    description: "파란색 천 파우치입니다.",
    zoneLabel: "zone2",
    time: { foundAt: "2026-11-15T06:00:00.000Z" },
  },
  {
    id: "sample7",
    createdAt: "2026-11-15T01:00:00.000Z",
    kind: "lost",
    title: "검은색 접이식 우산을 찾습니다",
    description: "손잡이가 둥근 검은색 우산입니다.",
    zoneLabel: "zone1",
    time: {
      lastSeenAt: "2026-11-14T03:00:00.000Z",
      noticedMissingAt: "2026-11-14T05:00:00.000Z",
    },
  },
  {
    id: "sample8",
    createdAt: "2026-11-15T00:00:00.000Z",
    kind: "found",
    title: "파란색 파우치를 주웠어요",
    description: "파란색 천 파우치입니다.",
    zoneLabel: "zone2",
    time: { foundAt: "2026-11-14T06:00:00.000Z" },
  },
];

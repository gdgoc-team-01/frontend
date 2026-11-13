import type { PublicPost } from "../types";

// Fictional local fixtures. Zone names and fields are not confirmed contracts.
// No originals or public media are served by this mock.
export const mockPosts: readonly PublicPost[] = [
  {
    id: "sample1",
    kind: "lost",
    title: "검은색 접이식 우산을 찾습니다",
    description: "손잡이가 둥근 검은색 우산입니다.",
    zoneLabel: "zone1",
    time: {
      lastSeenLabel: "12시",
      noticedMissingLabel: "2시",
    },
  },
  {
    id: "sample2",
    kind: "found",
    title: "파란색 파우치를 주웠어요",
    description: "파란색 천 파우치입니다.",
    zoneLabel: "zone2",
    time: { foundAtLabel: "3시" },
  },
  {
    id: "sample3",
    kind: "lost",
    title: "검은색 접이식 우산을 찾습니다",
    description: "손잡이가 둥근 검은색 우산입니다.",
    zoneLabel: "zone1",
    time: {
      lastSeenLabel: "12시",
      noticedMissingLabel: "2시",
    },
  },
  {
    id: "sample4",
    kind: "found",
    title: "파란색 파우치를 주웠어요",
    description: "파란색 천 파우치입니다.",
    zoneLabel: "zone2",
    time: { foundAtLabel: "3시" },
  },
  {
    id: "sample5",
    kind: "lost",
    title: "검은색 접이식 우산을 찾습니다",
    description: "손잡이가 둥근 검은색 우산입니다.",
    zoneLabel: "zone1",
    time: {
      lastSeenLabel: "12시",
      noticedMissingLabel: "2시",
    },
  },
  {
    id: "sample6",
    kind: "found",
    title: "파란색 파우치를 주웠어요",
    description: "파란색 천 파우치입니다.",
    zoneLabel: "zone2",
    time: { foundAtLabel: "3시" },
  },
  {
    id: "sample7",
    kind: "lost",
    title: "검은색 접이식 우산을 찾습니다",
    description: "손잡이가 둥근 검은색 우산입니다.",
    zoneLabel: "zone1",
    time: {
      lastSeenLabel: "12시",
      noticedMissingLabel: "2시",
    },
  },
  {
    id: "sample8",
    kind: "found",
    title: "파란색 파우치를 주웠어요",
    description: "파란색 천 파우치입니다.",
    zoneLabel: "zone2",
    time: { foundAtLabel: "3시" },
  },
];

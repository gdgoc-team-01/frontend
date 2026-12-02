// Public UI model only, not an agreed backend response schema.
// Exact coordinates, original images and identifying information are excluded.
// Timestamp fields store ISO strings produced by Date.toISOString().
export type ZoneLabel = "zone1" | "zone2" | "zone3" | "zone4" | "zone5";

type PublicPostBase = {
  id: string;
  title: string;
  zoneLabel?: ZoneLabel;
  createdAt?: string;
  hasImage?: boolean;
  status?: "incomplete" | "completed";
};

export type PostKind = "lost" | "found";

export type PostFilter = "all" | PostKind;

export type PostSortOrder = "newest" | "oldest";

export const postFilterLabels: Record<PostFilter, string> = {
  all: "전체",
  lost: "찾아요",
  found: "주웠어요",
};

export type PublicPost = PublicPostBase &
  (
    | {
        kind: "lost";
        description: string;
        time?: { lastSeenAt: string; noticedMissingAt: string };
      }
    | { kind: "found"; description?: string; time?: { foundAt: string } }
  );

export const postKindLabels: Record<PostKind, string> = {
  lost: "분실",
  found: "습득",
};

//구역, 색 타입 정의
export type ZoneFilter = "all" | ZoneLabel;

export const zoneColors: Record<ZoneFilter, string> = {
  all: "#DCDCDC",
  zone1: "#F3CBCC",
  zone2: "#F7EDB0",
  zone3: "#ACDBF0",
  zone4: "#DBEEAE",
  zone5: "#D3C1ED",
};

export const zoneFilters: readonly ZoneFilter[] = [
  "all",
  "zone1",
  "zone2",
  "zone3",
  "zone4",
  "zone5",
];
export const zoneFilterLabels: Record<ZoneFilter, string> = {
  all: "전체",
  zone1: "1구역",
  zone2: "2구역",
  zone3: "3구역",
  zone4: "4구역",
  zone5: "5구역",
};

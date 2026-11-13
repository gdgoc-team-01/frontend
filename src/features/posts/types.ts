// Public UI model only, not an agreed backend response schema.
// Exact coordinates, original images and identifying information are excluded.
export type ZoneLabel = "zone1" | "zone2" | "zone3" | "zone4" | "zone5";

type PublicPostBase = { id: string; title: string; zoneLabel: ZoneLabel };

export type PostKind = "lost" | "found";

export type PostFilter = "all" | PostKind;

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
        time: { lastSeenLabel: string; noticedMissingLabel: string };
      }
    | { kind: "found"; description?: string; time: { foundAtLabel: string } }
  );

export const postKindLabels: Record<PostKind, string> = {
  lost: "분실",
  found: "습득",
};

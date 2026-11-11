// Public UI model only, not an agreed backend response schema.
// Exact coordinates, original images and identifying information are excluded.
type PublicPostBase = { id: string; title: string; zoneLabel: string };

export type PostKind = "lost" | "found";

export type PublicPost = PublicPostBase & (
  | { kind: "lost"; description: string;
      time: { lastSeenLabel: string; noticedMissingLabel: string } }
  | { kind: "found"; description?: string;
      time: { foundAtLabel: string } }
);

export const postKindLabels: Record<PostKind, string> = {
  lost: "분실",
  found: "습득",
};

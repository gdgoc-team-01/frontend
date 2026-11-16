import type { ZoneLabel } from "../../posts/types";

type Point = { x: number; y: number };
export type MapSize = { width: number; height: number };
export type MapFrame = MapSize & Point;
export type ZoneMapCamera = { x: number; y: number; zoom: number };

const FOCUSED_MAP_ZOOM = 776 / 418;
const FOCUSED_MAP_OFFSET_Y = 24;

export function getFocusSheetTop(initialTop: number, currentTop: number): number {
  "worklet";
  if (initialTop < 0) return currentTop;
  return Math.max(initialTop, currentTop);
}

// Figma 267:16211: the map artwork bounds exclude the enclosing frame's padding.
// Badge centers are normalized to that artwork, matching entire-map.svg's viewBox.
const artwork = { x: 13.54, y: 140.87, width: 362.924, height: 376.113 };
const badgeCenters: readonly { zone: ZoneLabel; x: number; y: number }[] = [
  { zone: "zone1", x: 245, y: 261 },
  { zone: "zone2", x: 61, y: 389 },
  { zone: "zone3", x: 308, y: 362 },
  { zone: "zone4", x: 204, y: 402 },
  { zone: "zone5", x: 191, y: 480 },
];

export const zoneMapButtons = badgeCenters.map(({ zone, x, y }) => ({
  zone,
  x: (x - artwork.x) / artwork.width,
  y: (y - artwork.y) / artwork.height,
}));

export function getZoneMapCamera(selectedZone: ZoneLabel | null): ZoneMapCamera {
  const selected = zoneMapButtons.find(({ zone }) => zone === selectedZone);
  // Figma uses a 418pt overview map and a 776pt focused map.
  return selected
    ? { x: selected.x, y: selected.y, zoom: FOCUSED_MAP_ZOOM }
    : { x: 0.5, y: 0.5, zoom: 1 };
}

export function getZoneMapRenderCenter(
  overviewFrame: MapFrame,
  viewport: MapSize,
  sheetTop: number,
  camera: ZoneMapCamera,
): Point {
  "worklet";
  const progress = Math.max(
    0,
    Math.min(1, (camera.zoom - 1) / (FOCUSED_MAP_ZOOM - 1)),
  );
  const visibleHeight =
    sheetTop < 0
      ? viewport.height
      : Math.max(0, Math.min(viewport.height, sheetTop));
  const overviewCenter = {
    x: overviewFrame.x + overviewFrame.width / 2,
    y: overviewFrame.y + overviewFrame.height / 2,
  };
  return {
    x: overviewCenter.x + (viewport.width / 2 - overviewCenter.x) * progress,
    y: overviewCenter.y +
      (visibleHeight / 2 + FOCUSED_MAP_OFFSET_Y - overviewCenter.y) * progress,
  };
}

// Offset from the viewport center. Shared by the artwork and constant-size badges.
export function projectZoneMapPoint(
  point: Point,
  mapSize: MapSize,
  camera: ZoneMapCamera,
): Point {
  "worklet";
  return {
    x: (point.x - camera.x) * mapSize.width * camera.zoom,
    y: (point.y - camera.y) * mapSize.height * camera.zoom,
  };
}

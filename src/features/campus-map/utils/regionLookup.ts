import type { MapPoint } from "./mapCoordinates";

type Polygon = readonly (readonly number[])[];
type NamedRegion = { name: string; polygons: readonly Polygon[] };

export function isPointInPolygon(point: MapPoint, polygon: Polygon): boolean {
  "worklet";
  if (polygon.length < 3) return false;

  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [ax, ay] = polygon[j];
    const [bx, by] = polygon[i];
    const dx = bx - ax;
    const dy = by - ay;
    const length = Math.hypot(dx, dy);

    // Treat points on an edge or vertex as part of the polygon.
    if (length > 0) {
      const cross = (point.x - ax) * dy - (point.y - ay) * dx;
      const dot = (point.x - ax) * dx + (point.y - ay) * dy;
      if (Math.abs(cross) / length <= 1e-7 && dot >= 0 && dot <= length * length) {
        return true;
      }
    }

    if (
      (ay > point.y) !== (by > point.y) &&
      point.x < ((bx - ax) * (point.y - ay)) / (by - ay) + ax
    ) {
      inside = !inside;
    }
  }
  return inside;
}

export function findRegionName(
  point: MapPoint,
  regions: readonly NamedRegion[],
): string | null {
  "worklet";
  for (const region of regions) {
    for (const polygon of region.polygons) {
      if (isPointInPolygon(point, polygon)) return region.name;
    }
  }
  return null;
}

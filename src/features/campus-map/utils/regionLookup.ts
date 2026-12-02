import type { ZoneLabel } from "@/features/posts/types";
import type { MapPoint } from "./mapCoordinates";

type Polygon = readonly (readonly number[])[];
type NamedBuilding = { name: string; rings: readonly Polygon[] };
export type CampusZonePolygon = {
  id: string;
  zone: ZoneLabel;
  polygon: Polygon;
  buildings: readonly NamedBuilding[];
};

type CampusZoneOutline = {
  id: string;
  fill: string;
  points: readonly MapPoint[];
  buildings: readonly {
    name: string | null;
    points: readonly MapPoint[];
    rings: readonly (readonly MapPoint[])[];
  }[];
};

// The colored outlines follow the existing map badge numbering.
const zoneByFill: Readonly<Partial<Record<string, ZoneLabel>>> = {
  "#FFEEEB": "zone1",
  "#FFF9E1": "zone2",
  "#F6FFDE": "zone3",
  "#E2F6FF": "zone4",
  "#F3EBFF": "zone5",
};

function toPolygon(points: readonly MapPoint[]): Polygon {
  return points.map(({ x, y }) => [x, y] as const);
}

export function prepareCampusZonePolygons(
  zones: readonly CampusZoneOutline[],
): readonly CampusZonePolygon[] {
  return zones.flatMap(({ id, fill, points, buildings }) => {
    const zone = zoneByFill[fill];
    if (!zone) return [];

    const namedBuildings = buildings.flatMap((building) => {
      const name = building.name?.trim();
      if (!name) return [];

      const rings = building.rings.length ? building.rings : [building.points];
      return [{ name, rings: rings.map(toPolygon) }];
    });

    return [{ id, zone, polygon: toPolygon(points), buildings: namedBuildings }];
  });
}

// Worklets capture helpers eagerly, so define this before the lookup worklets.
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
      if (
        Math.abs(cross) / length <= 1e-7 &&
        dot >= 0 &&
        dot <= length * length
      ) {
        return true;
      }
    }

    if (
      ay > point.y !== by > point.y &&
      point.x < ((bx - ax) * (point.y - ay)) / (by - ay) + ax
    ) {
      inside = !inside;
    }
  }
  return inside;
}

export function findCampusZone(
  point: MapPoint,
  zones: readonly CampusZonePolygon[],
): CampusZonePolygon | null {
  "worklet";
  for (const zone of zones) {
    if (isPointInPolygon(point, zone.polygon)) return zone;
  }
  return null;
}

export function findCampusBuildingName(
  point: MapPoint,
  buildings: readonly NamedBuilding[],
): string | null {
  "worklet";
  for (const { name, rings } of buildings) {
    let inside = false;
    // Even-odd containment supports separate rings and interior holes.
    for (const ring of rings) {
      if (isPointInPolygon(point, ring)) inside = !inside;
    }
    if (inside) return name;
  }
  return null;
}

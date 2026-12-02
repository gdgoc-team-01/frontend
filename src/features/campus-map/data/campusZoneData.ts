import type { MapPoint } from "../utils/mapCoordinates";
import { prepareCampusZonePolygons } from "../utils/regionLookup";
import campusMapJson from "./campus-zones-buildings.json";

type Building = {
  id: string;
  name: string | null;
  zoneId: string | null;
  fill: string;
  sourceTag: "rect" | "path" | "circle";
  transform: string | null;
  approximate: boolean;
  points: MapPoint[];
  rings: MapPoint[][];
  zoneOverlapRatio: number;
};

type Zone = {
  id: string;
  fill: string;
  points: MapPoint[];
  buildings: Building[];
};

export type CampusMap = {
  viewBox: number[];
  zones: Zone[];
  unassignedBuildings: Building[];
};

const campusMap = campusMapJson as CampusMap;

export const campusZonePolygons = prepareCampusZonePolygons(campusMap.zones);

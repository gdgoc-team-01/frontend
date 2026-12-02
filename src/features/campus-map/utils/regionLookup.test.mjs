import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import {
  findCampusBuildingName,
  findCampusZone,
  isPointInPolygon,
  prepareCampusZonePolygons,
} from "./regionLookup.ts";

const square = [[0, 0], [10, 0], [10, 10], [0, 10]];

test("recognizes inside, outside, edges and vertices in either winding order", () => {
  for (const polygon of [square, [...square].reverse()]) {
    assert.equal(isPointInPolygon({ x: 5, y: 5 }, polygon), true);
    assert.equal(isPointInPolygon({ x: 11, y: 5 }, polygon), false);
    assert.equal(isPointInPolygon({ x: 5, y: 0 }, polygon), true);
    assert.equal(isPointInPolygon({ x: 10, y: 5 }, polygon), true);
    assert.equal(isPointInPolygon({ x: 0, y: 0 }, polygon), true);
  }
});

test("handles concave polygons and repeated closing vertices", () => {
  const concave = [[0, 0], [10, 0], [10, 4], [4, 4], [4, 10], [0, 10], [0, 0]];
  assert.equal(isPointInPolygon({ x: 2, y: 8 }, concave), true);
  assert.equal(isPointInPolygon({ x: 8, y: 8 }, concave), false);
  assert.equal(isPointInPolygon({ x: 20, y: 20 }, concave), false);
});

test("matches named building rings from the zone outline and skips unnamed buildings", () => {
  const points = square.map(([x, y]) => ({ x, y }));
  const hole = [{ x: 3, y: 3 }, { x: 7, y: 3 }, { x: 7, y: 7 }, { x: 3, y: 7 }];
  const [zone] = prepareCampusZonePolygons([{
    id: "test",
    fill: "#FFEEEB",
    points,
    buildings: [
      { name: null, points, rings: [] },
      { name: "예시 건물", points, rings: [points, hole] },
    ],
  }]);
  assert.equal(findCampusBuildingName({ x: 1, y: 1 }, zone.buildings), "예시 건물");
  assert.equal(findCampusBuildingName({ x: 5, y: 5 }, zone.buildings), null);
  assert.equal(findCampusBuildingName({ x: 15, y: 15 }, zone.buildings), null);
  assert.equal(isPointInPolygon({ x: 1, y: 1 }, [[0, 0], [2, 2]]), false);
});

test("matches the five campus areas in the supplied SVG boundaries", () => {
  const { zones } = JSON.parse(
    readFileSync(new URL("../data/campus-zones-buildings.json", import.meta.url), "utf8"),
  );
  const boundaries = prepareCampusZonePolygons(zones);
  assert.equal(boundaries.length, 23);
  for (const { id, polygon } of boundaries) {
    for (const [x, y] of polygon) {
      assert.equal(isPointInPolygon({ x, y }, polygon), true, id);
    }
  }

  const cases = [
    [{ x: 800, y: 390 }, "zone1"],
    [{ x: 160, y: 855 }, "zone2"],
    [{ x: 1020, y: 780 }, "zone3"],
    [{ x: 650, y: 880 }, "zone4"],
    [{ x: 600, y: 1085 }, "zone5"],
    [zones[0].points[0], "zone1"],
    [{ x: 610, y: 1160 }, null], // A gap between mapped areas.
    [{ x: 0, y: 0 }, null],
  ];
  for (const [point, expected] of cases) {
    assert.equal(findCampusZone(point, boundaries)?.zone ?? null, expected);
  }
});

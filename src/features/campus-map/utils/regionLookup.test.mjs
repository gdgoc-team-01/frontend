import assert from "node:assert/strict";
import test from "node:test";
import { campusNamedRegions } from "../data/campusMapRegionData.ts";
import { findRegionName, isPointInPolygon } from "./regionLookup.ts";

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

test("matches any polygon in a region and resolves overlap in data order", () => {
  const regions = [
    { name: "first", polygons: [square, [[20, 20], [30, 20], [30, 30], [20, 30]]] },
    { name: "second", polygons: [square] },
  ];
  assert.equal(findRegionName({ x: 5, y: 5 }, regions), "first");
  assert.equal(findRegionName({ x: 25, y: 25 }, regions), "first");
  assert.equal(findRegionName({ x: 15, y: 15 }, regions), null);
  assert.equal(findRegionName({ x: 5, y: 5 }, []), null);
  assert.equal(isPointInPolygon({ x: 1, y: 1 }, [[0, 0], [2, 2]]), false);
});

test("every vertex in the supplied campus data belongs to its polygon", () => {
  for (const region of campusNamedRegions) {
    for (const polygon of region.polygons) {
      for (const [x, y] of polygon) {
        assert.equal(isPointInPolygon({ x, y }, polygon), true, region.id);
      }
    }
  }
});

import assert from "node:assert/strict";
import test from "node:test";
import {
  constrainMapCenter,
  getMapTranslation,
  MAP_HEIGHT,
  MAP_WIDTH,
  moveMapCenter,
} from "./mapCoordinates.ts";

test("initial center displays the map without translation", () => {
  assert.deepEqual(
    getMapTranslation({ x: MAP_WIDTH / 2, y: MAP_HEIGHT / 2 }, 0.5),
    { x: 0, y: 0 },
  );
});

test("screen drag updates SVG coordinates and moves the rendered map by the same distance", () => {
  const initial = { x: MAP_WIDTH / 2, y: MAP_HEIGHT / 2 };
  for (const scale of [0.25, 0.5, 1]) {
    const next = moveMapCenter(initial, { x: 30, y: -20 }, scale);
    assert.deepEqual(next, { x: initial.x - 30 / scale, y: initial.y + 20 / scale });
    assert.deepEqual(getMapTranslation(next, scale), { x: 30, y: -20 });
  }
});

test("subsequent drags accumulate in map coordinates", () => {
  const first = moveMapCenter({ x: 626, y: 649 }, { x: 20, y: 10 }, 0.5);
  const second = moveMapCenter(first, { x: -5, y: 20 }, 0.5);
  assert.deepEqual(second, { x: 596, y: 589 });
});

test("drag before layout leaves the center unchanged", () => {
  assert.deepEqual(
    moveMapCenter({ x: 626, y: 649 }, { x: 20, y: 10 }, 0),
    { x: 626, y: 649 },
  );
});

test("boundary placeholder allows positions outside the map", () => {
  assert.deepEqual(constrainMapCenter({ x: -100, y: 2000 }), { x: -100, y: 2000 });
});

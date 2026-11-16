import assert from "node:assert/strict";
import test from "node:test";
import {
  getZoneMapCamera,
  getFocusSheetTop,
  getZoneMapRenderCenter,
  projectZoneMapPoint,
  zoneMapButtons,
} from "./zoneMapCamera.ts";

function assertClose(actual, expected) {
  assert.ok(Math.abs(actual - expected) < 1e-6, `${actual} != ${expected}`);
}

test("overview badge centers match the Figma artwork, excluding frame padding", () => {
  const expected = {
    zone1: [245, 261],
    zone2: [61, 389],
    zone3: [308, 362],
    zone4: [204, 402],
    zone5: [191, 480],
  };
  const mapSize = { width: 362.924, height: 376.113 };
  for (const button of zoneMapButtons) {
    const offset = projectZoneMapPoint(button, mapSize, getZoneMapCamera(null));
    const [x, y] = expected[button.zone];
    assertClose(offset.x + mapSize.width / 2 + 13.54, x);
    assertClose(offset.y + mapSize.height / 2 + 140.87, y);
  }
});

test("every selected zone is centered and enlarged at different viewport sizes", () => {
  for (const mapSize of [
    { width: 280, height: 290.28753993610226 },
    { width: 345, height: 357.6757188498403 },
    { width: 680, height: 704.9840255591054 },
  ]) {
    for (const button of zoneMapButtons) {
      const camera = getZoneMapCamera(button.zone);
      assert.ok(camera.zoom > 1);
      assert.deepEqual(projectZoneMapPoint(button, mapSize, camera), { x: 0, y: 0 });
    }
  }
});

test("map and button positions stay aligned throughout camera transitions", () => {
  const mapSize = { width: 345, height: 357.6757188498403 };
  const origin = getZoneMapCamera(null);
  for (const button of zoneMapButtons) {
    const target = getZoneMapCamera(button.zone);
    for (const progress of [0, 0.25, 0.5, 1]) {
      const camera = {
        x: origin.x + (target.x - origin.x) * progress,
        y: origin.y + (target.y - origin.y) * progress,
        zoom: origin.zoom + (target.zoom - origin.zoom) * progress,
      };
      const badge = projectZoneMapPoint(button, mapSize, camera);
      const mapTranslation = projectZoneMapPoint({ x: 0.5, y: 0.5 }, mapSize, camera);
      assertClose(badge.x, (button.x - 0.5) * mapSize.width * camera.zoom + mapTranslation.x);
      assertClose(badge.y, (button.y - 0.5) * mapSize.height * camera.zoom + mapTranslation.y);
    }
  }
});

test("clearing a selection restores the overview scale and center", () => {
  assert.deepEqual(getZoneMapCamera(null), { x: 0.5, y: 0.5, zoom: 1 });
  assert.deepEqual(
    projectZoneMapPoint({ x: 0.5, y: 0.5 }, { width: 345, height: 356 }, getZoneMapCamera(null)),
    { x: 0, y: 0 },
  );
});

test("overview remains in its original frame regardless of sheet position", () => {
  const frame = { x: 24, y: 98, width: 345, height: 354 };
  const viewport = { width: 393, height: 700 };
  for (const sheetTop of [-1, 550, 380, 140]) {
    assert.deepEqual(
      getZoneMapRenderCenter(frame, viewport, sheetTop, getZoneMapCamera(null)),
      { x: 196.5, y: 275 },
    );
  }
});

test("selected badges settle 24 points below the visible screen center above the sheet", () => {
  const cases = [
    {
      viewport: { width: 393, height: 700 },
      frame: { x: 24, y: 98, width: 345, height: 354 },
      sheetTops: [380, 140],
    },
    {
      viewport: { width: 360, height: 560 },
      frame: { x: 24, y: 29, width: 312, height: 352 },
      sheetTops: [240, 112],
    },
  ];
  for (const { viewport, frame, sheetTops } of cases) {
    const scale = Math.min(frame.width / 1252, frame.height / 1298);
    const mapSize = { width: 1252 * scale, height: 1298 * scale };
    for (const sheetTop of sheetTops) {
      for (const button of zoneMapButtons) {
        const camera = getZoneMapCamera(button.zone);
        const center = getZoneMapRenderCenter(frame, viewport, sheetTop, camera);
        const point = projectZoneMapPoint(button, mapSize, camera);
        assertClose(center.x + point.x, viewport.width / 2);
        assertClose(center.y + point.y, sheetTop / 2 + 24);
        assert.notEqual(center.y, frame.y + frame.height / 2);
      }
    }
  }
});

test("camera center interpolates smoothly and restores the original frame", () => {
  const frame = { x: 24, y: 98, width: 345, height: 354 };
  const viewport = { width: 393, height: 700 };
  const overview = getZoneMapCamera(null);
  const focused = getZoneMapCamera("zone1");
  for (const progress of [0, 0.25, 0.5, 0.75, 1]) {
    const camera = {
      x: overview.x + (focused.x - overview.x) * progress,
      y: overview.y + (focused.y - overview.y) * progress,
      zoom: overview.zoom + (focused.zoom - overview.zoom) * progress,
    };
    const center = getZoneMapRenderCenter(frame, viewport, 380, camera);
    assertClose(center.x, 196.5);
    assertClose(center.y, 275 + (214 - 275) * progress);
  }
});

test("upward sheet dragging keeps the initial map focus, downward expansion follows", () => {
  const positions = [380, 140, 280, 380, 460, 550];
  assert.deepEqual(
    positions.map((position) => getFocusSheetTop(380, position)),
    [380, 380, 380, 380, 460, 550],
  );
  const frame = { x: 24, y: 98, width: 345, height: 354 };
  const viewport = { width: 393, height: 700 };
  const camera = getZoneMapCamera("zone1");
  assert.equal(getZoneMapRenderCenter(frame, viewport, getFocusSheetTop(380, 140), camera).y, 214);
  assert.equal(getZoneMapRenderCenter(frame, viewport, getFocusSheetTop(380, 550), camera).y, 299);
});

test("focus uses the initial snap point until sheet position becomes available", () => {
  assert.equal(getFocusSheetTop(380, -1), 380);
  assert.equal(getFocusSheetTop(-1, -1), -1);
});

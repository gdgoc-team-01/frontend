export type MapPoint = { x: number; y: number };

// SVG viewBox dimensions, independent of the device screen size.
export const MAP_WIDTH = 1252;
export const MAP_HEIGHT = 1298;

export function constrainMapCenter(nextCenter: MapPoint): MapPoint {
  "worklet";
  if (nextCenter.x > MAP_WIDTH) return { ...nextCenter, x: MAP_WIDTH };
  if (nextCenter.y > MAP_HEIGHT) return { ...nextCenter, y: MAP_HEIGHT };
  if (nextCenter.x < 0) return { ...nextCenter, x: 0 };
  if (nextCenter.y < 0) return { ...nextCenter, y: 0 };
  return nextCenter;
}

//전체 svg이미지 내에서의 좌표
export function moveMapCenter(
  center: MapPoint,
  screenDelta: MapPoint,
  displayScale: number,
): MapPoint {
  "worklet";
  if (displayScale <= 0) return center;
  return {
    x: center.x - screenDelta.x / displayScale,
    y: center.y - screenDelta.y / displayScale,
  };
}

//전체 svg이미 좌표를 실제 이미지에서 이동해야되는 좌표
export function getMapTranslation(
  center: MapPoint,
  displayScale: number,
): MapPoint {
  "worklet";
  return {
    x: (MAP_WIDTH / 2 - center.x) * displayScale,
    y: (MAP_HEIGHT / 2 - center.y) * displayScale,
  };
}

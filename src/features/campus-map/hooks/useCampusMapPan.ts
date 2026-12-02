import {
  usePanGesture,
  usePinchGesture,
  useSimultaneousGestures,
} from "react-native-gesture-handler";
import { useAnimatedStyle, useSharedValue } from "react-native-reanimated";
import {
  constrainMapCenter,
  getMapTranslation,
  MAP_HEIGHT,
  MAP_WIDTH,
  moveMapCenter,
  type MapPoint,
} from "../utils/mapCoordinates";

export default function useCampusMapPan(
  displayScale: number,
  initialCenter?: MapPoint,
) {
  // The SVG coordinate directly under the fixed marker, not a screen offset.
  const center = useSharedValue<MapPoint>(initialCenter ?? {
    x: MAP_WIDTH / 2,
    y: MAP_HEIGHT / 2,
  });
  const zoom = useSharedValue(1);
  const pinchStartZoom = useSharedValue(1);
  const isPinching = useSharedValue(false);

  const pan = usePanGesture({
    enabled: displayScale > 0,
    maxPointers: 1,
    onUpdate: (event) => {
      "worklet";
      if (isPinching.value || event.numberOfPointers !== 1) return;
      center.value = constrainMapCenter(
        moveMapCenter(
          center.value,
          { x: event.changeX, y: event.changeY },
          displayScale * zoom.value,
        ),
      );
    },
  });

  const pinch = usePinchGesture({
    enabled: displayScale > 0,
    onActivate: () => {
      "worklet";
      isPinching.value = true;
      pinchStartZoom.value = zoom.value;
    },
    onUpdate: (event) => {
      "worklet";
      zoom.value = Math.min(4, Math.max(1, pinchStartZoom.value * event.scale));
    },
    onFinalize: () => {
      "worklet";
      isPinching.value = false;
    },
  });
  const gesture = useSimultaneousGestures(pan, pinch);

  const animatedMapStyle = useAnimatedStyle(() => {
    const translation = getMapTranslation(
      center.value,
      displayScale * zoom.value,
    );
    return {
      transform: [
        { translateX: translation.x },
        { translateY: translation.y },
        { scale: zoom.value },
      ],
    };
  });

  function moveMap(deltaX: number, deltaY: number) {
    center.value = constrainMapCenter(
      moveMapCenter(
        center.value,
        { x: deltaX, y: deltaY },
        displayScale * zoom.value,
      ),
    );
  }

  return { center, gesture, animatedMapStyle, moveMap };
}

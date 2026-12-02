import { zoneFilterLabels, type ZoneLabel } from "@/features/posts/types";
import { Image } from "expo-image";
import { useState, type ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";
import { GestureDetector } from "react-native-gesture-handler";
import Animated, { useAnimatedReaction } from "react-native-reanimated";
import { scheduleOnRN } from "react-native-worklets";
import { campusZonePolygons } from "../data/campusZoneData";
import useCampusMapPan from "../hooks/useCampusMapPan";
import { MAP_HEIGHT, MAP_WIDTH, type MapPoint } from "../utils/mapCoordinates";
import { findCampusBuildingName, findCampusZone } from "../utils/regionLookup";

type LocationLabel = { zone: ZoneLabel | null; regionName: string | null };
type SelectedLocation = { point: MapPoint; zone: ZoneLabel; name?: string };

type CampusLocationPickerProps = {
  initialPoint?: MapPoint;
  renderFooter?: (selection: LocationLabel & {
    getSelection: () => SelectedLocation | null;
  }) => ReactNode;
};

function readLocationLabel(point: MapPoint): LocationLabel {
  "worklet";
  const area = findCampusZone(point, campusZonePolygons);
  return {
    zone: area?.zone ?? null,
    regionName: area ? findCampusBuildingName(point, area.buildings) : null,
  };
}

export default function CampusLocationPicker({
  initialPoint,
  renderFooter,
}: CampusLocationPickerProps) {
  const [viewport, setViewport] = useState({ width: 0, height: 0 });
  const [location, setLocation] = useState(() =>
    readLocationLabel(initialPoint ?? { x: MAP_WIDTH / 2, y: MAP_HEIGHT / 2 }),
  );
  const displayScale = Math.min(
    viewport.width / MAP_WIDTH,
    viewport.height / MAP_HEIGHT,
  );
  const { center, gesture, animatedMapStyle, moveMap } = useCampusMapPan(
    displayScale,
    initialPoint,
  );

  useAnimatedReaction(
    () => {
      "worklet";
      return readLocationLabel(center.value);
    },
    (next, previous) => {
      "worklet";
      if (next.zone !== previous?.zone || next.regionName !== previous?.regionName) {
        scheduleOnRN(setLocation, next);
      }
    },
  );

  return (
    <View style={styles.screen}>
      {!renderFooter && (
        <View style={styles.locationInfo}>
          <Text style={styles.locationLabel}>선택한 장소</Text>
          <Text accessibilityLiveRegion="polite" style={styles.locationName}>
            {location.zone
              ? location.regionName ?? zoneFilterLabels[location.zone]
              : "선택할 수 있는 구역이 아니에요"}
          </Text>
        </View>
      )}
      <GestureDetector gesture={gesture} touchAction="none">
        <View
          style={styles.container}
          collapsable={false}
          onLayout={({ nativeEvent: { layout } }) => {
            setViewport((current) =>
              current.width === layout.width && current.height === layout.height
                ? current
                : { width: layout.width, height: layout.height },
            );
          }}
          accessible
          accessibilityLabel="캠퍼스 지도. 지도를 움직여 중앙 마커의 위치를 선택하세요."
          accessibilityActions={[
            { name: "moveLeft", label: "지도 왼쪽으로 이동" },
            { name: "moveRight", label: "지도 오른쪽으로 이동" },
            { name: "moveUp", label: "지도 위로 이동" },
            { name: "moveDown", label: "지도 아래로 이동" },
          ]}
          onAccessibilityAction={({ nativeEvent: { actionName } }) => {
            if (actionName === "moveLeft") moveMap(-48, 0);
            if (actionName === "moveRight") moveMap(48, 0);
            if (actionName === "moveUp") moveMap(0, -48);
            if (actionName === "moveDown") moveMap(0, 48);
          }}
        >
          <Animated.View
            style={[
              styles.mapCanvas,
              {
                width: MAP_WIDTH * displayScale,
                height: MAP_HEIGHT * displayScale,
              },
              animatedMapStyle,
            ]}
          >
            <Image
              source={require("../../../assets/map/entire-map.svg")}
              style={styles.map}
              contentFit="contain"
              accessible={false}
            />
          </Animated.View>
          <View style={styles.markerPosition} pointerEvents="none">
            <Image
              source={require("../../../assets/map/map-marker-icon.svg")}
              style={styles.marker}
              contentFit="contain"
              accessible={false}
            />
          </View>
        </View>
      </GestureDetector>
      {renderFooter?.({
        ...location,
        getSelection: () => {
          const point = center.get();
          const { zone, regionName } = readLocationLabel(point);
          return zone ? { point, zone, name: regionName ?? undefined } : null;
        },
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#FFFFFF" },
  locationInfo: { padding: 16, gap: 4 },
  locationLabel: { fontSize: 14, color: "#797979" },
  locationName: { fontSize: 18, fontWeight: "600", color: "#222222" },
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
  },
  mapCanvas: { position: "absolute" },
  map: { width: "100%", height: "100%" },
  markerPosition: {
    position: "absolute",
    left: "50%",
    top: "50%",
    marginLeft: -22,
    // Align the SVG's visible tip with the center of the map viewport.
    marginTop: -41.25,
  },
  marker: { width: 44, height: 44 },
});

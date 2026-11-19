import type { ZoneLabel } from "@/features/posts/types";
import { Image } from "expo-image";
import { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  type SharedValue,
} from "react-native-reanimated";
import { MAP_HEIGHT, MAP_WIDTH } from "../utils/mapCoordinates";
import {
  getZoneMapCamera,
  getZoneMapRenderCenter,
  projectZoneMapPoint,
  zoneMapButtons,
  type MapFrame,
  type MapSize,
  type ZoneMapCamera,
} from "../utils/zoneMapCamera";

const BADGE_SIZE = 40;
const FRAME_BORDER_WIDTH = 1;

type CampusZoneMapProps = {
  selectedZone: ZoneLabel | null;
  postCounts: Record<ZoneLabel, number>;
  onSelectZone: (zone: ZoneLabel) => void;
  onClearSelection: () => void;
  overviewFrame: MapFrame;
  focusSheetTop: SharedValue<number>;
};

type ZoneCountButtonProps = {
  button: (typeof zoneMapButtons)[number];
  mapSize: MapSize;
  viewport: MapSize;
  overviewFrame: MapFrame;
  focusSheetTop: SharedValue<number>;
  camera: SharedValue<ZoneMapCamera>;
  count: number;
  selected: boolean;
  onPress: () => void;
};

function ZoneCountButton({
  button,
  mapSize,
  viewport,
  overviewFrame,
  focusSheetTop,
  camera,
  count,
  selected,
  onPress,
}: ZoneCountButtonProps) {
  const positionStyle = useAnimatedStyle(() => {
    const point = projectZoneMapPoint(button, mapSize, camera.value);
    const center = getZoneMapRenderCenter(
      overviewFrame,
      viewport,
      focusSheetTop.value,
      camera.value,
    );
    return {
      transform: [
        { translateX: center.x + point.x - BADGE_SIZE / 2 },
        { translateY: center.y + point.y - BADGE_SIZE / 2 },
      ],
    };
  });

  return (
    <Animated.View style={[styles.badgePosition, positionStyle]}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${button.zone.replace("zone", "")}구역 게시글 ${count}개 보기`}
        accessibilityHint={
          selected
            ? "다시 누르면 전체 지도로 돌아갑니다."
            : "이 구역을 확대하고 게시글을 표시합니다."
        }
        accessibilityState={{ selected }}
        onPress={onPress}
        hitSlop={6}
        style={[styles.zoneButton, selected && styles.selectedButton]}
      >
        <Text style={[styles.zoneText, selected && styles.selectedText]}>
          {count}
        </Text>
      </Pressable>
    </Animated.View>
  );
}

export default function CampusZoneMap({
  selectedZone,
  postCounts,
  onSelectZone,
  onClearSelection,
  overviewFrame,
  focusSheetTop,
}: CampusZoneMapProps) {
  const [size, setSize] = useState({ width: 0, height: 0 });
  // Base artwork size comes from the original map frame, independently of the sheet.
  const scale = Math.min(
    overviewFrame.width / MAP_WIDTH,
    overviewFrame.height / MAP_HEIGHT,
  );
  const mapSize = { width: MAP_WIDTH * scale, height: MAP_HEIGHT * scale };
  const frameSize = {
    width: overviewFrame.width + FRAME_BORDER_WIDTH * 2,
    height: overviewFrame.height + FRAME_BORDER_WIDTH * 2,
  };
  const camera = useSharedValue(getZoneMapCamera(selectedZone));

  useEffect(() => {
    camera.value = withTiming(getZoneMapCamera(selectedZone), {
      duration: 300,
    });
  }, [selectedZone, camera]);

  const mapStyle = useAnimatedStyle(() => {
    const offset = projectZoneMapPoint(
      { x: 0.5, y: 0.5 },
      mapSize,
      camera.value,
    );
    const center = getZoneMapRenderCenter(
      overviewFrame,
      size,
      focusSheetTop.value,
      camera.value,
    );
    return {
      transform: [
        { translateX: center.x - size.width / 2 + offset.x },
        { translateY: center.y - size.height / 2 + offset.y },
        { scale: camera.value.zoom },
      ],
    };
  });

  return (
    <View
      style={[StyleSheet.absoluteFill, styles.container]}
      onLayout={({ nativeEvent: { layout } }) => {
        setSize((current) =>
          current.width === layout.width && current.height === layout.height
            ? current
            : { width: layout.width, height: layout.height },
        );
      }}
    >
      <Pressable
        style={StyleSheet.absoluteFill}
        onPress={onClearSelection}
        disabled={selectedZone === null}
        accessible={selectedZone !== null}
        accessibilityRole="button"
        accessibilityLabel="전체 지도 보기"
      />
      {scale > 0 && (
        <>
          <Animated.View
            pointerEvents="none"
            style={[
              styles.mapCanvas,
              {
                width: frameSize.width,
                height: frameSize.height,
                left: (size.width - frameSize.width) / 2,
                top: (size.height - frameSize.height) / 2,
              },
              mapStyle,
            ]}
          >
            <Image
              source={require("../../../assets/map/entire-map.svg")}
              style={{ width: mapSize.width, height: mapSize.height }}
              contentFit="contain"
              accessible={false}
            />
          </Animated.View>
          {zoneMapButtons
            .filter(
              ({ zone }) => selectedZone === null || selectedZone === zone,
            )
            .map((button) => (
              <ZoneCountButton
                key={button.zone}
                button={button}
                mapSize={mapSize}
                viewport={size}
                overviewFrame={overviewFrame}
                focusSheetTop={focusSheetTop}
                camera={camera}
                count={postCounts[button.zone]}
                selected={selectedZone === button.zone}
                onPress={() => onSelectZone(button.zone)}
              />
            ))}
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { overflow: "hidden" },
  mapCanvas: {
    position: "absolute",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: FRAME_BORDER_WIDTH,
    borderColor: "transparent",
    borderRadius: 20,
    backgroundColor: "#FFFFFF",
    overflow: "hidden",
  },
  badgePosition: {
    position: "absolute",
    left: 0,
    top: 0,
    width: BADGE_SIZE,
    height: BADGE_SIZE,
  },
  zoneButton: {
    width: BADGE_SIZE,
    height: BADGE_SIZE,
    borderRadius: BADGE_SIZE / 2,
    backgroundColor: "white",
    alignItems: "center",
    justifyContent: "center",
  },
  selectedButton: { backgroundColor: "#E60000" },
  zoneText: {
    fontFamily: "Pretendard-SemiBold",
    fontSize: 16,
    color: "#797979",
  },
  selectedText: { color: "#FFFFFF" },
});

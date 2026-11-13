import type { ZoneLabel } from "@/features/posts/types";
import { Image } from "expo-image";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { MAP_HEIGHT, MAP_WIDTH } from "../utils/mapCoordinates";

// Provisional UI positions and zone numbering for the five colored map areas.
const zoneButtons: readonly {
  zone: ZoneLabel;
  x: number;
  y: number;
}[] = [
  { zone: "zone1", x: 848, y: 428 },
  { zone: "zone2", x: 279, y: 788 },
  { zone: "zone3", x: 1015, y: 770 },
  { zone: "zone4", x: 683, y: 953 },
  { zone: "zone5", x: 571, y: 1133 },
];

type CampusZoneMapProps = {
  selectedZone: ZoneLabel | null;
  postCounts: Record<ZoneLabel, number>;
  onSelectZone: (zone: ZoneLabel) => void;
};

export default function CampusZoneMap({
  selectedZone,
  postCounts,
  onSelectZone,
}: CampusZoneMapProps) {
  const [size, setSize] = useState({ width: 0, height: 0 });
  const scale = Math.min(size.width / MAP_WIDTH, size.height / MAP_HEIGHT);

  return (
    <View
      style={styles.container}
      onLayout={({ nativeEvent: { layout } }) => {
        setSize((current) =>
          current.width === layout.width && current.height === layout.height
            ? current
            : { width: layout.width, height: layout.height },
        );
      }}
    >
      {scale > 0 && (
        <View style={{ width: MAP_WIDTH * scale, height: MAP_HEIGHT * scale }}>
          <Image
            source={require("../../../assets/map/entire-map.svg")}
            style={StyleSheet.absoluteFill}
            contentFit="contain"
            accessible={false}
          />
          {zoneButtons.map(({ zone, x, y }) => (
            <Pressable
              key={zone}
              accessibilityRole="button"
              accessibilityLabel={`${zone.replace("zone", "")}구역 게시글 ${postCounts[zone]}개 보기`}
              accessibilityState={{ selected: selectedZone === zone }}
              onPress={() => onSelectZone(zone)}
              style={[
                styles.zoneButton,
                {
                  left: x * scale - 24,
                  top: y * scale - 24,
                },
                selectedZone === zone && styles.selectedButton,
              ]}
            >
              <Text
                style={[
                  styles.zoneText,
                  selectedZone === zone && styles.selectedText,
                ]}
              >
                {postCounts[zone]}
              </Text>
            </Pressable>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
  zoneButton: {
    position: "absolute",
    width: 36,
    height: 36,
    borderRadius: 24,
    backgroundColor: "white",
    alignItems: "center",
    justifyContent: "center",
  },
  selectedButton: { backgroundColor: "#E60000" },
  zoneText: { fontSize: 12, fontWeight: "700", color: "#222222" },
  selectedText: { color: "#FFFFFF" },
});

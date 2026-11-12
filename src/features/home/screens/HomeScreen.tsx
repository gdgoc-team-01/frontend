import PostCard from "@/features/posts/components/PostCard";
import type { ZoneLabel } from "@/features/posts/types";
import { usePostStore } from "@/stores/postStore";
import BottomSheet, { BottomSheetFlatList } from "@gorhom/bottom-sheet";
import { useEffect, useMemo, useRef, useState } from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { useShallow } from "zustand/react/shallow";
import AIMatchingSection from "../components/AIMatchingSection";

const COLLAPSED_SHEET_HEIGHT = 200;
//샘플 버튼(추후 삭제 예정)
const SAMPLE_ZONE_BUTTONS: readonly { zoneLabel: ZoneLabel; count: number }[] =
  [
    { zoneLabel: "zone1", count: 12 },
    { zoneLabel: "zone2", count: 8 },
    { zoneLabel: "zone3", count: 24 },
    { zoneLabel: "zone4", count: 40 },
  ];

export default function HomeScreen() {
  const bottomSheetRef = useRef<BottomSheet>(null);
  const snapPoints = useMemo(() => [COLLAPSED_SHEET_HEIGHT, "65%"], []);
  const [selectedZone, setSelectedZone] = useState<ZoneLabel | null>(null);

  useEffect(() => {
    if (selectedZone === null) {
      bottomSheetRef.current?.snapToIndex(0);
    }
  }, [selectedZone]);

  const selectedPosts = usePostStore(
    useShallow((state) =>
      selectedZone ? state.getPostsByZone(selectedZone) : [],
    ),
  );

  return (
    <View style={styles.screen}>
      <View style={styles.mapSection}>
        <View style={styles.mapFrame}>
          <Image
            source={require("../../../assets/images/sample-map.jpg")}
            style={styles.map}
            resizeMode="contain"
            accessible
            accessibilityLabel="학교 지도"
          />
        </View>
        {/**지도위 샘플 버튼(추후 삭제 예정) */}
        <View style={styles.sampleButtonSection}>
          {SAMPLE_ZONE_BUTTONS.map(({ zoneLabel, count }) => (
            <Pressable
              key={zoneLabel}
              accessibilityRole="button"
              accessibilityLabel={`${zoneLabel}, 샘플 게시물 ${count}개`}
              accessibilityState={{ selected: selectedZone === zoneLabel }}
              style={[
                styles.sampleButton,
                selectedZone === zoneLabel && styles.sampleSelectedButton,
              ]}
              onPress={() =>
                setSelectedZone((prev) =>
                  prev === zoneLabel ? null : zoneLabel,
                )
              }
            >
              <Text>{count}</Text>
            </Pressable>
          ))}
        </View>
      </View>

      <BottomSheet
        ref={bottomSheetRef}
        index={0}
        snapPoints={snapPoints}
        enableDynamicSizing={false}
        enablePanDownToClose={false}
        enableHandlePanningGesture={selectedZone !== null}
        enableContentPanningGesture={selectedZone !== null}
        animateOnMount={false}
        backgroundStyle={styles.sheetBackground}
        handleIndicatorStyle={{
          backgroundColor: selectedZone === null ? "transparent" : "#CBD5E1",
        }}
      >
        <BottomSheetFlatList
          data={selectedPosts}
          renderItem={({ item }) => <PostCard post={item} />}
          keyExtractor={(item) => item.id}
          ListHeaderComponent={AIMatchingSection}
          style={styles.matchingSection}
        ></BottomSheetFlatList>
      </BottomSheet>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#F8FAFC" },
  mapSection: {
    flex: 1,
    minHeight: 0,
    justifyContent: "center",
    padding: 24,
    marginBottom: COLLAPSED_SHEET_HEIGHT,
  },
  mapFrame: {
    flex: 1,
    width: "100%",
    maxWidth: 360,
    maxHeight: 356,
    alignSelf: "center",
    borderRadius: 20,
    overflow: "hidden",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  map: { width: "100%", height: "100%" },
  sheetBackground: {
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  handleIndicator: { width: 40, backgroundColor: "#CBD5E1" },
  matchingSection: {
    paddingHorizontal: 24,
    gap: 20,
  },

  //지도위 샘플 버튼 디자인(추후 삭제 필요)
  sampleButtonSection: {
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: 8,
  },
  sampleButton: {
    width: 40,
    borderWidth: 2,
    borderColor: "black",
    borderRadius: 8,
    alignItems: "center",
  },
  sampleSelectedButton: {
    backgroundColor: "#E60000",
  },
});

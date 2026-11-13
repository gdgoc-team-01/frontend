import CampusZoneMap from "@/features/campus-map/components/CampusZoneMap";
import PostListSection from "@/features/posts/components/PostListSection";
import type { ZoneLabel } from "@/features/posts/types";
import { usePostStore } from "@/stores/postStore";
import BottomSheet from "@gorhom/bottom-sheet";
import { useEffect, useMemo, useRef, useState } from "react";
import { StyleSheet, Text, useWindowDimensions, View } from "react-native";
import { useShallow } from "zustand/react/shallow";
import AIMatchingSection from "../components/AIMatchingSection";

const COLLAPSED_SHEET_HEIGHT = 200;
const SELECTED_SHEET_HEIGHT = 380;

export default function HomeScreen() {
  const bottomSheetRef = useRef<BottomSheet>(null);
  const { height: windowHeight } = useWindowDimensions();
  const [selectedZone, setSelectedZone] = useState<ZoneLabel | null>(null);
  const hasSelectedZone = selectedZone !== null;
  const activeOffsetY = useMemo<[number, number] | undefined>(
    () => (hasSelectedZone ? undefined : [-windowHeight, windowHeight]),
    [hasSelectedZone, windowHeight],
  );
  const snapPoints = useMemo(
    () => [COLLAPSED_SHEET_HEIGHT, SELECTED_SHEET_HEIGHT, "80%"],
    [],
  );
  const posts = usePostStore((state) => state.posts);
  const postCounts = useMemo(() => {
    const counts: Record<ZoneLabel, number> = {
      zone1: 0,
      zone2: 0,
      zone3: 0,
      zone4: 0,
      zone5: 0,
    };
    for (const post of posts) counts[post.zoneLabel] += 1;
    return counts;
  }, [posts]);

  const selectedPosts = usePostStore(
    useShallow((state) =>
      selectedZone ? state.getPostsByZone(selectedZone) : [],
    ),
  );

  useEffect(() => {
    bottomSheetRef.current?.snapToIndex(selectedZone === null ? 0 : 1);
  }, [selectedZone]);

  return (
    <View style={styles.screen}>
      <View style={styles.mapSection}>
        <View style={styles.mapFrame}>
          <CampusZoneMap
            selectedZone={selectedZone}
            postCounts={postCounts}
            onSelectZone={(zone) =>
              setSelectedZone((current) => (current === zone ? null : zone))
            }
          />
        </View>
      </View>

      <BottomSheet
        ref={bottomSheetRef}
        index={0}
        snapPoints={snapPoints}
        enableDynamicSizing={false}
        enablePanDownToClose={false}
        enableHandlePanningGesture={hasSelectedZone}
        activeOffsetY={activeOffsetY}
        animateOnMount={false}
        backgroundStyle={styles.sheetBackground}
        handleIndicatorStyle={{
          backgroundColor: selectedZone === null ? "transparent" : "#CBD5E1",
        }}
      >
        <PostListSection
          variant="bottom-sheet"
          posts={selectedPosts}
          showPosts={selectedZone !== null}
          emptyMessage={
            selectedPosts.length === 0
              ? "이 구역에는 게시글이 없습니다."
              : "해당 유형의 게시글이 없습니다."
          }
          header={
            <View style={styles.listHeader}>
              <AIMatchingSection />
              {selectedZone && (
                <Text accessibilityRole="header" style={styles.zoneHeading}>
                  게시글
                </Text>
              )}
            </View>
          }
        />
      </BottomSheet>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#FFFFFF" },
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
  listHeader: { gap: 20 },
  zoneHeading: { fontSize: 20, fontWeight: "600", color: "#222222" },
  previewButton: {
    minHeight: 48,
    marginVertical: 12,
    paddingHorizontal: 16,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
    backgroundColor: "#F2F2F2",
  },
  previewButtonText: { fontSize: 16, fontWeight: "600", color: "#222222" },
  closePreviewButton: {
    alignSelf: "flex-end",
    minHeight: 48,
    minWidth: 48,
    paddingHorizontal: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  sheetBackground: {
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    boxShadow: "0px -4px 12px 0px #CCCCCC66",
  },
  handleIndicator: { width: 40, backgroundColor: "#CBD5E1" },
});

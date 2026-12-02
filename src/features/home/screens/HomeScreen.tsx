import Icon from "@/components/Icon";
import CampusZoneMap from "@/features/campus-map/components/CampusZoneMap";
import {
  getFocusSheetTop,
  type MapFrame,
} from "@/features/campus-map/utils/zoneMapCamera";
import PostListSection from "@/features/posts/components/PostListSection";
import { usePostsQuery } from "@/features/posts/hooks/usePostsQuery";
import type { ZoneLabel } from "@/features/posts/types";
import BottomSheet from "@gorhom/bottom-sheet";
import { useRouter } from "expo-router";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ActivityIndicator,
  Button,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { useDerivedValue, useSharedValue } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import AIMatchingSection from "../components/AIMatchingSection";

const COLLAPSED_SHEET_HEIGHT = 150;
const SELECTED_SHEET_HEIGHT = 380;
const MAP_FRAME_BORDER_WIDTH = 1;

export default function HomeScreen() {
  const router = useRouter();
  const bottomSheetRef = useRef<BottomSheet>(null);
  const insets = useSafeAreaInsets();
  const { height: windowHeight } = useWindowDimensions();
  const [selectedZone, setSelectedZone] = useState<ZoneLabel | null>(null);
  const [overviewFrame, setOverviewFrame] = useState<MapFrame>({
    x: 0,
    y: 0,
    width: 0,
    height: 0,
  });
  const initialFocusSheetTop = useSharedValue(-1);
  const sheetPosition = useSharedValue(-1);
  const focusSheetTop = useDerivedValue(() =>
    getFocusSheetTop(initialFocusSheetTop.value, sheetPosition.value),
  );
  const hasSelectedZone = selectedZone !== null;
  const activeOffsetY = useMemo<[number, number] | undefined>(
    () => (hasSelectedZone ? undefined : [-windowHeight, windowHeight]),
    [hasSelectedZone, windowHeight],
  );
  const snapPoints = useMemo(
    () => [COLLAPSED_SHEET_HEIGHT, SELECTED_SHEET_HEIGHT, "80%"],
    [],
  );
  const { data: posts, isError, refetch } = usePostsQuery();
  const postCounts = useMemo(() => {
    const counts: Record<ZoneLabel, number> = {
      zone1: 0,
      zone2: 0,
      zone3: 0,
      zone4: 0,
      zone5: 0,
    };
    for (const post of posts ?? []) {
      if (post.zoneLabel) counts[post.zoneLabel] += 1;
    }
    return counts;
  }, [posts]);

  const selectedPosts = useMemo(
    () => posts?.filter((post) => post.zoneLabel === selectedZone) ?? [],
    [posts, selectedZone],
  );

  useEffect(() => {
    bottomSheetRef.current?.snapToIndex(selectedZone === null ? 0 : 1);
  }, [selectedZone]);

  return (
    <View
      style={styles.screen}
      onLayout={({ nativeEvent: { layout } }) => {
        // Follow the sheet only when it opens more map space below the initial focus.
        initialFocusSheetTop.value = Math.max(
          0,
          layout.height - SELECTED_SHEET_HEIGHT,
        );
      }}
    >
      <View style={styles.mapSection}>
        <View
          style={styles.mapFrame}
          onLayout={({ nativeEvent: { layout } }) => {
            // mapSection starts at the home screen origin; exclude the frame's border.
            const next = {
              x: layout.x + MAP_FRAME_BORDER_WIDTH,
              y: layout.y + MAP_FRAME_BORDER_WIDTH,
              width: Math.max(0, layout.width - MAP_FRAME_BORDER_WIDTH * 2),
              height: Math.max(0, layout.height - MAP_FRAME_BORDER_WIDTH * 2),
            };
            setOverviewFrame((current) =>
              current.x === next.x &&
              current.y === next.y &&
              current.width === next.width &&
              current.height === next.height
                ? current
                : next,
            );
          }}
        />
      </View>

      <CampusZoneMap
        overviewFrame={overviewFrame}
        focusSheetTop={focusSheetTop}
        selectedZone={selectedZone}
        postCounts={postCounts}
        onSelectZone={(zone) =>
          setSelectedZone((current) => (current === zone ? null : zone))
        }
        onClearSelection={() => setSelectedZone(null)}
      />

      <BottomSheet
        ref={bottomSheetRef}
        index={0}
        snapPoints={snapPoints}
        animatedPosition={sheetPosition}
        enableDynamicSizing={false}
        enablePanDownToClose={false}
        enableHandlePanningGesture={hasSelectedZone}
        activeOffsetY={activeOffsetY}
        animateOnMount={false}
        backgroundStyle={styles.sheetBackground}
        handleIndicatorStyle={{
          backgroundColor: selectedZone === null ? "transparent" : "#CBD5E1",
          marginBottom: selectedZone === null ? 0 : 8,
          width: 51,
        }}
      >
        <PostListSection
          variant="bottom-sheet"
          posts={selectedPosts}
          showPosts={selectedZone !== null && posts !== undefined}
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
              {selectedZone && !posts && (isError ? (
                <View>
                  <Text accessibilityRole="alert">게시글을 불러오지 못했습니다.</Text>
                  <Button title="다시 시도" onPress={() => void refetch()} />
                </View>
              ) : (
                <ActivityIndicator accessibilityLabel="게시글 불러오는 중" />
              ))}
            </View>
          }
        />
      </BottomSheet>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="알림"
        onPress={() => router.push("/(protected)/notifications")}
        style={({ pressed }) => [
          styles.notificationButton,
          { top: insets.top + 8 },
          pressed && styles.notificationPressed,
        ]}
      >
        <Icon
          source={require("../../../assets/home/noti-icon.svg")}
          size={28}
        />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#FFFFFF" },
  notificationButton: {
    position: "absolute",
    right: 8,
    top: 10,
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1,
  },
  notificationPressed: { opacity: 0.6 },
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
    borderWidth: MAP_FRAME_BORDER_WIDTH,
    // Layout measurement only. The visible border moves with the animated map.
    borderColor: "transparent",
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

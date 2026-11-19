import Icon from "@/components/Icon";
import PostFilterTabs from "@/components/ui/PostFilterTabs";
import { BottomSheetFlatList } from "@gorhom/bottom-sheet";
import { useMemo, useState, type ReactElement } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import type { PostFilter, PublicPost } from "../types";
import {
  zoneColors,
  ZoneFilter,
  zoneFilterLabels,
  zoneFilters,
} from "../types";
import PostCard from "./PostCard";

type PostListSectionProps = {
  posts: readonly PublicPost[];
  variant?: "screen" | "bottom-sheet";
  header?: ReactElement;
  showPosts?: boolean;
  emptyMessage?: string;
};

export default function PostListSection({
  posts,
  variant = "screen",
  header,
  showPosts = true,
  emptyMessage,
}: PostListSectionProps) {
  const [filter, setFilter] = useState<PostFilter>("all");
  const [zoneFilter, setZoneFilter] = useState<ZoneFilter>("all");
  const [isZoneFilterOpen, setIsZoneFilterOpen] = useState(false);
  const [newestFirst, setNewestFirst] = useState(true);
  const isScreen = variant === "screen";
  const sortLabel = newestFirst ? "최신순" : "오래된순";

  //게시물 정렬 함수
  const filteredPosts = useMemo(() => {
    if (!showPosts) return [];
    const matchingPosts = posts.filter(
      (post) =>
        (filter === "all" || post.kind === filter) &&
        (!isScreen || zoneFilter === "all" || post.zoneLabel === zoneFilter),
    );
    if (!isScreen) return matchingPosts;

    const undatedOrder = newestFirst ? -Infinity : Infinity;
    return matchingPosts.sort((first, second) => {
      const firstDate = Date.parse(first.createdAt ?? "");
      const secondDate = Date.parse(second.createdAt ?? "");
      const firstOrder = Number.isNaN(firstDate) ? undatedOrder : firstDate;
      const secondOrder = Number.isNaN(secondDate) ? undatedOrder : secondDate;
      if (firstOrder === secondOrder) return 0;
      return newestFirst ? secondOrder - firstOrder : firstOrder - secondOrder;
    });
  }, [posts, filter, isScreen, newestFirst, showPosts, zoneFilter]);

  //필터링 탭 함수
  const filterTabs = showPosts ? (
    <PostFilterTabs value={filter} onChange={setFilter} />
  ) : null;
  const listProps = {
    data: filteredPosts,
    keyExtractor: (post: PublicPost) => post.id,
    renderItem: ({ item }: { item: PublicPost }) => <PostCard post={item} />,
    ItemSeparatorComponent: () => <View style={styles.separator} />,
    keyboardShouldPersistTaps: "handled" as const,
    showsVerticalScrollIndicator: false,
    ListEmptyComponent: showPosts ? (
      <Text style={styles.note}>
        {emptyMessage ??
          (zoneFilter === "all"
            ? "해당 유형의 게시글이 없습니다."
            : "선택한 구역과 유형에 해당하는 게시글이 없습니다.")}
      </Text>
    ) : undefined,
    style: styles.list,
  };

  if (variant === "bottom-sheet") {
    return (
      <BottomSheetFlatList
        {...listProps}
        contentContainerStyle={styles.sheetContent}
        ListHeaderComponent={
          <View style={styles.header}>
            {header}
            {filterTabs}
          </View>
        }
      />
    );
  }

  return (
    <View style={styles.section}>
      {filterTabs}
      {showPosts && (
        <View style={styles.filterRow}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`구역 필터, ${zoneFilterLabels[zoneFilter]}`}
            accessibilityState={{ expanded: isZoneFilterOpen }}
            onPress={() => setIsZoneFilterOpen((open) => !open)}
            style={styles.filterButton}
          >
            <View style={styles.zoneRow}>
              <View
                style={[
                  styles.zoneColor,
                  styles.zoneRow,
                  { backgroundColor: zoneColors[zoneFilter] },
                ]}
              />
              <Text style={styles.filterText}>
                {zoneFilterLabels[zoneFilter]}
              </Text>
            </View>
            <Icon
              source={require("../../../assets/upper-bar-icons/under-icon.svg")}
              size={12}
              boxSize={14}
            />
          </Pressable>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`게시글 정렬, ${sortLabel}`}
            accessibilityHint={
              newestFirst ? "오래된순으로 바꿉니다." : "최신순으로 바꿉니다."
            }
            onPress={() => setNewestFirst((current) => !current)}
            style={styles.filterButton}
          >
            <Text style={styles.filterText}>{sortLabel}</Text>
            <Icon
              source={require("../../../assets/upper-bar-icons/under-icon.svg")}
              size={12}
              boxSize={14}
            />
          </Pressable>
        </View>
      )}
      <View style={styles.listContainer}>
        <FlatList {...listProps} ListHeaderComponent={header} />
        {showPosts && isZoneFilterOpen && (
          <View style={styles.zoneMenu}>
            {zoneFilters.map((zone) => {
              const selected = zoneFilter === zone;
              return (
                <Pressable
                  key={zone}
                  accessibilityRole="button"
                  accessibilityState={{ selected }}
                  onPress={() => {
                    setZoneFilter(zone);
                    setIsZoneFilterOpen(false);
                  }}
                  style={[styles.filterButton, selected && styles.selectedZone]}
                >
                  <View style={styles.zoneRow}>
                    <View
                      style={[
                        styles.zoneColor,
                        { backgroundColor: zoneColors[zone] },
                      ]}
                    />
                    <Text
                      style={[
                        styles.filterText,
                        selected && styles.selectedZoneText,
                      ]}
                    >
                      {zoneFilterLabels[zone]}
                    </Text>
                  </View>
                </Pressable>
              );
            })}
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: { flex: 1, gap: 14 },
  list: { flex: 1 },
  sheetContent: {
    paddingHorizontal: 24,
    paddingBottom: 18,
  },
  header: { gap: 20, marginBottom: 20 },
  listContainer: { flex: 1, position: "relative" },
  filterRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  zoneMenu: {
    position: "absolute",
    top: 0,
    left: 0,
    maxWidth: "100%",
    zIndex: 1,
    gap: 6,
    backgroundColor: "#FFFFFF",
    borderRadius: 8,
  },
  filterButton: {
    minHeight: 38,
    width: 88,
    paddingHorizontal: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
    borderRadius: 8,
    backgroundColor: "#F2F2F2",
  },
  filterText: {
    color: "#222222",
    fontSize: 14,
    fontFamily: "Pretendard-Medium",
    fontVariant: ["tabular-nums"],
  },
  selectedZone: { backgroundColor: "#FEF3F3", borderColor: "#E60000" },
  selectedZoneText: { color: "#E60000" },
  separator: { height: 18 },
  note: { fontSize: 16, lineHeight: 24, color: "#475569" },
  zoneColor: {
    width: 12,
    height: 12,
    borderRadius: 10,
  },
  zoneRow: { flexDirection: "row", alignItems: "center", gap: 4 },
});

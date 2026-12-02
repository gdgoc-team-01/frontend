import Icon from "@/components/Icon";
import PostFilterTabs from "@/components/ui/PostFilterTabs";
import { BottomSheetFlatList } from "@gorhom/bottom-sheet";
import { useMemo, useState, type ReactElement } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import type { PostFilter, PostSortOrder, PublicPost, ZoneFilter } from "../types";
import {
  zoneColors,
  zoneFilterLabels,
  zoneFilters,
} from "../types";
import PostCard from "./PostCard";

const sortLabels: Record<PostSortOrder, string> = { newest: "최신순", oldest: "오래된순" };
const sortOrders: readonly PostSortOrder[] = ["newest", "oldest"];

type PostListSectionProps = {
  posts: readonly PublicPost[];
  variant?: "screen" | "bottom-sheet";
  header?: ReactElement;
  showPosts?: boolean;
  showTypeFilter?: boolean;
  emptyMessage?: string;
  listStatus?: ReactElement;
  filters?: {
    kind: PostFilter;
    zone: ZoneFilter;
    sort: PostSortOrder;
    onKindChange: (kind: PostFilter) => void;
    onZoneChange: (zone: ZoneFilter) => void;
    onSortChange: (sort: PostSortOrder) => void;
  };
};

export default function PostListSection({
  posts,
  variant = "screen",
  header,
  showPosts = true,
  showTypeFilter = true,
  emptyMessage,
  listStatus,
  filters,
}: PostListSectionProps) {
  const [localFilter, setLocalFilter] = useState<PostFilter>("all");
  const [openFilter, setOpenFilter] = useState<"zone" | "sort" | null>(null);
  const [sortButtonLeft, setSortButtonLeft] = useState(0);
  const filter = filters?.kind ?? localFilter;
  const zoneFilter = filters?.zone ?? "all";
  const sortOrder = filters?.sort ?? "newest";
  const activeFilter = showTypeFilter ? filter : "all";
  const sortLabel = sortLabels[sortOrder];

  const visiblePosts = useMemo(() => {
    if (!showPosts) return [];
    if (variant === "screen" || activeFilter === "all") return posts;
    return posts.filter((post) => post.kind === activeFilter);
  }, [posts, activeFilter, showPosts, variant]);

  //필터링 탭 함수
  const filterTabs =
    showPosts && showTypeFilter ? (
      <PostFilterTabs value={filter} onChange={filters?.onKindChange ?? setLocalFilter} />
    ) : null;
  const listProps = {
    data: visiblePosts,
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
      {showPosts && filters && (
        <View style={styles.filterRow}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`구역 필터, ${zoneFilterLabels[zoneFilter]}`}
            accessibilityState={{ expanded: openFilter === "zone" }}
            onPress={() =>
              setOpenFilter((open) => (open === "zone" ? null : "zone"))
            }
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
            accessibilityState={{ expanded: openFilter === "sort" }}
            onLayout={({ nativeEvent }) =>
              setSortButtonLeft(nativeEvent.layout.x)
            }
            onPress={() =>
              setOpenFilter((open) => (open === "sort" ? null : "sort"))
            }
            style={styles.filterButton}
          >
            <Text
              adjustsFontSizeToFit
              numberOfLines={1}
              style={[styles.filterText, styles.sortLabel]}
            >
              {sortLabel}
            </Text>
            <Icon
              source={require("../../../assets/upper-bar-icons/under-icon.svg")}
              size={12}
              boxSize={14}
            />
          </Pressable>
        </View>
      )}
      <View style={styles.listContainer}>
        {listStatus ?? <FlatList {...listProps} ListHeaderComponent={header} />}
        {showPosts && filters && openFilter === "zone" && (
          <View style={styles.filterMenu}>
            {zoneFilters.map((zone) => {
              const selected = zoneFilter === zone;
              return (
                <Pressable
                  key={zone}
                  accessibilityRole="button"
                  accessibilityState={{ selected }}
                  onPress={() => {
                    filters.onZoneChange(zone);
                    setOpenFilter(null);
                  }}
                  style={styles.filterButton}
                >
                  <View style={styles.zoneRow}>
                    <View
                      style={[
                        styles.zoneColor,
                        { backgroundColor: zoneColors[zone] },
                      ]}
                    />
                    <Text style={[styles.filterText]}>
                      {zoneFilterLabels[zone]}
                    </Text>
                  </View>
                </Pressable>
              );
            })}
          </View>
        )}
        {showPosts && filters && openFilter === "sort" && (
          <View style={[styles.filterMenu, { left: sortButtonLeft }]}>
            {sortOrders.map((order) => (
              <Pressable
                key={order}
                accessibilityRole="button"
                accessibilityState={{ selected: sortOrder === order }}
                onPress={() => {
                  filters.onSortChange(order);
                  setOpenFilter(null);
                }}
                style={styles.filterButton}
              >
                <Text style={styles.filterText}>{sortLabels[order]}</Text>
              </Pressable>
            ))}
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
    paddingHorizontal: 20,
    paddingBottom: 18,
  },
  header: { gap: 14, marginBottom: 20 },
  listContainer: { flex: 1, position: "relative" },
  filterRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  filterMenu: {
    position: "absolute",
    top: -8,
    left: 0,
    maxWidth: "100%",
    zIndex: 1,
    gap: 2,
    backgroundColor: "#F2F2F2",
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
  sortLabel: { flexShrink: 1 },
  separator: { height: 18 },
  note: { fontSize: 16, lineHeight: 24, color: "#475569" },
  zoneColor: {
    width: 12,
    height: 12,
    borderRadius: 10,
  },
  zoneRow: { flexDirection: "row", alignItems: "center", gap: 4 },
});

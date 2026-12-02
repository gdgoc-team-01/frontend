import { postFilterLabels, type PostFilter } from "@/features/posts/types";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";

const filters: readonly PostFilter[] = ["all", "lost", "found"];
const compactWidths: Record<PostFilter, number> = { all: 49, lost: 61, found: 73 };

type PostFilterTabsProps = {
  value: PostFilter;
  onChange: (value: PostFilter) => void;
  variant?: "segmented" | "compact";
  style?: StyleProp<ViewStyle>;
};

export default function PostFilterTabs({
  value,
  onChange,
  variant = "segmented",
  style,
}: PostFilterTabsProps) {
  const compact = variant === "compact";

  return (
    <View style={[compact ? styles.compactContainer : styles.container, style]}>
      {filters.map((filter) => {
        const selected = value === filter;
        return (
          <Pressable
            key={filter}
            accessibilityRole="button"
            accessibilityLabel={postFilterLabels[filter]}
            accessibilityState={{ selected }}
            hitSlop={{ top: 3, bottom: 3 }}
            onPress={() => onChange(filter)}
            style={
              compact
                ? [
                    styles.compactFilter,
                    { minWidth: compactWidths[filter] },
                    selected && styles.compactSelectedFilter,
                  ]
                : [styles.filter, selected && styles.selectedFilter]
            }
          >
            <Text
              style={
                compact
                  ? [styles.compactText, selected && styles.compactSelectedText]
                  : [styles.text, selected && styles.selectedText]
              }
            >
              {postFilterLabels[filter]}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 4,
    borderRadius: 12,
    flexDirection: "row",
    alignSelf: "stretch",
    gap: 4,
    backgroundColor: "#F2F2F2",
  },
  filter: {
    flex: 1,
    minWidth: 0,
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  selectedFilter: { backgroundColor: "#FFFFFF" },
  text: {
    fontFamily: "Pretendard-Medium",
    fontSize: 16,
    lineHeight: 19,
    color: "#797979",
  },
  selectedText: { fontFamily: "Pretendard-SemiBold", color: "#E60000" },
  compactContainer: { flexDirection: "row", flexWrap: "wrap", gap: 12 },
  compactFilter: {
    minHeight: 33,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F2F2F2",
  },
  compactSelectedFilter: { backgroundColor: "#222222" },
  compactText: {
    fontFamily: "Pretendard-Medium",
    fontSize: 14,
    lineHeight: 17,
    color: "#222222",
  },
  compactSelectedText: { fontFamily: "Pretendard-SemiBold", color: "#FFFFFF" },
});

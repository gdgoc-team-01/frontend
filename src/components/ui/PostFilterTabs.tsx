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

type PostFilterTabsProps = {
  value: PostFilter;
  onChange: (value: PostFilter) => void;
  style?: StyleProp<ViewStyle>;
};

export default function PostFilterTabs({
  value,
  onChange,
  style,
}: PostFilterTabsProps) {
  return (
    <View style={[styles.container, style]}>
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
            style={[styles.filter, selected && styles.selectedFilter]}
          >
            <Text style={[styles.text, selected && styles.selectedText]}>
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
    gap: 12,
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
});

import { MatchDateTime } from "@/features/matching/components/MatchDateTime";
import type { DateTimeInput } from "@/utils/dateTime";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { zoneFilterLabels, zoneFilters, type PostKind, type ZoneLabel } from "../types";

export type PostEventDraft = {
  zone?: ZoneLabel;
  firstTime: DateTimeInput;
  lastTime: DateTimeInput;
};

const postZones = zoneFilters.filter((zone) => zone !== "all");

export function PostEventFields({
  kind,
  event,
  onChange,
}: {
  kind: PostKind;
  event: PostEventDraft;
  onChange?: (changes: Partial<PostEventDraft>) => void;
}) {
  return (
    <View style={styles.fields}>
      <Text style={styles.label}>구역</Text>
      <View style={styles.zones}>
        {postZones.map((zone) => {
          const selected = event.zone === zone;
          return (
            <Pressable
              key={zone}
              accessibilityRole="button"
              accessibilityState={{ selected, disabled: !onChange }}
              disabled={!onChange}
              onPress={() => onChange?.({ zone })}
              style={[styles.zone, selected && styles.selectedZone]}
            >
              <Text style={styles.zoneLabel}>{zoneFilterLabels[zone]}</Text>
            </Pressable>
          );
        })}
      </View>
      <MatchDateTime
        label={kind === "lost" ? "마지막으로 물건을 확인한 시각" : "물건을 주운 시각"}
        value={event.firstTime}
        onChange={onChange ? (firstTime) => onChange({ firstTime }) : undefined}
      />
      {kind === "lost" && (
        <MatchDateTime
          label="분실을 알아차린 시각"
          value={event.lastTime}
          onChange={onChange ? (lastTime) => onChange({ lastTime }) : undefined}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  fields: { gap: 8 },
  label: { fontFamily: "Pretendard-SemiBold", fontSize: 18, color: "#222222" },
  zones: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  zone: { flexGrow: 1, minWidth: 52, minHeight: 44, alignItems: "center", justifyContent: "center", borderRadius: 12, borderWidth: 1, borderColor: "#F2F2F2" },
  selectedZone: { borderColor: "#E60000" },
  zoneLabel: { fontFamily: "Pretendard-Medium", fontSize: 14, color: "#222222" },
});

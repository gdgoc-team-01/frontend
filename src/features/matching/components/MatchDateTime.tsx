import {
  formatSeoulTime,
  getSeoulDateTimeInput,
  toSeoulTimestamp,
  type DateTimeInput,
} from "@/utils/dateTime";
import { useState } from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Calendar } from "./Calendar";
import { MatchingSelect } from "./MatchingControls";
import { TimeWheel } from "./TimeWheel";

export function MatchDateTime({
  label,
  value,
  onChange,
}: {
  label: string;
  value: DateTimeInput;
  onChange?: (value: DateTimeInput) => void;
}) {
  const [active, setActive] = useState<keyof DateTimeInput | null>(null);
  const now = getSeoulDateTimeInput();
  const selectedTime = toSeoulTimestamp({
    date: value.date ?? now.date,
    time: value.time,
  });

  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.selectRow}>
        <MatchingSelect
          label={`${label} 날짜`}
          placeholder="날짜 선택"
          value={value.date ? value.date.replaceAll("-", ". ") : undefined}
          onPress={onChange ? () => setActive("date") : undefined}
        />
        <MatchingSelect
          label={`${label} 시간`}
          placeholder="시간 선택"
          value={selectedTime && formatSeoulTime(selectedTime)}
          onPress={onChange ? () => setActive("time") : undefined}
        />
      </View>
      {active && onChange && (
        <Modal visible transparent animationType="slide" onRequestClose={() => setActive(null)}>
          <View style={styles.overlay}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="선택 창 닫기"
              onPress={() => setActive(null)}
              style={styles.scrim}
            />
            <SafeAreaView edges={["bottom"]} style={styles.sheet}>
              <View style={styles.sheetContent}>
                <View style={styles.handle} />
                {active === "date" ? (
                  <Calendar
                    today={now.date}
                    initial={value.date}
                    onConfirm={(date) => {
                      onChange({ ...value, date });
                      setActive(null);
                    }}
                  />
                ) : (
                  <TimeWheel
                    initial={value.time ?? now.time}
                    onConfirm={(time) => {
                      onChange({ ...value, time });
                      setActive(null);
                    }}
                  />
                )}
              </View>
            </SafeAreaView>
          </View>
        </Modal>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  field: { gap: 10 },
  label: { fontFamily: "Pretendard-SemiBold", fontSize: 18, color: "#222222" },
  selectRow: { flexDirection: "row", gap: 12 },
  overlay: { flex: 1, justifyContent: "flex-end" },
  scrim: { ...StyleSheet.absoluteFill, backgroundColor: "#00000059" },
  sheet: { backgroundColor: "#FFFFFF", borderTopLeftRadius: 16, borderTopRightRadius: 16 },
  sheetContent: { width: "92%", alignSelf: "center", gap: 12 },
  handle: { alignSelf: "center", width: 54, height: 4, borderRadius: 2, backgroundColor: "#797979", transform: [{ translateY: 6 }] },
});

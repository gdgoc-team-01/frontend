import { formatSeoulDate, toSeoulTimestamp } from "@/utils/dateTime";
import { Image } from "expo-image";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { MatchingButton } from "./MatchingControls";

const weekdays = ["일", "월", "화", "수", "목", "금", "토"];

export function Calendar({
  today,
  initial,
  onConfirm,
}: {
  today: string;
  initial?: string;
  onConfirm: (date: string) => void;
}) {
  const [selected, setSelected] = useState(initial);
  const [month, setMonth] = useState(
    () => new Date(`${(initial ?? today).slice(0, 7)}-01T00:00:00Z`),
  );
  const year = month.getUTCFullYear();
  const monthIndex = month.getUTCMonth();
  const currentMonth = month.toISOString().slice(0, 7);
  const daySlots = month.getUTCDay();
  const days = new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate();
  const selectedAt = toSeoulTimestamp({ date: selected, time: "12:00" });
  const cells = Array.from({ length: Math.ceil((daySlots + days) / 7) * 7 },
    (_, index) => index - daySlots + 1);

  function changeMonth(delta: number) {
    setMonth(new Date(Date.UTC(year, monthIndex + delta, 1)));
  }

  return (
    <>
      <View style={styles.monthHeader}>
        <Pressable accessibilityRole="button" accessibilityLabel="지난 달" onPress={() => changeMonth(-1)} hitSlop={8}>
          <Image accessible={false} source={require("../../../assets/upper-bar-icons/post-create-back-icon.svg")} style={styles.monthBack} />
        </Pressable>
        <Text style={styles.label}>{year}년 {monthIndex + 1}월</Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="다음 달"
          accessibilityState={{ disabled: currentMonth >= today.slice(0, 7) }}
          disabled={currentMonth >= today.slice(0, 7)}
          onPress={() => changeMonth(1)}
          hitSlop={8}
        >
          <Image accessible={false} source={require("../../../assets/upper-bar-icons/post-create-back-icon.svg")} style={[styles.monthBack, styles.monthNext]} />
        </Pressable>
      </View>
      <View style={styles.calendarGrid}>
        {weekdays.map((day) => (
          <View key={day} style={styles.dayCell}><Text style={styles.dayText}>{day}</Text></View>
        ))}
        {cells.map((day) => {
          if (day < 1 || day > days) return <View key={day} style={styles.dayCell} />;
          const date = `${currentMonth}-${String(day).padStart(2, "0")}`;
          const active = selected === date;
          const disabled = date > today;
          return (
            <Pressable
              key={day}
              accessibilityRole="button"
              accessibilityLabel={`${monthIndex + 1}월 ${day}일`}
              accessibilityState={{ selected: active, disabled }}
              disabled={disabled}
              onPress={() => setSelected(date)}
              style={styles.dayCell}
            >
              <View style={[styles.dayCircle, active && styles.daySelected]}>
                <Text style={[styles.dayText, active && styles.daySelectedText, disabled && styles.dayDisabled]}>{day}</Text>
              </View>
            </Pressable>
          );
        })}
      </View>
      <MatchingButton
        label={selectedAt
          ? `${formatSeoulDate(selectedAt)} 선택`
          : "날짜 선택"}
        disabled={!selected}
        onPress={() => {
          if (selected) onConfirm(selected);
        }}
      />
    </>
  );
}

const styles = StyleSheet.create({
  label: { fontFamily: "Pretendard-SemiBold", fontSize: 18, color: "#222222" },
  monthHeader: { minHeight: 44, flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  monthBack: { width: 28, height: 28 },
  monthNext: { transform: [{ rotate: "180deg" }] },
  calendarGrid: { flexDirection: "row", flexWrap: "wrap" },
  dayCell: { width: `${100 / 7}%`, height: 44, alignItems: "center", justifyContent: "center" },
  dayCircle: { width: 32, height: 32, borderRadius: 16, alignItems: "center", justifyContent: "center" },
  daySelected: { backgroundColor: "#222222" },
  dayText: { fontFamily: "Pretendard-Medium", fontSize: 14, color: "#222222" },
  daySelectedText: { color: "#FFFFFF" },
  dayDisabled: { color: "#ACACAC" },
});

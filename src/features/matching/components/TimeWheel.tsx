import { useRef, useState, type ComponentRef } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { MatchingButton } from "./MatchingControls";

const hours = Array.from({ length: 12 }, (_, index) => String(index + 1));
const minutes = Array.from({ length: 60 }, (_, index) => String(index).padStart(2, "0"));
const meridiems = ["오전", "오후"];
const wheelRowHeight = 32;

export function TimeWheel({ initial, onConfirm }: { initial: string; onConfirm: (time: string) => void }) {
  const [initialHour, initialMinute] = initial.split(":").map(Number);
  const [period, setPeriod] = useState(Number(initialHour >= 12));
  const [hour, setHour] = useState((initialHour + 11) % 12);
  const [minute, setMinute] = useState(initialMinute);
  const label = `${meridiems[period]} ${hours[hour]} : ${minutes[minute]}`;

  return (
    <>
      <View style={styles.wheels}>
        <View pointerEvents="none" style={styles.wheelHighlight} />
        <Wheel label="오전 또는 오후" options={meridiems} selected={period} onChange={setPeriod} />
        <Wheel label="시" options={hours} selected={hour} onChange={setHour} />
        <Wheel label="분" options={minutes} selected={minute} onChange={setMinute} />
      </View>
      <MatchingButton
        label={`${label} 선택`}
        onPress={() => {
          const displayHour = ((hour + 1) % 12) + period * 12;
          onConfirm(`${String(displayHour).padStart(2, "0")}:${minutes[minute]}`);
        }}
      />
    </>
  );
}

function Wheel({
  label,
  options,
  selected,
  onChange,
}: {
  label: string;
  options: readonly string[];
  selected: number;
  onChange: (index: number) => void;
}) {
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  return (
    <ScrollView
      ref={scroll}
      style={styles.wheel}
      showsVerticalScrollIndicator={false}
      snapToInterval={wheelRowHeight}
      decelerationRate="fast"
      onContentSizeChange={() => scroll.current?.scrollTo({ y: selected * wheelRowHeight, animated: false })}
      onMomentumScrollEnd={({ nativeEvent }) => {
        const index = Math.round(nativeEvent.contentOffset.y / wheelRowHeight);
        onChange(Math.max(0, Math.min(options.length - 1, index)));
      }}
      onScrollEndDrag={({ nativeEvent }) => {
        if (nativeEvent.velocity?.y) return;
        const index = Math.round(nativeEvent.contentOffset.y / wheelRowHeight);
        onChange(Math.max(0, Math.min(options.length - 1, index)));
      }}
    >
      <View style={styles.wheelSpacer} />
      {options.map((option, index) => (
        <Pressable
          key={option}
          accessibilityRole="button"
          accessibilityLabel={`${label} ${option}`}
          accessibilityState={{ selected: index === selected }}
          onPress={() => {
            onChange(index);
            scroll.current?.scrollTo({ y: index * wheelRowHeight, animated: true });
          }}
          style={styles.wheelOption}
        >
          <Text style={[styles.wheelText, index === selected && styles.wheelSelected]}>{option}</Text>
        </Pressable>
      ))}
      <View style={styles.wheelSpacer} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  wheels: { minHeight: 192, justifyContent: "center", alignItems: "center", flexDirection: "row" },
  wheelHighlight: { position: "absolute", width: "100%", height: wheelRowHeight, backgroundColor: "#F2F2F2", borderRadius: 8 },
  wheel: { flexGrow: 0, width: 60, height: wheelRowHeight * 5 },
  wheelSpacer: { height: wheelRowHeight * 2 },
  wheelOption: { height: wheelRowHeight, alignItems: "center", justifyContent: "center" },
  wheelText: { fontFamily: "Pretendard-Regular", fontSize: 18, color: "#797979" },
  wheelSelected: { fontFamily: "Pretendard-Medium", fontSize: 22, color: "#222222" },
});

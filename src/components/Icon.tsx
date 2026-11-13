import { Image, type ImageProps } from "expo-image";
import { memo } from "react";
import { StyleSheet, View } from "react-native";

type IconProps = {
  source: NonNullable<ImageProps["source"]>;
  size?: number;
  boxSize?: number;
};

function Icon({ source, size = 20, boxSize = 28 }: IconProps) {
  return (
    <View
      style={[styles.box, { width: boxSize, height: boxSize }]}
      pointerEvents="none"
      accessible={false}
    >
      <Image
        source={source}
        style={{ width: size, height: size }}
        contentFit="contain"
        accessible={false}
      />
    </View>
  );
}

export default memo(Icon);

const styles = StyleSheet.create({
  box: {
    width: 28,
    height: 28,
    flexShrink: 0,
    alignItems: "center",
    justifyContent: "center",
  },
});

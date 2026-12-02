import { Image } from "expo-image";
import * as ImagePicker from "expo-image-picker";
import { Alert, Pressable, StyleSheet, Text, View } from "react-native";
import Icon from "../Icon";

type Props = {
  image: ImagePicker.ImagePickerAsset | null;
  onChange?: (image: ImagePicker.ImagePickerAsset | null) => void;
  variant: "post" | "chat";
  onError?: (message: string) => void;
};

export default function ImageAttachment({
  image,
  onChange,
  variant,
  onError,
}: Props) {
  const pickImage = async () => {
    if (!onChange) return;

    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        allowsMultipleSelection: false,
        quality: 0.8,
      });

      if (result.canceled) return;
      const selectedImage = result.assets[0];
      if (selectedImage.fileSize && selectedImage.fileSize > 10 * 1024 * 1024) {
        const message = "10MB 이하의 이미지를 선택해 주세요.";
        if (onError) onError(message);
        else Alert.alert("파일 크기 초과", message);
        return;
      }
      onChange(selectedImage);
    } catch {
      const message = "사진을 열 수 없습니다. 다시 시도해 주세요.";
      if (onError) onError(message);
      else Alert.alert("사진 첨부 실패", message);
    }
  };

  if (variant === "post") {
    return (
      <View style={styles.postAttachment}>
        <Pressable
          accessible={!!(onChange || image)}
          accessibilityRole="button"
          accessibilityLabel={
            onChange
              ? (image ? "첨부 사진 바꾸기" : "사진 첨부")
              : (image ? "첨부한 사진" : undefined)
          }
          accessibilityState={{ disabled: !onChange }}
          disabled={!onChange}
          onPress={pickImage}
          style={styles.tile}
        >
          {image ? (
            <Image
              accessible={false}
              source={{ uri: image.uri }}
              style={styles.preview}
              contentFit="cover"
            />
          ) : onChange ? (
            <Text style={styles.plus}>+</Text>
          ) : null}
        </Pressable>
        {image && onChange && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="첨부 사진 삭제"
            onPress={() => onChange(null)}
            style={styles.remove}
          >
            <Icon
              source={require("../../assets/upper-bar-icons/delete-icon.svg")}
              size={16}
            />
          </Pressable>
        )}
      </View>
    );
  }

  return (
    <View style={{ gap: 12 }}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="사진 첨부"
        accessibilityState={{ disabled: !onChange }}
        disabled={!onChange}
        hitSlop={8}
        onPress={pickImage}
      >
        <Icon
          source={require("../../assets/upper-bar-icons/plus-icon.svg")}
          size={24}
        />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  postAttachment: { alignSelf: "flex-start" },
  tile: {
    width: 112,
    height: 112,
    borderRadius: 12,
    backgroundColor: "#F2F2F2",
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
  },
  preview: { width: "100%", height: "100%" },
  plus: { color: "#797979", fontSize: 20, fontWeight: "200" },
  remove: {
    position: "absolute",
    top: 4,
    right: 4,
    borderRadius: 14,
    backgroundColor: "#FFFFFF",
  },
});

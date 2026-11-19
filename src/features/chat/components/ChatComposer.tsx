import Icon from "@/components/Icon";
import ImageAttachment from "@/components/ui/ImageAttatchment";
import { Image } from "expo-image";
import * as ImagePicker from "expo-image-picker";
import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

export default function ChatComposer() {
  const [draft, setDraft] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [image, setImage] = useState<ImagePicker.ImagePickerAsset | null>(null);
  const canSend = draft.trim().length > 0;

  function handleSend() {
    if (!canSend) return;
    //백엔드로 이미지 전송
    console.log("선택한 이미지:", image);
  }

  return (
    <View style={styles.footer}>
      {error && (
        <Text accessibilityRole="alert" style={styles.error}>
          {error}
        </Text>
      )}
      <View style={styles.column}>
        {image && (
          <View style={styles.imagePreview}>
            <Image
              source={{ uri: image.uri }}
              style={styles.image}
              contentFit="cover"
            />

            <Pressable
              accessibilityRole="button"
              accessibilityLabel="첨부 사진 삭제"
              hitSlop={4}
              style={styles.deleteButton}
              onPress={() => setImage(null)}
            >
              <Icon
                source={require("../../../assets/upper-bar-icons/delete-icon.svg")}
                size={16}
                boxSize={28}
              />
            </Pressable>
          </View>
        )}
        <View style={styles.row}>
          <ImageAttachment image={image} onChange={setImage} variant="chat" />
          <TextInput
            accessibilityLabel="메시지 입력"
            value={draft}
            onChangeText={(value) => {
              setDraft(value);
              setError(null);
            }}
            placeholder="메시지 입력"
            placeholderTextColor="#797979"
            selectionColor="#222222"
            multiline
            textAlignVertical="center"
            style={styles.input}
          />
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="메시지 전송"
            accessibilityState={{ disabled: !canSend }}
            disabled={!canSend}
            hitSlop={2}
            onPress={handleSend}
          >
            <Icon
              source={
                canSend
                  ? require("../../../assets/chat/send-enabled.svg")
                  : require("../../../assets/chat/send-disabled.svg")
              }
              size={36}
              boxSize={36}
            />
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 16,
    gap: 8,
    backgroundColor: "#FFFFFF",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  column: { flexDirection: "column" },
  input: {
    flex: 1,
    minWidth: 0,
    minHeight: 36,
    borderRadius: 24,
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: "#F2F2F2",
    color: "#222222",
    fontFamily: "Pretendard-Regular",
    fontSize: 16,
    lineHeight: 20,
  },
  error: {
    fontFamily: "Pretendard-Regular",
    fontSize: 12,
    lineHeight: 18,
    color: "#E60000",
  },
  imagePreview: {
    alignSelf: "flex-start",
    paddingTop: 8,
    paddingRight: 8,
    marginBottom: 12,
  },
  image: {
    width: 120,
    height: 120,
    borderRadius: 12,
    borderWidth: 2,
  },
  deleteButton: {
    position: "absolute",
    top: -4,
    right: -4,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#EEEEEE",
    alignItems: "center",
    justifyContent: "center",
  },
});

import * as ImagePicker from "expo-image-picker";
import { Alert, Pressable, View } from "react-native";
import Icon from "../Icon";

type Props = {
  image: ImagePicker.ImagePickerAsset | null;
  onChange: (image: ImagePicker.ImagePickerAsset | null) => void;
  variant: "post" | "chat";
};

export default function ImageAttachment({ image, onChange, variant }: Props) {
  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsMultipleSelection: false,
      quality: 0.8,
    });

    if (result.canceled) return;

    const selectedImage = result.assets[0];

    if (selectedImage.fileSize && selectedImage.fileSize > 10 * 1024 * 1024) {
      Alert.alert("파일 크기 초과", "10MB 이하의 이미지를 선택해 주세요.");
      return;
    }

    onChange(selectedImage);
  };

  return (
    <View style={{ gap: 12 }}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="사진 첨부"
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

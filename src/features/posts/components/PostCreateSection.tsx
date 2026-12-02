import ImageAttachment from "@/components/ui/ImageAttatchment";
import type { ImagePickerAsset } from "expo-image-picker";
import { StyleSheet, Text, TextInput, View } from "react-native";
import type { PostKind } from "../types";

export type PostCreateDraft = {
  title: string;
  description: string;
  image: ImagePickerAsset | null;
};

type PostCreateSectionProps = {
  kind: PostKind;
  draft: PostCreateDraft;
  titleError: boolean;
  descriptionError: boolean;
  imageError: boolean;
  variant?: "post" | "matching" | "edit";
  onImageError?: (message: string) => void;
  onChange?: (changes: Partial<PostCreateDraft>) => void;
};

type PostFieldProps = {
  label: string;
  placeholder: string;

  multiline?: boolean;
  large?: boolean;
  value: string;
  error: boolean;
  onChangeText?: (value: string) => void;
};

function PostField({
  label,
  placeholder,
  multiline = false,
  value,
  error,
  onChangeText,
}: PostFieldProps) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>
        {label}
        <Text style={styles.required}> *</Text>
      </Text>
      <View
        style={[
          styles.inputFrame,
          multiline && styles.multilineFrame,
          error && styles.errorField,
        ]}
      >
        <TextInput
          accessibilityLabel={`${label} 필수`}
          multiline={multiline}
          placeholder={placeholder}
          placeholderTextColor="#797979"
          value={value}
          editable={!!onChangeText}
          onChangeText={onChangeText}
          style={[styles.input, multiline && styles.multilineInput]}
        />
      </View>
    </View>
  );
}

export default function PostCreateSection({
  kind,
  draft,
  titleError,
  descriptionError,
  imageError,
  variant = "post",
  onImageError,
  onChange,
}: PostCreateSectionProps) {
  const isLost = kind === "lost";
  const isMatching = variant === "matching";
  const isEditing = variant === "edit";
  const itemLabel = isLost ? "분실물" : "습득물";

  return (
    <View style={styles.section}>
      <PostField
        label={`${itemLabel}의 이름을 적어주세요.`}
        placeholder="에어팟, 카드지갑"
        error={titleError}
        value={draft.title}
        onChangeText={onChange ? (title) => onChange({ title }) : undefined}
      />
      <PostField
        label={`${itemLabel}의 특징에 대해 자세히 적어주세요.`}
        placeholder={
          isMatching
            ? "색상, 무늬, 브랜드, 달려 있는 것(키링·스티커 등)을 적어주시면 더 잘 찾을 수 있어요."
            : "색상, 무늬, 브랜드, 달려 있는 것(키링·스티커 등)을 적어주세요."
        }
        error={descriptionError}
        multiline
        value={draft.description}
        onChangeText={
          onChange ? (description) => onChange({ description }) : undefined
        }
      />
      <View style={styles.field}>
        <View style={styles.photoHeading}>
          <Text style={[styles.label, isEditing && styles.editLabel]}>
            {itemLabel} 사진
            {isLost ? "(선택)" : <Text style={styles.required}> *</Text>}
          </Text>
          <Text style={styles.photoHint}>
            {isMatching && !isLost
              ? "정확한 AI 매칭을 위해 물건을 화면 가득 채워 촬영해 주세요."
              : "물건을 화면 가득 채워 촬영해 주세요."}
          </Text>
        </View>
        <View style={styles.imageAttachmentWrapper}>
          <ImageAttachment
            variant="post"
            image={draft.image}
            onError={onImageError}
            onChange={onChange ? (image) => onChange({ image }) : undefined}
          />
          {!isLost && imageError && (
            <View
              pointerEvents="none"
              style={[StyleSheet.absoluteFill, styles.imageErrorOutline]}
            />
          )}
        </View>
        <Text style={styles.privacyHint}>
          학생증, 신분증, 카드 등 개인정보가 보이는 사진은 첨부하지 말아 주세요.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: { gap: 8 },
  editSection: { gap: 16 },
  field: { gap: 8 },
  label: { fontFamily: "Pretendard-Medium", fontSize: 14, color: "#222222" },
  editLabel: { fontSize: 16 },
  required: { color: "#E60000" },
  inputFrame: {
    height: 48,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F2F2F2",
    borderColor: "#ACACAC",
    borderWidth: 0.4,
    borderRadius: 12,
  },
  multilineFrame: {
    height: 180,
  },
  input: {
    padding: 12,
    width: "100%",
    fontFamily: "Pretendard-Regular",
    fontSize: 16,
    color: "#222222",
  },
  multilineInput: { height: "100%", textAlignVertical: "top" },
  photoHeading: { gap: 4 },
  photoHint: {
    fontFamily: "Pretendard-Regular",
    fontSize: 11,
    color: "#222222",
  },
  privacyHint: {
    fontFamily: "Pretendard-Regular",
    fontSize: 10,
    color: "#797979",
  },
  errorField: {
    borderWidth: 1,
    borderColor: "#E60000",
  },
  imageAttachmentWrapper: {
    borderRadius: 12,
    alignSelf: "flex-start",
    overflow: "hidden",
  },
  imageErrorOutline: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E60000",
  },
});

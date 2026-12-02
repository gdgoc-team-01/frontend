import Icon from "@/components/Icon";
import { useMatchingAccountId } from "@/features/matching/hooks/useMatchingAttempt";
import { getMatchTime } from "@/features/matching/utils/matchTime";
import { useMatchingStore } from "@/stores/matchingStore";
import { useRouter } from "expo-router";
import { useRef, useState } from "react";
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { publicFoundImagesEnabled } from "../api/postImagePolicy";
import type { PostWriteInput } from "../api/postsApi";
import PostCreateSection, {
  type PostCreateDraft,
} from "../components/PostCreateSection";
import {
  PostEventFields,
  type PostEventDraft,
} from "../components/PostEventFields";
import { useCreatePostMutation } from "../hooks/usePostMutations";
import { postFilterLabels, type PostKind } from "../types";
import { getPostWriteError } from "../utils/getPostWriteError";
import PostCreateCompleteScreen from "./PostCreateCompleteScreen";

type PublishDraft = PostCreateDraft & PostEventDraft;

const emptyDraft: PublishDraft = {
  title: "",
  description: "",
  image: null,
  firstTime: {},
  lastTime: {},
};
const postKinds: readonly PostKind[] = ["lost", "found"];

export default function PostCreateScreen({
  postKind,
  matchingAttemptId,
}: {
  postKind: PostKind;
  matchingAttemptId?: string;
}) {
  const router = useRouter();
  const accountId = useMatchingAccountId();
  const matchingDraft = useMatchingStore((state) => {
    if (!matchingAttemptId) return undefined;
    return state.attemptsByAccount
      .get(accountId)
      ?.find(
        (attempt) =>
          attempt.id === matchingAttemptId &&
          attempt.kind === postKind &&
          attempt.status === "completed" &&
          !attempt.publishedPostId,
      )?.draft;
  });
  const [kind, setKind] = useState(postKind);
  const [drafts, setDrafts] = useState(() => ({
    lost: emptyDraft,
    found: emptyDraft,
    [postKind]: matchingDraft
      ? {
          ...matchingDraft.details,
          zone: matchingDraft.place?.zone,
          firstTime: matchingDraft.first,
          lastTime: matchingDraft.last,
        }
      : emptyDraft,
  }));
  const draft = drafts[kind];
  const [titleError, setTitleError] = useState(false);
  const [descriptionError, setDescriptionError] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [createdPostId, setCreatedPostId] = useState<string>();
  const [submitError, setSubmitError] = useState("");
  const [imageErrorMessage, setImageErrorMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const submissionLock = useRef(false);
  const createMutation = useCreatePostMutation();
  const isLost = kind === "lost";

  function updateDraft(changes: Partial<PublishDraft>) {
    setSubmitError("");
    if ("image" in changes) setImageErrorMessage("");
    setDrafts((current) => ({
      ...current,
      [kind]: { ...current[kind], ...changes },
    }));
  }

  function goBack() {
    if (router.canGoBack()) router.back();
    else router.replace("/(protected)/(tabs)/posts");
  }

  async function handlePublish() {
    if (submissionLock.current || createdPostId) return;
    Keyboard.dismiss();
    setTitleError(false);
    setDescriptionError(false);
    setImageError(false);
    setSubmitError("");
    if (!draft.title.trim()) {
      setTitleError(true);
      return;
    }
    if (!draft.description.trim()) {
      setDescriptionError(true);
      return;
    }
    if (!isLost && draft.image === null) {
      setImageError(true);
      return;
    }
    let eventFields: Pick<PostWriteInput, "zoneLabel" | "time"> = {};
    if (matchingAttemptId) {
      if (!draft.zone) {
        setSubmitError("구역을 선택해 주세요.");
        return;
      }
      const { event, error } = getMatchTime(kind, draft.firstTime, draft.lastTime);
      if (!event) {
        setSubmitError(
          error ??
            (isLost
              ? "분실 시간 범위를 입력해 주세요."
              : "습득 시각을 입력해 주세요."),
        );
        return;
      }
      eventFields = { zoneLabel: draft.zone, time: event.time };
    }
    if (kind === "found" && !publicFoundImagesEnabled) {
      setSubmitError(
        "공개 사진의 개인정보 마스킹이 확인되면 습득글을 등록할 수 있어요.",
      );
      return;
    }

    submissionLock.current = true;
    setSubmitting(true);
    try {
      const post = await createMutation.mutateAsync({
        kind,
        title: draft.title.trim() || "습득물",
        description: draft.description.trim(),
        ...eventFields,
        image: draft.image,
      });
      if (matchingAttemptId && kind === postKind) {
        useMatchingStore
          .getState()
          .linkPublishedPost(accountId, matchingAttemptId, post.id);
      }
      setCreatedPostId(post.id);
    } catch (error) {
      setSubmitError(getPostWriteError(error, "게시글을 등록하지 못했어요."));
    } finally {
      submissionLock.current = false;
      setSubmitting(false);
    }
  }

  if (createdPostId) {
    return (
      <PostCreateCompleteScreen
        onBack={goBack}
        onHome={() => router.dismissTo("/(protected)/(tabs)")}
        onPrimary={() =>
          router.replace({
            pathname: "/posts/[id]",
            params: { id: createdPostId },
          })
        }
      />
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
      <KeyboardAvoidingView
        style={styles.screen}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View style={styles.header}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="뒤로가기"
            hitSlop={8}
            onPress={goBack}
          >
            <Icon
              source={require("../../../assets/upper-bar-icons/back-icon.svg")}
              size={24}
              boxSize={24}
            />
          </Pressable>
          <Text accessibilityRole="header" style={styles.heading}>
            게시글 작성
          </Text>
        </View>
        <ScrollView
          style={styles.formContainer}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.form}>
            <View style={styles.kindRow}>
              {postKinds.map((option) => {
                const selected = kind === option;
                return (
                  <Pressable
                    key={option}
                    accessibilityRole="button"
                    accessibilityState={{ selected, disabled: submitting }}
                    disabled={submitting}
                    onPress={() => {
                      setKind(option);
                      setImageError(false);
                      setTitleError(false);
                      setDescriptionError(false);
                      setSubmitError("");
                      setImageErrorMessage("");
                    }}
                    style={[
                      styles.kindButton,
                      selected && styles.kindButtonSelected,
                    ]}
                  >
                    <Text
                      style={[
                        styles.kindLabel,
                        selected && styles.kindLabelSelected,
                      ]}
                    >
                      {postFilterLabels[option]}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
            <PostCreateSection
              kind={kind}
              draft={draft}
              titleError={titleError}
              descriptionError={descriptionError}
              imageError={imageError || !!imageErrorMessage}
              onImageError={setImageErrorMessage}
              onChange={submitting ? undefined : updateDraft}
            />
            {!!imageErrorMessage && (
              <Text accessibilityRole="alert" style={styles.error}>
                {imageErrorMessage}
              </Text>
            )}
            {matchingAttemptId && (
              <PostEventFields
                kind={kind}
                event={draft}
                onChange={submitting ? undefined : updateDraft}
              />
            )}
          </View>
        </ScrollView>
        <View style={styles.footer}>
          {!!submitError && (
            <View pointerEvents="none" style={styles.submitErrorBanner}>
              <Text accessibilityRole="alert" accessibilityLiveRegion="polite" style={styles.error}>
                {submitError}
              </Text>
            </View>
          )}
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ disabled: submitting, busy: submitting }}
            disabled={submitting}
            onPress={() => void handlePublish()}
            style={styles.publishButton}
          >
            <Text style={styles.publishLabel}>
              {submitting ? "처리 중" : "게시하기"}
            </Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#FFFFFF", paddingHorizontal: 16 },
  header: {
    paddingTop: 24,
    paddingBottom: 20,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  heading: {
    fontFamily: "Pretendard-SemiBold",
    fontSize: 20,
    lineHeight: 24,
    color: "#222222",
  },
  formContainer: { flex: 1 },
  form: { gap: 8 },
  kindRow: { flexDirection: "row", gap: 12 },
  kindButton: {
    flex: 1,
    minHeight: 52,
    borderWidth: 1,
    borderColor: "#F2F2F2",
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  kindButtonSelected: { borderColor: "#E60000" },
  kindLabel: {
    fontFamily: "Pretendard-Medium",
    fontSize: 18,
    color: "#797979",
  },
  kindLabelSelected: { fontFamily: "Pretendard-SemiBold", color: "#000000" },
  error: { fontFamily: "Pretendard-Regular", fontSize: 12, color: "#B00020" },
  submitErrorBanner: {
    position: "absolute",
    bottom: "100%",
    left: 0,
    right: 0,
    backgroundColor: "#FFFFFF",
  },
  footer: {
    minHeight: 80,
    justifyContent: "center",
    gap: 8,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    backgroundColor: "#FFFFFF",
    boxShadow: "0px -4px 12px #CCCCCC66",
  },
  publishButton: {
    minHeight: 56,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#222222",
  },
  publishLabel: {
    fontFamily: "Pretendard-SemiBold",
    fontSize: 16,
    color: "#FFFFFF",
  },
});

import { publicFoundImagesEnabled } from "@/features/posts/api/postImagePolicy";
import PostCreateSection, {
  type PostCreateDraft,
} from "@/features/posts/components/PostCreateSection";
import { useDeletePostMutation, useUpdatePostMutation } from "@/features/posts/hooks/usePostMutations";
import { usePostQuery } from "@/features/posts/hooks/usePostQuery";
import {
  postFilterLabels,
  type PostKind,
  type PublicPost,
} from "@/features/posts/types";
import { getPostWriteError } from "@/features/posts/utils/getPostWriteError";
import { useAccountStore } from "@/stores/accountStore";
import { useRouter } from "expo-router";
import { useRef, useState } from "react";
import {
  ActivityIndicator,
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
import AccountHeader from "../components/AccountHeader";

const postKinds: readonly PostKind[] = ["lost", "found"];

export default function EditPostScreen({ postId }: { postId?: string }) {
  const router = useRouter();
  const isAuthor = useAccountStore(
    (state) => !!postId && !!state.accountInfo.myPosts?.includes(postId),
  );
  const { data: post, isPending } = usePostQuery(isAuthor ? postId : undefined);

  function goBack() {
    if (router.canGoBack()) router.back();
    else router.replace("/mypage/posts/authored");
  }

  if (!isAuthor || !post) {
    return (
      <SafeAreaView style={styles.screen}>
        <View style={styles.content}>
          <AccountHeader
            title="게시글 수정"
            backLabel="작성한 게시글로 돌아가기"
            onBack={goBack}
          />
          {isAuthor && isPending ? (
            <ActivityIndicator accessibilityLabel="게시글 불러오는 중" />
          ) : (
            <Text accessibilityRole="alert" style={styles.notice}>
              수정할 게시글을 찾을 수 없어요.
            </Text>
          )}
        </View>
      </SafeAreaView>
    );
  }

  return <EditPostForm key={post.id} post={post} onBack={goBack} />;
}

function EditPostForm({
  post,
  onBack,
}: {
  post: PublicPost;
  onBack: () => void;
}) {
  const [draft, setDraft] = useState<PostCreateDraft>({
    title: post.title,
    description: post.description ?? "",
    image: null,
  });
  const [attachmentError, setAttachmentError] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [validated, setValidated] = useState(false);
  const submitting = useRef(false);
  const deleteMutation = useDeletePostMutation(post.id);
  const updateMutation = useUpdatePostMutation(post.id);
  const busy = deleteMutation.isPending || updateMutation.isPending;
  const titleMissing = post.kind === "lost" && !draft.title.trim();
  const descriptionMissing = post.kind === "lost" && !draft.description.trim();
  const imageMissing = post.kind === "found" && !post.hasImage && !draft.image;

  async function save() {
    if (submitting.current) return;
    Keyboard.dismiss();
    setValidated(true);
    setSubmitError("");
    if (titleMissing || descriptionMissing || imageMissing) return;
    if (post.kind === "found" && draft.image && !publicFoundImagesEnabled) {
      setSubmitError("공개 사진의 개인정보 마스킹이 확인되면 습득 사진을 바꿀 수 있어요.");
      return;
    }

    submitting.current = true;
    try {
      await updateMutation.mutateAsync(
        {
          kind: post.kind,
          title: draft.title.trim() || "습득물",
          description: draft.description.trim(),
          zoneLabel: post.zoneLabel,
          time: post.time,
          image: draft.image,
        },
        { onSuccess: onBack },
      );
    } catch (error) {
      setSubmitError(getPostWriteError(error, "게시글을 수정하지 못했어요."));
    } finally {
      submitting.current = false;
    }
  }

  async function confirmDeletion() {
    if (submitting.current) return;
    submitting.current = true;
    setSubmitError("");
    try {
      await deleteMutation.mutateAsync(undefined, { onSuccess: onBack });
    } catch (error) {
      setSubmitError(getPostWriteError(error, "게시글을 삭제하지 못했어요."));
    } finally {
      submitting.current = false;
    }
  }

  return (
    <SafeAreaView style={styles.screen}>
      <KeyboardAvoidingView
        style={styles.screen}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View style={styles.content}>
          <AccountHeader
            title="게시글 수정"
            backLabel="작성한 게시글로 돌아가기"
            onBack={onBack}
          />
        </View>
        <ScrollView style={styles.scroll} keyboardShouldPersistTaps="handled">
          <View style={styles.content}>
            <View style={styles.kindRow}>
              {postKinds.map((kind) => {
                const selected = post.kind === kind;
                return (
                  <View
                    key={kind}
                    accessible
                    accessibilityState={{ selected }}
                    style={[styles.kind, selected && styles.selectedKind]}
                  >
                    <Text
                      style={[
                        styles.kindLabel,
                        selected && styles.selectedKindLabel,
                      ]}
                    >
                      {postFilterLabels[kind]}
                    </Text>
                  </View>
                );
              })}
            </View>
            <PostCreateSection
              variant="edit"
              kind={post.kind}
              draft={draft}
              titleError={validated && titleMissing}
              descriptionError={validated && descriptionMissing}
              imageError={!!attachmentError || (validated && imageMissing)}
              onImageError={setAttachmentError}
              onChange={busy || confirmDelete ? undefined : (changes) => {
                if ("image" in changes) setAttachmentError("");
                setSubmitError("");
                setDraft((current) => ({ ...current, ...changes }));
              }}
            />
            {!!attachmentError && (
              <Text accessibilityRole="alert" style={styles.error}>
                {attachmentError}
              </Text>
            )}
            {post.hasImage && !draft.image && (
              <Text style={styles.notice}>새 사진을 첨부하지 않으면 기존 사진을 유지해요.</Text>
            )}
          </View>
        </ScrollView>
        <View style={styles.footer}>
          {submitError ? (
            <Text accessibilityRole="alert" style={styles.error}>
              {submitError}
            </Text>
          ) : confirmDelete && (
            <Text accessibilityLiveRegion="polite" style={styles.notice}>이 게시글을 삭제할까요?</Text>
          )}
          <View style={styles.actions}>
            {confirmDelete ? (
              <>
                <Pressable
                  accessibilityRole="button"
                  disabled={busy}
                  onPress={() => {
                    setSubmitError("");
                    setConfirmDelete(false);
                  }}
                  style={[styles.button, styles.deleteButton]}
                >
                  <Text style={styles.deleteLabel}>취소</Text>
                </Pressable>
                <Pressable
                  accessibilityRole="button"
                  accessibilityState={{ busy, disabled: busy }}
                  disabled={busy}
                  onPress={() => void confirmDeletion()}
                  style={styles.button}
                >
                  <Text style={styles.saveLabel}>
                    {deleteMutation.isPending ? "삭제 중" : "삭제 확인"}
                  </Text>
                </Pressable>
              </>
            ) : (
              <>
                <Pressable
                  accessibilityRole="button"
                  disabled={busy}
                  onPress={() => {
                    setSubmitError("");
                    setConfirmDelete(true);
                  }}
                  style={[styles.button, styles.deleteButton]}
                >
                  <Text style={styles.deleteLabel}>삭제하기</Text>
                </Pressable>
                <Pressable
                  accessibilityRole="button"
                  accessibilityState={{ busy, disabled: busy }}
                  disabled={busy}
                  onPress={() => void save()}
                  style={styles.button}
                >
                  <Text style={styles.saveLabel}>{updateMutation.isPending ? "수정 중" : "수정하기"}</Text>
                </Pressable>
              </>
            )}
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#FFFFFF" },
  content: { width: "100%", alignSelf: "center", gap: 8 },
  scroll: { flex: 1, paddingHorizontal: 16 },
  kindRow: {
    minHeight: 75,
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 12,
  },
  kind: {
    flex: 1,
    minHeight: 55,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderRadius: 16,
    borderColor: "#F2F2F2",
  },
  selectedKind: { borderColor: "#E60000" },
  kindLabel: {
    fontFamily: "Pretendard-Medium",
    fontSize: 18,
    color: "#797979",
  },
  selectedKindLabel: { fontFamily: "Pretendard-SemiBold", color: "#000000" },
  footer: {
    minHeight: 80,
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
    boxShadow: "0px -4px 12px #CCCCCC66",
  },
  actions: { width: "92%", alignSelf: "center", flexDirection: "row", gap: 12 },
  button: {
    flex: 1,
    minHeight: 56,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
    backgroundColor: "#222222",
  },
  deleteButton: { backgroundColor: "#F2F2F2" },
  deleteLabel: {
    fontFamily: "Pretendard-Medium",
    fontSize: 16,
    color: "#797979",
  },
  saveLabel: {
    fontFamily: "Pretendard-SemiBold",
    fontSize: 16,
    color: "#FFFFFF",
  },
  error: { fontFamily: "Pretendard-Regular", fontSize: 14, color: "#B00020" },
  notice: { fontFamily: "Pretendard-Regular", fontSize: 16, color: "#797979" },
});

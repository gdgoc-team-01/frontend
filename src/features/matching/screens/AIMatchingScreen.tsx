import CampusLocationPicker from "@/features/campus-map/components/CampusLocationPicker";
import PostCreateSection from "@/features/posts/components/PostCreateSection";
import { usePostsQuery } from "@/features/posts/hooks/usePostsQuery";
import { zoneFilterLabels, type PostKind, type PublicPost, type ZoneLabel } from "@/features/posts/types";
import { isMockApiEnabled } from "@/lib/apiMode";
import { emptyMatchingDraft, useMatchingStore } from "@/stores/matchingStore";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  BackHandler,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MatchDateTime } from "../components/MatchDateTime";
import { MatchingLoading } from "../components/MatchingLoading";
import {
  MatchingButton,
  MatchingHeader,
  MatchingProgress,
  MatchingPrompt,
  MatchingSelect,
} from "../components/MatchingControls";
import {
  MatchingRegistration,
  MatchingResults,
} from "../components/MatchingOutcome";
import {
  useMatchingAccountId,
  useMatchingAttempt,
} from "../hooks/useMatchingAttempt";
import { getMatchTime } from "../utils/matchTime";

type InputStep = "time" | "location" | "details";
type OutcomeStep = "results" | "review" | InputStep;
type MatchingRequest = { finishPreview?: () => void };

const matchingPreviewDurationMs = 3000;

function waitForMatchingPreview(request: MatchingRequest): Promise<void> {
  if (!__DEV__ && !isMockApiEnabled) return Promise.resolve();

  return new Promise((resolve) => {
    function finish() {
      clearInterval(interval);
      request.finishPreview = undefined;
      resolve();
    }

    const interval = setInterval(finish, matchingPreviewDurationMs);
    request.finishPreview = finish;
  });
}

function getCandidateIds(posts: readonly PublicPost[], kind: PostKind, zone: ZoneLabel) {
  return posts
    .filter((post) => post.kind !== kind && post.zoneLabel === zone && post.status !== "completed")
    .map((post) => post.id);
}

export default function AIMatchingScreen({
  kind,
  attemptId,
}: {
  kind: PostKind;
  attemptId?: string;
}) {
  const accountId = useMatchingAccountId();
  return (
    <MatchingFlow
      key={accountId}
      accountId={accountId}
      kind={kind}
      attemptId={attemptId}
    />
  );
}

function MatchingFlow({
  accountId,
  kind,
  attemptId,
}: {
  accountId: string;
  kind: PostKind;
  attemptId?: string;
}) {
  const router = useRouter();
  const { attempt, readAttempt, saveDraft, reopenDraft } = useMatchingAttempt(
    accountId,
    kind,
    attemptId,
  );
  const [openedSavedResult] = useState(
    () => !!attemptId && attempt?.status === "completed",
  );
  const [outcomeStep, setOutcomeStep] = useState<OutcomeStep>("results");
  const [refreshedSavedResult, setRefreshedSavedResult] = useState(false);
  const [imageError, setImageError] = useState("");
  const [isMatching, setIsMatching] = useState(false);
  const [matchingError, setMatchingError] = useState(false);
  const activeRequest = useRef<MatchingRequest | null>(null);
  const { data: posts, refetch } = usePostsQuery();
  const step =
    attempt?.status === "completed" ? outcomeStep : attempt?.step ?? "time";
  const viewingSavedResult = openedSavedResult && attempt?.status === "completed";
  const { first, last, place, details: draft } =
    attempt?.draft ?? emptyMatchingDraft;
  const isLost = kind === "lost";
  const { event, error: timeError } = getMatchTime(kind, first, last);
  const detailsValid = isLost
    ? !!(draft.title.trim() && draft.description.trim())
    : !!draft.image;
  const canUseDraft = !!event && !!place && detailsValid;

  useEffect(() => {
    return () => {
      activeRequest.current?.finishPreview?.();
      activeRequest.current = null;
    };
  }, []);

  const stopWaiting = useCallback(() => {
    activeRequest.current?.finishPreview?.();
    activeRequest.current = null;
    setIsMatching(false);
  }, []);

  const goHome = useCallback(() => {
    stopWaiting();
    router.dismissTo("/(protected)/(tabs)");
  }, [router, stopWaiting]);
  const leaveFlow = useCallback(() => {
    if (router.canGoBack()) router.back();
    else {
      router.replace(attemptId ? "/mypage/matching-results" : "/(protected)/(tabs)");
    }
  }, [attemptId, router]);

  const goToInput = useCallback(
    (nextStep: InputStep) => {
      if (viewingSavedResult) setOutcomeStep(nextStep);
      else saveDraft(nextStep);
    },
    [saveDraft, viewingSavedResult],
  );

  const goBack = useCallback(() => {
    if (isMatching) {
      stopWaiting();
      return;
    }
    if (attemptId && !attempt) {
      leaveFlow();
      return;
    }
    switch (step) {
      case "location":
        goToInput("time");
        break;
      case "map":
      case "details":
        goToInput("location");
        break;
      case "results":
        if (viewingSavedResult) goToInput("details");
        else if (attemptId) leaveFlow();
        else reopenDraft("details");
        break;
      case "review":
        setOutcomeStep("results");
        break;
      case "time":
        leaveFlow();
        break;
    }
  }, [
    attempt,
    attemptId,
    goToInput,
    isMatching,
    leaveFlow,
    reopenDraft,
    step,
    stopWaiting,
    viewingSavedResult,
  ]);

  useFocusEffect(
    useCallback(() => {
      const listener = BackHandler.addEventListener("hardwareBackPress", () => {
        goBack();
        return true;
      });
      return () => listener.remove();
    }, [goBack]),
  );

  async function runMatching(mode: "start" | "refresh") {
    const current = readAttempt();
    const expectedStatus = mode === "start" ? "in-progress" : "completed";
    const zone = current?.draft.place?.zone;
    if (activeRequest.current || current?.status !== expectedStatus || !zone || !canUseDraft) {
      return;
    }

    const request: MatchingRequest = {};
    activeRequest.current = request;
    Keyboard.dismiss();
    setMatchingError(false);
    setIsMatching(true);

    try {
      const [result] = await Promise.all([
        refetch({ cancelRefetch: false }),
        waitForMatchingPreview(request),
      ]);
      if (activeRequest.current !== request || readAttempt() !== current) return;
      if (result.isError || !result.data) {
        setMatchingError(true);
        return;
      }

      const candidateIds = getCandidateIds(result.data, current.kind, zone);
      const store = useMatchingStore.getState();
      if (mode === "start") {
        setOutcomeStep("results");
        store.recordResult(accountId, current.id, candidateIds);
      } else {
        store.refreshResult(accountId, current.id, candidateIds);
        setRefreshedSavedResult(true);
      }

      if (
        candidateIds.length === 0 &&
        (current.status !== "completed" || !current.publishedPostId)
      ) {
        router.replace({
          pathname: "/posts/createPost",
          params: { kind: current.kind, matchingAttemptId: current.id },
        });
      }
    } catch {
      if (activeRequest.current === request) setMatchingError(true);
    } finally {
      if (activeRequest.current === request) stopWaiting();
    }
  }

  if (isMatching) {
    return (
      <SafeAreaView style={styles.screen}>
        <MatchingLoading onBack={stopWaiting} onHome={goHome} />
      </SafeAreaView>
    );
  }

  if (attemptId && !attempt) {
    return (
      <SafeAreaView style={styles.screen}>
        <MatchingHeader title="AI 매칭 결과" onBack={leaveFlow} onHome={goHome} />
        <Text accessibilityRole="alert" style={styles.error}>
          매칭 기록을 찾을 수 없어요.
        </Text>
      </SafeAreaView>
    );
  }

  if (step === "map") {
    return (
      <SafeAreaView style={styles.screen}>
        <View style={styles.headerFrame}>
          <MatchingHeader onBack={goBack} onHome={goHome} />
        </View>
        <CampusLocationPicker
          initialPoint={place?.point}
          renderFooter={({ zone, regionName, getSelection }) => (
            <View style={styles.mapFooter}>
              <View style={styles.mapFooterContent}>
                <Text accessibilityLiveRegion="polite" style={styles.placeName}>
                  {zone
                    ? `${zoneFilterLabels[zone]}${regionName ? ` ${regionName}` : ""}`
                    : "선택할 수 있는 구역이 아니에요"}
                </Text>
                <Text style={styles.text}>
                  {isLost
                    ? "지도를 움직여 물건을 잃어버린 곳을 표시해 주세요."
                    : "지도를 움직여 물건을 주운 곳을 표시해 주세요."}
                </Text>
                <MatchingButton
                  label="선택 완료"
                  disabled={!zone}
                  onPress={() => {
                    const selectedPlace = getSelection();
                    if (!selectedPlace) return;
                    saveDraft("location", (current) => ({
                      ...current,
                      place: selectedPlace,
                    }));
                  }}
                />
              </View>
            </View>
          )}
        />
      </SafeAreaView>
    );
  }

  const progress =
    step === "time" ? 1 : step === "location" ? 2 : step === "details" ? 3 : 0;

  return (
    <SafeAreaView style={styles.screen}>
      <KeyboardAvoidingView
        style={styles.frame}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View style={styles.header}>
          <MatchingHeader
            title={step === "results" ? "AI 매칭 결과" : undefined}
            onBack={goBack}
            onHome={goHome}
          />
          {progress > 0 && <MatchingProgress step={progress} />}
        </View>
        {step === "time" && (
          <>
            <View style={[styles.stepContent, styles.centered]}>
              <View style={styles.timeFields}>
                <MatchingPrompt
                  icon="time"
                  text={isLost ? "언제 잃어버렸나요?" : "언제 주웠나요?"}
                />
                <MatchDateTime
                  label={
                    isLost
                      ? "마지막으로 물건을 확인한 시각"
                      : "물건을 주운 시각"
                  }
                  value={first}
                  onChange={
                    viewingSavedResult
                      ? undefined
                      : (value) =>
                          saveDraft(undefined, (current) => ({
                            ...current,
                            first: value,
                          }))
                  }
                />
                {isLost && (
                  <MatchDateTime
                    label="분실을 알아차린 시각"
                    value={last}
                    onChange={
                      viewingSavedResult
                        ? undefined
                        : (value) =>
                            saveDraft(undefined, (current) => ({
                              ...current,
                              last: value,
                            }))
                    }
                  />
                )}
                {!viewingSavedResult && !!timeError && (
                  <Text accessibilityRole="alert" style={styles.error}>
                    {timeError}
                  </Text>
                )}
              </View>
            </View>
            <View style={styles.footer}>
              <MatchingButton
                label="다음"
                disabled={!viewingSavedResult && !event}
                onPress={() => goToInput("location")}
              />
            </View>
          </>
        )}
        {step === "location" && (
          <>
            <View
              style={[
                styles.stepContent,
                styles.centered,
                { marginBottom: 60 },
              ]}
            >
              <View style={styles.locationFields}>
                <MatchingPrompt
                  icon="location"
                  text={isLost ? "어디서 잃어버렸나요?" : "어디서 주웠나요?"}
                />
                <View style={styles.locationSelect}>
                  <MatchingSelect
                    label="위치 선택"
                    placeholder="구역 선택"
                    value={
                      place &&
                      `${zoneFilterLabels[place.zone]}${place.name ? ` ${place.name}` : ""}`
                    }
                    onPress={
                      viewingSavedResult ? undefined : () => saveDraft("map")
                    }
                  />
                </View>
              </View>
            </View>
            <View style={styles.footer}>
              <MatchingButton
                label="다음"
                disabled={!viewingSavedResult && !place}
                onPress={() => goToInput("details")}
              />
            </View>
          </>
        )}
        {step === "details" && (
          <>
            <View style={[styles.stepContent, styles.details]}>
              <MatchingPrompt
                icon="details"
                text={
                  isLost ? "어떤 물건을 잃어버렸나요?" : "어떤 물건을 주웠나요?"
                }
              />
              <PostCreateSection
                kind={kind}
                draft={draft}
                titleError={false}
                descriptionError={false}
                imageError={!viewingSavedResult && !!imageError}
                variant="matching"
                onImageError={setImageError}
                onChange={
                  viewingSavedResult
                    ? undefined
                    : (changes) => {
                        if ("image" in changes) setImageError("");
                        saveDraft(undefined, (current) => ({
                          ...current,
                          details: { ...current.details, ...changes },
                        }));
                      }
                }
              />
              {!viewingSavedResult && !!imageError && (
                <Text accessibilityRole="alert" style={styles.error}>
                  {imageError}
                </Text>
              )}
              {!viewingSavedResult && matchingError && (
                <Text accessibilityRole="alert" style={styles.error}>
                  게시글을 불러오지 못했어요. 다시 시도해 주세요.
                </Text>
              )}
            </View>
            <View style={[styles.footer, styles.elevatedFooter]}>
              <MatchingButton
                label={
                  viewingSavedResult ? "AI 매칭 결과보기" : matchingError
                      ? "다시 시도" : "AI 매칭 시작하기"
                }
                disabled={!viewingSavedResult && !canUseDraft}
                onPress={
                  viewingSavedResult
                    ? () => setOutcomeStep("results")
                    : () => void runMatching("start")
                }
              />
            </View>
          </>
        )}
        {step === "results" && attempt?.status === "completed" && (
          <>
            <MatchingResults
              posts={(posts ?? []).filter(
                (post) =>
                  post.status !== "completed" &&
                  attempt.candidatePostIds.includes(post.id),
              )}
            />
            {viewingSavedResult && (
              <View style={[styles.footer, styles.elevatedFooter]}>
                <MatchingButton
                  label={matchingError ? "다시 시도" : "새로운 매칭 결과보기"}
                  disabled={!canUseDraft}
                  onPress={() => void runMatching("refresh")}
                />
              </View>
            )}
            {matchingError && (
              <Text accessibilityRole="alert" style={styles.error}>
                최신 게시글을 불러오지 못했어요.
              </Text>
            )}
            {!attempt.publishedPostId &&
              canUseDraft &&
              (!viewingSavedResult || refreshedSavedResult) && (
                <View style={[styles.footer, styles.elevatedFooter]}>
                  <MatchingButton
                    label={
                      viewingSavedResult ? "게시글 등록하기" : "찾으시는 물건이 없나요?"
                    }
                    secondary={viewingSavedResult}
                    onPress={() => setOutcomeStep("review")}
                  />
                </View>
              )}
          </>
        )}
        {step === "review" && event && place && (
          <MatchingRegistration
            draft={draft}
            event={event}
            zone={place.zone}
            onEdit={() => reopenDraft("details")}
          />
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#FFFFFF", paddingHorizontal: 16 },
  frame: {
    flex: 1,
    width: "100%",
    alignSelf: "center",
    gap: 12,
  },
  headerFrame: { width: "100%", alignSelf: "center" },
  header: { gap: 8 },
  stepContent: { flex: 1 },
  centered: { flexGrow: 1, justifyContent: "center", marginBottom: 36 },
  timeFields: { gap: 22 },
  locationFields: { gap: 32 },
  locationSelect: { flexDirection: "row" },
  details: { gap: 16 },
  footer: {
    minHeight: 68,
    justifyContent: "center",
    flexDirection: "row",
    alignItems: "center",
  },
  elevatedFooter: {
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    boxShadow: "0px -4px 12px #CCCCCC66",
  },
  mapFooter: {
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  mapFooterContent: {
    width: "92%",
    alignSelf: "center",
    minHeight: 156,
    justifyContent: "center",
    gap: 12,
  },
  placeName: {
    fontFamily: "Pretendard-SemiBold",
    fontSize: 20,
    color: "#222222",
  },
  text: { fontFamily: "Pretendard-Regular", fontSize: 14, color: "#222222" },
  error: { fontFamily: "Pretendard-Medium", fontSize: 14, color: "#B00020" },
});

import type { MapPoint } from "@/features/campus-map/utils/mapCoordinates";
import type { PostCreateDraft } from "@/features/posts/components/PostCreateSection";
import type { PostKind, ZoneLabel } from "@/features/posts/types";
import type { DateTimeInput } from "@/utils/dateTime";
import { create } from "zustand";

export type MatchingDraftStep = "time" | "location" | "map" | "details";

export type MatchingDraft = Readonly<{
  first: Readonly<DateTimeInput>;
  last: Readonly<DateTimeInput>;
  // Precise coordinates and original photos stay in this private, in-memory draft.
  place?: Readonly<{ point: Readonly<MapPoint>; name?: string; zone: ZoneLabel }>;
  details: Readonly<PostCreateDraft>;
}>;

export const emptyMatchingDraft: MatchingDraft = {
  first: {},
  last: {},
  details: { title: "", description: "", image: null },
};

type MatchingAttemptBase = {
  id: string;
  kind: PostKind;
  createdAt: string;
  updatedAt: string;
  draft: MatchingDraft;
};

export type MatchingAttempt = Readonly<
  MatchingAttemptBase &
    (
      | { status: "in-progress"; step: MatchingDraftStep }
      | {
          status: "completed";
          matchedAt: string;
          candidatePostIds: readonly string[];
          publishedPostId?: string;
        }
    )
>;

type MatchingStore = {
  attemptsByAccount: ReadonlyMap<string, readonly MatchingAttempt[]>;
  createAttempt: (accountId: string, kind: PostKind) => string;
  saveDraft: (
    accountId: string,
    attemptId: string,
    draft: MatchingDraft,
    step: MatchingDraftStep,
  ) => void;
  reopenDraft: (accountId: string, attemptId: string, step: MatchingDraftStep) => void;
  recordResult: (
    accountId: string,
    attemptId: string,
    candidatePostIds: readonly string[],
  ) => void;
  refreshResult: (
    accountId: string,
    attemptId: string,
    candidatePostIds: readonly string[],
  ) => void;
  linkPublishedPost: (accountId: string, attemptId: string, postId: string) => void;
  clearAccount: (accountId: string) => void;
};

// Client-owned matching attempts for the local workflow. IDs are local to this store.
export const useMatchingStore = create<MatchingStore>()((set) => {
  let nextAttemptId = 0;

  function updateAttempt(
    accountId: string,
    attemptId: string,
    update: (attempt: MatchingAttempt) => MatchingAttempt,
  ) {
    set((state) => {
      const attempts = state.attemptsByAccount.get(accountId);
      const index = attempts?.findIndex(({ id }) => id === attemptId) ?? -1;
      if (!attempts || index < 0) return state;

      const current = attempts[index];
      const next = update(current);
      if (next === current) return state;

      const nextAttempts = [...attempts];
      nextAttempts[index] = next;
      const attemptsByAccount = new Map(state.attemptsByAccount);
      attemptsByAccount.set(accountId, nextAttempts);
      return { attemptsByAccount };
    });
  }

  return {
    attemptsByAccount: new Map(),
    createAttempt: (accountId, kind) => {
      const id = `local-match-${++nextAttemptId}`;
      const now = new Date().toISOString();
      const attempt: MatchingAttempt = {
        id,
        kind,
        createdAt: now,
        updatedAt: now,
        status: "in-progress",
        step: "time",
        draft: emptyMatchingDraft,
      };
      set((state) => {
        const attemptsByAccount = new Map(state.attemptsByAccount);
        const attempts = attemptsByAccount.get(accountId) ?? [];
        attemptsByAccount.set(accountId, [attempt, ...attempts]);
        return { attemptsByAccount };
      });
      return id;
    },
    saveDraft: (accountId, attemptId, draft, step) =>
      updateAttempt(accountId, attemptId, (attempt) =>
        attempt.status === "in-progress"
          ? { ...attempt, draft, step, updatedAt: new Date().toISOString() }
          : attempt,
      ),
    reopenDraft: (accountId, attemptId, step) =>
      updateAttempt(accountId, attemptId, (attempt) => {
        if (attempt.status !== "completed" || attempt.publishedPostId) return attempt;

        return {
          id: attempt.id,
          kind: attempt.kind,
          createdAt: attempt.createdAt,
          updatedAt: new Date().toISOString(),
          draft: attempt.draft,
          status: "in-progress",
          step,
        };
      }),
    recordResult: (accountId, attemptId, candidatePostIds) =>
      updateAttempt(accountId, attemptId, (attempt) => {
        if (attempt.status !== "in-progress") return attempt;

        const now = new Date().toISOString();
        return {
          id: attempt.id,
          kind: attempt.kind,
          createdAt: attempt.createdAt,
          draft: attempt.draft,
          status: "completed",
          updatedAt: now,
          matchedAt: now,
          candidatePostIds: [...new Set(candidatePostIds)],
        };
      }),
    refreshResult: (accountId, attemptId, candidatePostIds) =>
      updateAttempt(accountId, attemptId, (attempt) => {
        if (attempt.status !== "completed") return attempt;

        const now = new Date().toISOString();
        return {
          ...attempt,
          updatedAt: now,
          matchedAt: now,
          candidatePostIds: [...new Set(candidatePostIds)],
        };
      }),
    linkPublishedPost: (accountId, attemptId, postId) =>
      updateAttempt(accountId, attemptId, (attempt) =>
        attempt.status === "completed" && !attempt.publishedPostId && postId.trim()
          ? {
              ...attempt,
              publishedPostId: postId,
              updatedAt: new Date().toISOString(),
            }
          : attempt,
      ),
    clearAccount: (accountId) =>
      set((state) => {
        if (!state.attemptsByAccount.has(accountId)) return state;

        const attemptsByAccount = new Map(state.attemptsByAccount);
        attemptsByAccount.delete(accountId);
        return { attemptsByAccount };
      }),
  };
});

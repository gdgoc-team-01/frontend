import type { PostKind } from "@/features/posts/types";
import { useAccountStore } from "@/stores/accountStore";
import {
  emptyMatchingDraft,
  useMatchingStore,
  type MatchingDraft,
  type MatchingDraftStep,
} from "@/stores/matchingStore";
import { useCallback, useRef, useState } from "react";

export function useMatchingAccountId() {
  return useAccountStore((state) =>
    state.accountInfo.userId ? state.accountInfo.userId : "mock-account",
  );
}

export function useMatchingAttempt(
  accountId: string,
  kind: PostKind,
  initialAttemptId?: string,
) {
  const [id, setId] = useState(initialAttemptId);
  const currentId = useRef(initialAttemptId);
  const attempt = useMatchingStore((state) =>
    state.attemptsByAccount
      .get(accountId)
      ?.find((item) => item.id === id && item.kind === kind),
  );

  const readAttempt = useCallback(() => {
    const attempts = useMatchingStore
      .getState()
      .attemptsByAccount.get(accountId);
    return attempts?.find(
      (item) => item.id === currentId.current && item.kind === kind,
    );
  }, [accountId, kind]);

  const saveDraft = useCallback(
    (
      step: MatchingDraftStep | undefined,
      update?: (draft: MatchingDraft) => MatchingDraft,
    ) => {
      const store = useMatchingStore.getState();
      const current = readAttempt();
      if (current?.status === "completed" || (!current && initialAttemptId)) {
        return;
      }

      const attemptId = current?.id ?? store.createAttempt(accountId, kind);
      if (currentId.current !== attemptId) {
        currentId.current = attemptId;
        setId(attemptId);
      }

      const draft = current?.draft ?? emptyMatchingDraft;
      store.saveDraft(
        accountId,
        attemptId,
        update ? update(draft) : draft,
        step ?? current?.step ?? "time",
      );
    },
    [accountId, initialAttemptId, kind, readAttempt],
  );

  const reopenDraft = useCallback(
    (step: MatchingDraftStep) => {
      const current = readAttempt();
      if (current) {
        useMatchingStore.getState().reopenDraft(accountId, current.id, step);
      }
    },
    [accountId, readAttempt],
  );

  return { attempt, readAttempt, saveDraft, reopenDraft };
}

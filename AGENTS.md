# 호반우레이더 — Codex Rules

## Context

- Fetch / GDG; KNU lost-and-found matching app. FE: Expo, React Native, TypeScript; Zustand installed.
- Expo Router currently uses `src/app/`; verify before changing routes.
- Reply briefly in Korean; code identifiers in English.

## Product invariants

- Lost: text required, photo optional, time interval. Found: photo required, text optional, single timestamp.
- Map pin coordinates are private; public UI shows zone only. Never log sensitive locations, credentials or unmasked IDs.
- Before publishing, recommend opposite-type candidates; if none, preserve draft and allow publication. New related posts may trigger alerts.
- AI suggestions do not establish ownership; users verify via chat. Lost-side photos are for human comparison, not default AI matching.
- Found-image sensitive data must be masked before public delivery; do not assume client-only masking suffices.

## Engineering

- Inspect relevant code before editing; do not change unrelated files.
- Strict TypeScript; avoid `any`. Keep route components thin and feature code modular.
- Zustand for client-global state; TanStack Query for remote state **if installed**. Isolate typed API clients and labeled mocks; never invent confirmed BE contracts.
- Reuse existing UI and dependencies. Ask before destructive actions or BE/AI/DE contract changes.
- When implementing functionality, do not add or set new padding or margin values. Preserve existing spacing unless the user explicitly requests a spacing change.
- For changed behavior, cover relevant loading/error/empty states and accessibility.

## Session Continuity

- Use $handoff to save progress before starting a new thread.
- Use $resume-work to continue from docs/HANDOFF.md.
- Do not read HANDOFF.md unless resuming work or explicitly requested.

## Context budget

- Read only files relevant to the task; **do not read every document by default**.
- Product policy → `docs/PROJECT.md`; architecture → `docs/ARCHITECTURE.md`; API → `docs/API_CONTRACT.md`; UI → `docs/DESIGN_SYSTEM.md`; milestones → `docs/DEVELOPMENT_PLAN.md`.
- Inspect targeted files first. Expand scope only if dependencies require it.
- Use one agent by default; delegate only when useful. Do not duplicate work across agents.
- Run focused checks first; broader checks for cross-cutting changes. Never claim an unrun check passed.
- Final report: changed files, checks/results, blockers (brief). Avoid pasting unchanged code.
- Do not modify `CLAUDE.md` unless requested.

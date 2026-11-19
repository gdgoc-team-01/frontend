# FE Milestones — No committed dates

Owner: FE 김근영. Status below is provisional; update as work progresses.

| Phase | Deliverable | Status |
|---|---|---|
| 0 | Expo boots, type/lint checks, Codex setup | In progress |
| 1 | Navigation and reusable UI | In progress |
| 2 | Campus map, zone counts, post list (mocks) | In progress |
| 3 | Lost/found forms, pin, time and image input | Not started |
| 4 | Candidate search, chat/no-match publish flow | Not started |
| 5 | KNU email auth, chat and notifications | In progress |
| 6 | Approved API integration, privacy and device QA | Not started |

**Acceptance:** required fields by type; lost interval vs found point; no public coordinates; draft preserved after no-match; AI never claims ownership; test notifications/chat with agreed BE or labeled mocks.

**Dependencies:** BE auth/API/media/realtime; AI matching and masking contracts; DE vector map, zones and tokens.

**Progress (2026-11-17):** Auth screens, chat list/room UI, and notification list/navigation are implemented with local mocks. Chat unread state now uses an in-memory Zustand store. Real authentication, mail, messaging, notification APIs, and device QA remain pending; a missing mockUser export currently blocks the TypeScript check.

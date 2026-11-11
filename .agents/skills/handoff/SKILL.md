---
name: handoff
description: Save current development context to docs/HANDOFF.md before starting a fresh Codex conversation.
---

# Development Handoff

When invoked, prepare a concise handoff for a new Codex thread.

## Steps

1. Review the current conversation and completed work.
2. Inspect relevant changed files and git diff.
3. Identify confirmed decisions, unfinished tasks, and blockers.
4. Create or update docs/HANDOFF.md.
5. Update docs/DEVELOPMENT_PLAN.md only if progress changed.
6. Verify that the handoff file was saved.

## HANDOFF.md Format

# Current Development Handoff

## Current Goal

One or two sentences.

## Completed

- Implemented features and relevant file paths.

## Decisions

- Confirmed architectural or implementation decisions.

## Remaining

- Unfinished tasks in priority order.

## Issues

- Known bugs, blockers, or unverified behavior.

## Next Action

- One concrete task for the next conversation.

## Rules

- Keep the handoff under 500 words.
- Preserve critical context, not the full conversation.
- Never claim unverified work is complete.
- Do not modify application code.
- Do not commit or push automatically.
- Avoid duplicating permanent project documentation.
- Report completion briefly in Korean.
- Remind the user to open a new Codex thread.

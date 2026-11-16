// Three minutes shown in the Figma UI; replace with the server deadline when integrated.
export const VERIFICATION_PREVIEW_DURATION_MS = 180_000;

export function getRemainingSeconds(deadline: number, now: number): number {
  return Math.max(0, Math.ceil((deadline - now) / 1000));
}

export function formatVerificationTime(seconds: number): string {
  const remaining = Math.max(0, Math.floor(seconds));
  return `${String(Math.floor(remaining / 60)).padStart(2, "0")}:${String(remaining % 60).padStart(2, "0")}`;
}

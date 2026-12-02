import { getGoogleRedirectUri } from "@/features/auth/api/googleLogin";

export function redirectSystemPath({ path }: { path: string }): string | null {
  // The browser session handles the callback before the router opens another screen.
  return path.split(/[?#]/, 1)[0] === getGoogleRedirectUri() ? null : path;
}

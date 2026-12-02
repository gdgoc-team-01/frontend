import { apiClient } from "@/lib/apiClient";
import { isAxiosError } from "axios";
import { createURL, openURL } from "expo-linking";
import { openAuthSessionAsync } from "expo-web-browser";
import { getCsrfHeaders } from "./csrf";

export function getGoogleRedirectUri() {
  return createURL("auth");
}

export async function openGoogleLogin(): Promise<boolean> {
  if (process.env.EXPO_PUBLIC_ENABLE_MOBILE_GOOGLE_LOGIN !== "true") {
    await openURL(apiClient.getUri({ url: "/oauth2/authorization/google" }));
    return false;
  }

  const {
    CryptoDigestAlgorithm,
    CryptoEncoding,
    digestStringAsync,
    getRandomBytesAsync,
  } = await import("expo-crypto");
  const redirectUri = getGoogleRedirectUri();
  const randomBytes = await getRandomBytesAsync(32);
  const codeVerifier = Array.from(randomBytes, (byte) =>
    byte.toString(16).padStart(2, "0"),
  ).join("");
  const digest = await digestStringAsync(
    CryptoDigestAlgorithm.SHA256,
    codeVerifier,
    {
      encoding: CryptoEncoding.BASE64,
    },
  );
  const codeChallenge = digest
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");

  const loginUrl = apiClient.getUri({
    url: "/api/auth/mobile/login",
    params: { redirect_uri: redirectUri, code_challenge: codeChallenge },
  });
  const result = await openAuthSessionAsync(loginUrl, redirectUri);
  if (result.type !== "success") return false;

  if (!result.url.startsWith(`${redirectUri}?`)) {
    throw new Error("Unexpected login callback URL");
  }

  const params = new URL(result.url).searchParams;
  const [code, ...extraCodes] = params.getAll("code");
  if (!code?.trim() || extraCodes.length > 0 || params.has("error")) {
    throw new Error("Login callback did not contain a valid code");
  }

  const { data } = await apiClient.post<unknown>(
    "/api/auth/mobile/session",
    { code, code_verifier: codeVerifier },
    { withCredentials: true },
  );
  if (!isSessionResponse(data))
    throw new Error("Invalid login session response");
  return true;
}

export async function hasGoogleSession(signal: AbortSignal): Promise<boolean> {
  const { data } = await apiClient.get<unknown>("/api/auth/me", {
    signal,
    withCredentials: true,
  });
  return isSessionResponse(data);
}

export async function logoutGoogleSession(): Promise<void> {
  try {
    const headers = await getCsrfHeaders();
    await apiClient.post("/api/auth/logout", undefined, {
      headers,
      withCredentials: true,
    });
  } catch (error) {
    if (!isAxiosError(error) || error.response?.status !== 401) throw error;
  }
}

function isSessionResponse(data: unknown): boolean {
  return typeof data === "object" && data !== null && !Array.isArray(data);
}

import { apiClient } from "@/lib/apiClient";
import { openURL } from "expo-linking";

export function openGoogleLogin() {
  const url = apiClient.getUri({ url: "/oauth2/authorization/google" });
  return openURL(url);
}

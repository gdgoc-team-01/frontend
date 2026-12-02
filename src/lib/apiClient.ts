import axios from "axios";
import { isMockApiEnabled } from "./apiMode";
import { mockApiAdapter } from "./mocks/mockApiAdapter";

export const apiClient = axios.create({
  baseURL:
    process.env.EXPO_PUBLIC_API_BASE_URL || "https://hobanwooradar.duckdns.org",
  timeout: 10_000,
  headers: { Accept: "application/json" },
  ...(isMockApiEnabled && { adapter: mockApiAdapter }),
});

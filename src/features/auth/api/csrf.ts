import { apiClient } from "@/lib/apiClient";

export async function getCsrfHeaders(): Promise<Record<string, string>> {
  const { data } = await apiClient.get<{
    headerName: string;
    token: string;
  }>("/csrf", { withCredentials: true });
  if (
    typeof data !== "object" ||
    data === null ||
    !("headerName" in data) ||
    !("token" in data)
  ) {
    throw new Error("Invalid CSRF response");
  }

  const { headerName, token } = data;
  if (
    typeof headerName !== "string" ||
    !/^x-[a-z0-9-]+$/i.test(headerName) ||
    typeof token !== "string" ||
    !token.trim() ||
    /[\r\n]/.test(token)
  ) {
    throw new Error("Invalid CSRF response");
  }

  return { [headerName]: token };
}

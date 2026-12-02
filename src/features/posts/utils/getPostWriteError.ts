import { isAxiosError } from "axios";

export function getPostWriteError(error: unknown, fallback: string) {
  if (!isAxiosError(error)) return fallback;

  switch (error.response?.status) {
    case 400:
      return "입력값을 확인해 주세요.";
    case 401:
      return "로그인한 뒤 다시 시도해 주세요.";
    case 403:
      return "요청 권한이나 로그인 상태를 확인해 주세요.";
    case 404:
      return "게시글을 찾을 수 없어요.";
    case 409:
      return "이미 처리되었거나 게시글이 변경되었어요. 다시 확인해 주세요.";
    default:
      return error.response ? fallback : "네트워크 연결을 확인한 뒤 다시 시도해 주세요.";
  }
}

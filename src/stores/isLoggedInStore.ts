// src/stores/useAuthStore.ts

import { isMockApiEnabled } from "@/lib/apiMode";
import { create } from "zustand";

type AuthState = {
  status: boolean;

  setAuthenticated: () => void;
  setUnauthenticated: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  status: !isMockApiEnabled,

  setAuthenticated: () =>
    set({
      status: true,
    }),

  setUnauthenticated: () =>
    set({
      status: false,
    }),
}));

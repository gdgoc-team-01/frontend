import { create } from "zustand";

type AuthState = {
  status: boolean;

  setAuthenticated: () => void;
  setUnauthenticated: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  status: false,

  setAuthenticated: () =>
    set({
      status: true,
    }),

  setUnauthenticated: () =>
    set({
      status: false,
    }),
}));

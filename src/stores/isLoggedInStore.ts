// src/stores/useAuthStore.ts

import { create } from "zustand";

type User = {
  id: string;
  email: string;
  nickname: string;
};

type AuthState = {
  status: boolean;
  user: User | null;

  setAuthenticated: (user: User) => void;
  setUnauthenticated: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  status: false,
  user: null,

  setAuthenticated: (user) =>
    set({
      status: true,
      user,
    }),

  setUnauthenticated: () =>
    set({
      status: false,
      user: null,
    }),
}));

import { create } from "zustand";
import type { User } from "@shared/types";

interface AuthState {
  user: User | null;
  /** True once the initial /auth/me check (on app load) has resolved, success or fail. */
  isInitialized: boolean;
  setUser: (user: User | null) => void;
  setInitialized: (value: boolean) => void;
}

/**
 * Holds the current user in memory only. The access token itself lives in
 * lib/api-client.ts's module-level variable (also memory-only, never
 * localStorage) and the refresh token lives in an httpOnly cookie the
 * browser manages — neither is stored here.
 */
export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isInitialized: false,
  setUser: (user) => set({ user }),
  setInitialized: (value) => set({ isInitialized: value }),
}));

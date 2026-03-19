"use client";
import { create } from "zustand";

export interface User {
  id: string;
  nickname: string;
  email: string;
  avatar: string | null;
  region: string;
  zaloId: string;
  messengerUrl: string;
}

interface AuthState {
  user: User | null;
  isLoggedIn: boolean;
  language: "ko" | "vi" | "en";
  darkMode: boolean;
  login: (user: User) => void;
  logout: () => void;
  setLanguage: (lang: "ko" | "vi" | "en") => void;
  toggleDarkMode: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isLoggedIn: false,
  language: "ko",
  darkMode: false,
  login: (user) => set({ user, isLoggedIn: true }),
  logout: () => set({ user: null, isLoggedIn: false }),
  setLanguage: (language) => set({ language }),
  toggleDarkMode: () =>
    set((state) => {
      const next = !state.darkMode;
      if (typeof document !== "undefined") {
        document.documentElement.classList.toggle("dark", next);
      }
      return { darkMode: next };
    }),
}));

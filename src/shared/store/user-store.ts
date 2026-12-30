"use client";

import { isAxiosError } from "axios";
import { create } from "zustand";
import { getCurrentUser, User } from "@/shared/api";

type UserStore = {
  user: User | null;
  loading: boolean;
  setUser: (user: User) => void;
  updateUser: (user: User) => void;
  clearUser: () => void;
  loadUser: () => Promise<void>;
};

export const useUserStore = create<UserStore>((set) => ({
  user: null,
  loading: true,
  setUser: (user) => set({ user }),
  updateUser: (user) => set({ user }),
  clearUser: () => set({ user: null }),
  loadUser: async () => {
    set({ loading: true });

    try {
      const response = await getCurrentUser();
      set({ user: response.data });
    } catch (error) {
      set({ user: null });
      if (!isAxiosError(error) || error.response?.status !== 401) {
        console.error("Failed to load the current user", error);
      }
    } finally {
      set({ loading: false });
    }
  },
}));

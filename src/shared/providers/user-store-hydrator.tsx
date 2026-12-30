"use client";

import { ReactNode, useEffect } from "react";
import { useUserStore } from "@/shared/store/user-store";

export function UserStoreHydrator({ children }: { children: ReactNode }) {
  const loadUser = useUserStore((state) => state.loadUser);

  useEffect(() => {
    void loadUser();
  }, [loadUser]);

  return children;
}

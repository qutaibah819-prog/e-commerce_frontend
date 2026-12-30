"use client";

import { isAxiosError } from "axios";
import { FormEvent, useContext, useState } from "react";
import { useRouter } from "next/navigation";
import { useUserStore } from "@/shared/store/user-store";
import { AppContext } from "@/shared/providers/context";
import { loginUser, registerUser } from "../api/authApi";

export type AuthMode = "login" | "register";

export function useAuthActions(mode: AuthMode) {
  const router = useRouter();
  const ctx = useContext(AppContext);
  const setUser = useUserStore((state) => state.setUser);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "");
    const password = String(formData.get("password") ?? "");

    try {
      if (mode === "register") {
        const username = String(formData.get("username") ?? "");
        const phone = String(formData.get("phone") ?? "");

        const res = await registerUser({
          username,
          email,
          password,
          phone,
        });

        setUser({
          userId: res.data?.user?.USER_ID ?? res.data?.user_id ?? 0,
          username,
          email,
          phone,
          role: "user",
          created_at: new Date().toISOString(),
        });

        ctx?.showAlert("success", "Account created successfully!");
      } else {
        const apiUser = await loginUser({ email, password });

        setUser({
          userId: apiUser.USER_ID ?? apiUser.user_id,
          username: apiUser.USERNAME ?? apiUser.username,
          email: apiUser.EMAIL ?? apiUser.email,
          phone: apiUser.PHONE ?? apiUser.phone,
          role: apiUser.ROLE ?? apiUser.role,
          created_at: apiUser.CREATED_AT ?? apiUser.created_at,
        });

        ctx?.showAlert("success", "Welcome back!");
      }

      router.replace("/");
      router.refresh();
    } catch (error) {
      const message = isAxiosError<{ message?: string }>(error)
        ? error.response?.data?.message ?? "The request could not be completed. Please try again."
        : "The request could not be completed. Please try again.";

      ctx?.showAlert("error", message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return { isSubmitting, submit };
}

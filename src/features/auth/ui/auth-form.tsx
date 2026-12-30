"use client";

import Link from "next/link";
import { AuthMode, useAuthActions } from "@/features/auth/action/auth-actions";

type AuthFormProps = {
  mode: AuthMode;
};

export function AuthForm({ mode }: AuthFormProps) {
  const isRegister = mode === "register";
  const { isSubmitting, submit } = useAuthActions(mode);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F5F5FA] px-5 py-12">
      <section className="w-full max-w-md rounded-xl bg-white p-8 shadow-lg">
        <Link
          href="/"
          className="mb-6 inline-flex rounded-full border border-[#796DFF] px-4 py-2 text-sm font-medium text-[#796DFF] transition hover:bg-[#796DFF]/10"
        >
          Back to home
        </Link>

        <h1 className="text-2xl font-bold text-[#170F49]">
          {isRegister ? "Create your account" : "Welcome back"}
        </h1>
        <p className="mt-2 text-sm text-[#6F6C8F]">
          {isRegister
            ? "Enter your details to create a store account."
            : "Sign in to continue to your account."}
        </p>

        <form className="mt-7 space-y-4" onSubmit={submit}>
          {isRegister && (
            <>
              <label className="block text-sm font-medium text-[#170F49]">
                Username
                <input
                  autoComplete="username"
                  className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2.5 outline-none focus:border-[#796DFF]"
                  name="username"
                  required
                />
              </label>
              <label className="block text-sm font-medium text-[#170F49]">
                Phone
                <input
                  autoComplete="tel"
                  className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2.5 outline-none focus:border-[#796DFF]"
                  name="phone"
                  type="tel"
                />
              </label>
            </>
          )}

          <label className="block text-sm font-medium text-[#170F49]">
            Email
            <input
              autoComplete="email"
              className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2.5 outline-none focus:border-[#796DFF]"
              name="email"
              required
              type="email"
            />
          </label>
          <label className="block text-sm font-medium text-[#170F49]">
            Password
            <input
              autoComplete={isRegister ? "new-password" : "current-password"}
              className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2.5 outline-none focus:border-[#796DFF]"
              minLength={isRegister ? 8 : undefined}
              name="password"
              required
              type="password"
            />
          </label>


          <button
            className="w-full rounded-full bg-[#796DFF] px-6 py-3 font-medium text-white transition hover:bg-[#5A52D5] disabled:cursor-not-allowed disabled:opacity-60"
            disabled={isSubmitting}
            type="submit"
          >
            {isSubmitting
              ? "Please wait..."
              : isRegister
                ? "Create account"
                : "Log in"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-[#6F6C8F]">
          {isRegister ? "Already have an account?" : "New to our store?"}{" "}
          <Link
            className="font-semibold text-[#796DFF] hover:underline"
            href={isRegister ? "/login" : "/createAcount"}
          >
            {isRegister ? "Log in" : "Create an account"}
          </Link>
        </p>
      </section>
    </div>
  );
}

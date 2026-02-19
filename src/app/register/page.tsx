"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { signUp } from "@/lib/auth-client";

export default function RegisterPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const formData = new FormData(e.currentTarget);
      const name = String(formData.get("name") ?? "").trim();
      const email = String(formData.get("email") ?? "").trim();
      const password = String(formData.get("password") ?? "");

      const { error } = await signUp.email({
        name,
        email,
        password,
      });

      if (error) {
        setError(error.message ?? "Register failed");
        return;
      }

      router.push("/dashboard");
    } catch {
      setError("Unexpected error while creating account");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 px-4 font-sans dark:bg-black">
      <main className="w-full max-w-md rounded-2xl border border-black/[.08] bg-white p-8 dark:border-white/[.145] dark:bg-black">
        <h1 className="text-2xl font-semibold text-black dark:text-zinc-50">
          Register
        </h1>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          Create a new account with email and password.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="space-y-1">
            <label
              htmlFor="name"
              className="text-sm font-medium text-zinc-700 dark:text-zinc-300"
            >
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              required
              className="h-10 w-full rounded-md border border-black/[.08] bg-white px-3 text-sm text-black outline-none ring-black/20 transition placeholder:text-zinc-400 focus:border-black/20 focus:ring-2 dark:border-white/[.145] dark:bg-black dark:text-zinc-100 dark:ring-white/20 dark:placeholder:text-zinc-500 dark:focus:border-white/30"
            />
          </div>

          <div className="space-y-1">
            <label
              htmlFor="email"
              className="text-sm font-medium text-zinc-700 dark:text-zinc-300"
            >
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              className="h-10 w-full rounded-md border border-black/[.08] bg-white px-3 text-sm text-black outline-none ring-black/20 transition placeholder:text-zinc-400 focus:border-black/20 focus:ring-2 dark:border-white/[.145] dark:bg-black dark:text-zinc-100 dark:ring-white/20 dark:placeholder:text-zinc-500 dark:focus:border-white/30"
            />
          </div>

          <div className="space-y-1">
            <label
              htmlFor="password"
              className="text-sm font-medium text-zinc-700 dark:text-zinc-300"
            >
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="new-password"
              required
              minLength={8}
              className="h-10 w-full rounded-md border border-black/[.08] bg-white px-3 text-sm text-black outline-none ring-black/20 transition placeholder:text-zinc-400 focus:border-black/20 focus:ring-2 dark:border-white/[.145] dark:bg-black dark:text-zinc-100 dark:ring-white/20 dark:placeholder:text-zinc-500 dark:focus:border-white/30"
            />
          </div>

          {error && (
            <p className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-800/70 dark:bg-red-950/40 dark:text-red-300">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex h-10 w-full items-center justify-center rounded-full bg-foreground px-4 text-sm font-medium text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "Creating account..." : "Create account"}
          </button>
        </form>

        <p className="mt-4 text-sm text-zinc-600 dark:text-zinc-400">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-medium text-zinc-950 underline dark:text-zinc-50"
          >
            Login
          </Link>
        </p>

        <div className="mt-3">
          <Link
            href="/"
            className="text-sm text-zinc-500 underline dark:text-zinc-400"
          >
            Back to home
          </Link>
        </div>
      </main>
    </div>
  );
}

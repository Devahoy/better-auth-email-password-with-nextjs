import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import SignOutButton from "@/components/sign-out-button";
import { auth } from "@/lib/auth";

export default async function DashboardPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 px-4 font-sans dark:bg-black">
      <main className="w-full max-w-md rounded-2xl border border-black/[.08] bg-white p-8 dark:border-white/[.145] dark:bg-black">
        <h1 className="text-2xl font-semibold text-black dark:text-zinc-50">
          Dashboard
        </h1>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          You are signed in.
        </p>

        <div className="mt-6 space-y-2 rounded-md border border-black/[.08] bg-zinc-50 p-4 dark:border-white/[.145] dark:bg-[#111]">
          <p className="text-sm text-zinc-700 dark:text-zinc-300">
            <span className="font-medium text-zinc-900 dark:text-zinc-100">
              Name:
            </span>{" "}
            {session.user.name}
          </p>
          <p className="text-sm text-zinc-700 dark:text-zinc-300">
            <span className="font-medium text-zinc-900 dark:text-zinc-100">
              Email:
            </span>{" "}
            {session.user.email}
          </p>
        </div>

        <div className="mt-6">
          <SignOutButton />
        </div>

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

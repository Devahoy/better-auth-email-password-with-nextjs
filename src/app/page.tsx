import Image from "next/image";
import Link from "next/link";

const BLOG_POST_URL =
  "https://www.devahoy.com/videos/build-login-with-better-auth-nextjs/";
const SOURCE_CODE_URL =
  "https://github.com/devahoy/better-auth-email-password-with-nextjs";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            Better Auth + Next.js demo app.
          </h1>
          <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Minimal email/password authentication flow using Better Auth with
            Next.js App Router.
          </p>
          <p className="max-w-md text-sm leading-7 text-zinc-500 dark:text-zinc-400">
            This is a demo from my blog post.{" "}
            <a
              href={BLOG_POST_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium underline text-zinc-900 dark:text-zinc-100"
            >
              Read the post
            </a>{" "}
            and{" "}
            <a
              href={SOURCE_CODE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium underline text-zinc-900 dark:text-zinc-100"
            >
              view source code
            </a>
            .
          </p>
        </div>
        <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
          <Link
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
            href="/login"
          >
            Login
          </Link>
          <Link
            className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
            href="/register"
          >
            Register
          </Link>
        </div>
      </main>
    </div>
  );
}

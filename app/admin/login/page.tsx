import type { Metadata } from "next";
import { Suspense } from "react";
import Logo from "@/components/Logo";
import LoginForm from "./LoginForm";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <main className="flex flex-1 items-center justify-center px-4 py-16">
      <div className="w-full max-w-sm">
        {/* Wordmark */}
        <div className="mb-8 text-center">
          <Logo />
        </div>

        {/* Card */}
        <div className="rounded-[0.75rem] border border-stroke bg-white p-8 shadow-sm">
          <h1
            className="text-2xl font-bold text-ink mb-1"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Admin sign in
          </h1>
          <p className="text-sm text-sub mb-7">
            Restricted access — authorised users only.
          </p>

          <Suspense>
            <LoginForm />
          </Suspense>
        </div>
      </div>
    </main>
  );
}

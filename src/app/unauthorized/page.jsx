"use client";

import Link from "next/link";
import { FiShield, FiArrowLeft, FiHome, FiLock, FiLogIn } from "react-icons/fi";

export default function UnauthorizedPage() {
  return (
    <main className="min-h-[80vh] flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-lg text-center">
        {/* Icon */}
        <div className="relative mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-3xl border border-amber-500/20 bg-amber-500/10">
          <FiShield className="text-5xl text-amber-500" />
          <span className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full border-4 border-[#09090b] bg-red-500 text-sm text-white">
            <FiLock />
          </span>
        </div>

        {/* Error Code */}
        <p className="mb-3 text-sm font-semibold tracking-[0.3em] text-amber-500">
          ERROR 401
        </p>

        {/* Heading */}
        <h1 className="mb-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Unauthorized Access
        </h1>

        {/* Description */}
        <p className="mx-auto mb-8 max-w-md text-sm leading-7 text-zinc-400 sm:text-base">
          Sorry! You need to be logged in to access this page. Your session may
          have expired, or you haven not authenticated yet.
        </p>

        {/* Info Card */}
        <div className="mb-8 rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5 text-left">
          <div className="flex items-start gap-3">
            <FiLock className="mt-1 shrink-0 text-lg text-amber-500" />
            <div>
              <h3 className="mb-1 text-sm font-semibold text-white">
                Why am I seeing this?
              </h3>
              <p className="text-sm leading-6 text-zinc-400">
                This page requires authentication. Please sign in to your
                HirePulse account to continue. If you already have an account,
                try logging in again.
              </p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/login"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-6 py-3 text-sm font-semibold text-black transition hover:bg-amber-400"
          >
            <FiLogIn size={18} />
            Sign In
          </Link>

          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 px-6 py-3 text-sm font-semibold text-zinc-300 transition hover:border-zinc-600 hover:bg-zinc-800 hover:text-white"
          >
            <FiHome size={18} />
            Back to Home
          </Link>

          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 px-6 py-3 text-sm font-semibold text-zinc-300 transition hover:border-zinc-600 hover:bg-zinc-800 hover:text-white"
          >
            <FiArrowLeft size={18} />
            Go Back
          </button>
        </div>

        {/* Footer */}
        <p className="mt-12 text-xs text-zinc-600">
          © HirePulse. All rights reserved.
        </p>
      </div>
    </main>
  );
}

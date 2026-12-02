"use client";
import Link from "next/link";
import { FiShieldOff, FiArrowLeft, FiHome, FiLock } from "react-icons/fi";

export default function UnauthorizedPage() {
  return (
    <main className="min-h-[80vh] flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-lg text-center">
        {/* Icon */}
        <div className="relative mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-3xl border border-blue-500/20 bg-blue-500/10">
          <FiShieldOff className="text-5xl text-blue-500" />
          <span className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full border-4 border-[#09090b] bg-amber-500 text-sm text-black">
            <FiLock />
          </span>
        </div>

        {/* Error Code */}
        <p className="mb-3 text-sm font-semibold tracking-[0.3em] text-blue-500">
          ERROR 403
        </p>

        {/* Heading */}
        <h1 className="mb-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Access Denied
        </h1>

        {/* Description */}
        <p className="mx-auto mb-8 max-w-md text-sm leading-7 text-zinc-400 sm:text-base">
          Sorry! You do not have permission to access this page. Your current
          account role may not have the required access privileges.
        </p>

        {/* Info Card */}
        <div className="mb-8 rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5 text-left">
          <div className="flex items-start gap-3">
            <FiLock className="mt-1 shrink-0 text-lg text-blue-500" />
            <div>
              <h3 className="mb-1 text-sm font-semibold text-white">
                Why am I seeing this?
              </h3>
              <p className="text-sm leading-6 text-zinc-400">
                This page is restricted to authorized users. Please contact the
                administrator if you believe this is a mistake.
              </p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-500"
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

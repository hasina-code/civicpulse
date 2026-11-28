"use client";

import { AlertTriangle, ArrowLeft, RotateCw } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application route error:", error);
  }, [error]);

  return (
    <main className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-[#f7f5ee] px-5 py-12 text-[#111c33] dark:bg-[#0b1120] dark:text-[#f7f5ee]">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px] opacity-40 dark:bg-[radial-gradient(#1e293b_1px,transparent_1px)] dark:opacity-50"
      />
      <div
        aria-hidden="true"
        className="absolute -left-32 top-12 -z-10 h-80 w-80 rounded-full bg-sky-400/15 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="absolute -right-32 bottom-8 -z-10 h-80 w-80 rounded-full bg-amber-400/10 blur-[120px]"
      />

      <section
        aria-labelledby="error-title"
        className="w-full max-w-xl rounded-3xl border border-slate-200/80 bg-white/90 p-7 shadow-xl shadow-slate-900/5 backdrop-blur-sm dark:border-white/10 dark:bg-slate-900/85 dark:shadow-black/20 sm:p-10"
        role="alert"
      >
        <Link
          aria-label="CivicPulse home"
          className="inline-flex items-center gap-2"
          href="/"
        >
          <Image
            alt=""
            aria-hidden="true"
            className="h-10 w-10 object-contain"
            height={40}
            src="/images/Logo.png"
            width={40}
          />
          <span className="flex flex-col leading-none">
            <span className="text-base font-black tracking-tight">
              <span className="text-[#111c33] dark:text-[#f7f5ee]">Civic</span>
              <span className="text-[#0BA0CB]">Pulse</span>
            </span>
            <span className="mt-1 text-[8px] font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
              Smart City Platform
            </span>
          </span>
        </Link>

        <div className="mt-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-rose-300/70 bg-rose-50 text-rose-600 dark:border-rose-400/20 dark:bg-rose-500/10 dark:text-rose-300">
          <AlertTriangle aria-hidden="true" className="h-6 w-6" />
        </div>
        <p className="mt-6 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-rose-600 dark:text-rose-300">
          Service interruption
        </p>
        <h1
          className="mt-2 text-3xl font-black tracking-tight text-slate-900 dark:text-white sm:text-4xl"
          id="error-title"
        >
          We hit a temporary snag.
        </h1>
        <p className="mt-4 max-w-lg text-sm leading-6 text-slate-600 dark:text-slate-300">
          This part of CivicPulse couldn&apos;t load right now. You can try
          again, or return to the home page and continue from there.
        </p>
        {error.digest ? (
          <p className="mt-4 font-mono text-[11px] text-slate-400">
            Reference: {error.digest}
          </p>
        ) : null}

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <button
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#0BA0CB] px-5 text-sm font-bold text-white transition hover:bg-[#087F9F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0BA0CB]"
            onClick={reset}
            type="button"
          >
            <RotateCw aria-hidden="true" className="h-4 w-4" />
            Try again
          </button>
          <Link
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-300 px-5 text-sm font-bold text-slate-700 transition hover:border-sky-400 hover:text-sky-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0BA0CB] dark:border-white/15 dark:text-slate-200 dark:hover:text-sky-300"
            href="/"
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            Back to home
          </Link>
        </div>
      </section>
    </main>
  );
}

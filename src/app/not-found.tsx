
import {
  ArrowLeft,
  ArrowUpRight,
  Compass,
  Home,
  MapPin,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden bg-[#071426] text-white">

      {/* Background Decorations */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -right-40 -top-40 h-[550px] w-[550px] rounded-full bg-[#0BA0CB]/15 blur-[140px]" />
        <div className="absolute -bottom-48 -left-40 h-[500px] w-[500px] rounded-full bg-blue-600/15 blur-[140px]" />

        <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgba(255,255,255,0.3)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.3)_1px,transparent_1px)] [background-size:70px_70px]" />
      </div>

      {/* Header */}
      <header className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-7 lg:px-10">

        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white shadow-lg shadow-black/10">
            <Image
              src="/images/Logo.png"
              alt="CivicPulse"
              width={34}
              height={34}
              className="h-9 w-9 object-contain"
            />
          </div>

          <div>
            <p className="text-xl font-black tracking-tight">
              Civic<span className="text-[#18B8E5]">Pulse</span>
            </p>
            <p className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.22em] text-slate-400">
              Smart City Platform
            </p>
          </div>
        </Link>

        <Link
          href="/"
          className="hidden items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-xs font-bold text-slate-300 transition hover:border-[#18B8E5]/50 hover:bg-white/5 hover:text-white sm:inline-flex"
        >
          <Home className="h-3.5 w-3.5" />
          Homepage
        </Link>
      </header>

      {/* Main Content */}
      <section className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-6 py-12 lg:px-10">

        <div className="grid w-full items-center gap-12 lg:grid-cols-2 lg:gap-8">

          {/* Left: Text */}
          <div className="relative order-2 lg:order-1">

            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-10 bg-[#18B8E5]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#18B8E5]">
                Navigation Error
              </span>
            </div>

            <h1 className="text-4xl font-black leading-tight tracking-tight sm:text-6xl lg:text-7xl">
              Lost your
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#18B8E5] to-blue-500">
                direction?
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-sm leading-7 text-slate-400 sm:text-base">
              It seems the page you&apos;re trying to reach is no longer
              available. The address may be incorrect, or the page may
              have been moved to another location.
            </p>

            {/* Buttons */}
            <div className="mt-9 flex flex-wrap items-center gap-4">

              <Link
                href="/"
                className="group inline-flex h-12 items-center gap-3 rounded-lg bg-[#0BA0CB] px-6 text-sm font-bold text-white shadow-lg shadow-[#0BA0CB]/20 transition duration-300 hover:-translate-y-1 hover:bg-[#0788AE] hover:shadow-xl hover:shadow-[#0BA0CB]/30"
              >
                <Home className="h-4 w-4" />
                Return Home
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>

              <Link
                href="/"
                className="inline-flex h-12 items-center gap-2 rounded-lg border border-white/15 px-6 text-sm font-semibold text-slate-300 transition hover:border-white/30 hover:bg-white/5 hover:text-white"
              >
                <ArrowLeft className="h-4 w-4" />
                Go to Homepage
              </Link>
            </div>

            {/* Error Info */}
            <div className="mt-12 flex items-center gap-3 border-t border-white/10 pt-6">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-rose-500/10">
                <MapPin className="h-4 w-4 text-rose-400" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-200">
                  Page not found
                </p>
                <p className="mt-1 text-[11px] text-slate-500">
                  Error code: 404 · Resource unavailable
                </p>
              </div>
            </div>
          </div>

          {/* Right: 404 Visual */}
          <div className="relative order-1 flex min-h-[300px] items-center justify-center lg:order-2 lg:min-h-[500px]">

            {/* Outer Rings */}
            <div className="absolute h-[280px] w-[280px] rounded-full border border-[#18B8E5]/10 sm:h-[400px] sm:w-[400px]" />
            <div className="absolute h-[220px] w-[220px] rounded-full border border-dashed border-[#18B8E5]/20 sm:h-[320px] sm:w-[320px]" />

            {/* Glow */}
            <div className="absolute h-52 w-52 rounded-full bg-[#0BA0CB]/20 blur-[90px] sm:h-72 sm:w-72" />

            {/* Main 404 */}
            <div className="relative text-center">
              <p className="select-none text-[120px] font-black leading-none tracking-[-0.1em] text-transparent bg-clip-text bg-gradient-to-b from-white via-slate-300 to-slate-700 sm:text-[190px]">
                404
              </p>

              <div className="mx-auto mt-1 flex w-fit items-center gap-3 rounded-full border border-[#18B8E5]/20 bg-[#0BA0CB]/10 px-5 py-2.5 backdrop-blur-md">
                <Compass className="h-4 w-4 text-[#18B8E5]" />
                <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#8EDCF2]">
                  Unknown Territory
                </span>
              </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute left-[10%] top-[20%] flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 shadow-xl backdrop-blur-md">
              <Compass className="h-5 w-5 text-[#18B8E5]" />
            </div>

            <div className="absolute bottom-[17%] right-[10%] rounded-xl border border-white/10 bg-[#10243A]/90 px-4 py-3 shadow-xl backdrop-blur-md">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-rose-400" />
                <span className="text-[10px] font-semibold text-slate-300">
                  Location unavailable
                </span>
              </div>
            </div>

            <div className="absolute right-[15%] top-[12%] h-3 w-3 rounded-full bg-[#18B8E5] shadow-[0_0_20px_#18B8E5]" />
            <div className="absolute bottom-[25%] left-[15%] h-2 w-2 rounded-full bg-blue-400 shadow-[0_0_15px_#3B82F6]" />

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-center sm:flex-row sm:px-10 sm:text-left">
          <p className="text-[11px] text-slate-500">
            © {new Date().getFullYear()} CivicPulse. All rights reserved.
          </p>

          <p className="text-[11px] font-medium tracking-wide text-slate-500">
            Building smarter communities, together.
          </p>
        </div>
      </footer>
    </main>
  );
}

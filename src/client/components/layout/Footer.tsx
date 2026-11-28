import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const publicLinks = [
  { label: "Home", href: "/#home" },
  { label: "Services", href: "/#services" },
  { label: "FAQs", href: "/#faqs" },
];

const accountLinks = [
  { label: "Sign in", href: "/login" },
  { label: "Create an account", href: "/register" },
];

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white text-slate-900 dark:border-white/10 dark:bg-signal-night dark:text-white">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1.4fr)_repeat(2,minmax(0,1fr))]">
          <div>
            <Link
              aria-label="CivicPulse home"
              className="inline-flex shrink-0 items-center gap-2 text-lg font-bold tracking-tight text-signal-navy dark:text-signal-cream"
              href="/"
            >
              <Image
                alt=""
                aria-hidden="true"
                className="h-11 w-11 object-contain"
                height={44}
                src="/images/Logo.png"
                width={44}
              />
              <span className="flex flex-col leading-none">
                <span className="text-lg font-black tracking-tight">
                  <span className="text-signal-navy dark:text-signal-cream">Civic</span>
                  <span className="text-[#0BA0CB]">Pulse</span>
                </span>
                <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
                  Smart City Platform
                </span>
              </span>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-6 text-slate-600 dark:text-slate-400">
              Connecting communities with the city services that keep them
              moving. Report municipal issues with precision and track every
              resolution step.
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-[11px] font-semibold text-slate-600 dark:border-white/10 dark:bg-slate-900 dark:text-slate-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span>Municipal Service Portal</span>
            </div>
          </div>


          <div>
            <h2 className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-sky-600 dark:text-sky-400">
              Explore
            </h2>
            <ul className="mt-4 space-y-3">
              {publicLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    className="group inline-flex items-center gap-1 text-sm font-medium text-slate-600 transition hover:text-sky-600 dark:text-slate-300 dark:hover:text-sky-400"
                    href={link.href}
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-3.5 w-3.5 opacity-0 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-sky-600 dark:text-sky-400">
              Your account
            </h2>
            <ul className="mt-4 space-y-3">
              {accountLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    className="group inline-flex items-center gap-1 text-sm font-medium text-slate-600 transition hover:text-sky-600 dark:text-slate-300 dark:hover:text-sky-400"
                    href={link.href}
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-3.5 w-3.5 opacity-0 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>


        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-slate-200 pt-6 text-xs text-slate-500 dark:border-white/10 dark:text-slate-400 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} CivicPulse. All rights reserved.</p>
          <p className="font-mono text-[11px] text-slate-400">
            Dhaka City Infrastructure &amp; Citizen Dispatch
          </p>
        </div>
      </div>
    </footer>
  );
}
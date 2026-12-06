"use client";

import {
  AlertCircle,
  Clock3,
  Loader2,
  RefreshCw,
  Save,
  ShieldCheck,
  Timer,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { apiClient } from "../../../../client/lib/api-client";

type DispatchPolicy = "CATEGORY" | "NEAREST" | "WORKLOAD";
type SystemConfig = {
  slaHoursLow: number;
  slaHoursMedium: number;
  slaHoursHigh: number;
  slaHoursCritical: number;
  duplicateRadiusMeters: number;
  dispatchPolicy: DispatchPolicy;
  reminderIntervalMinutes: number;
  updatedAt: string;
};

const numericSettings: {
  key: keyof Pick<
    SystemConfig,
    | "slaHoursLow"
    | "slaHoursMedium"
    | "slaHoursHigh"
    | "slaHoursCritical"
    | "duplicateRadiusMeters"
    | "reminderIntervalMinutes"
  >;
  label: string;
  description: string;
  min: number;
  max: number;
  unit: string;
  badgeColor?: string;
}[] = [
  {
    key: "slaHoursLow",
    label: "Low priority response",
    description: "Resolution target for low priority reports.",
    min: 1,
    max: 87600,
    unit: "hours",
    badgeColor: "bg-slate-500",
  },
  {
    key: "slaHoursMedium",
    label: "Medium priority response",
    description: "Resolution target for medium priority reports.",
    min: 1,
    max: 87600,
    unit: "hours",
    badgeColor: "bg-[#0D9488]",
  },
  {
    key: "slaHoursHigh",
    label: "High priority response",
    description: "Resolution target for high priority reports.",
    min: 1,
    max: 87600,
    unit: "hours",
    badgeColor: "bg-amber-500",
  },
  {
    key: "slaHoursCritical",
    label: "Critical priority response",
    description: "Resolution target for critical priority reports.",
    min: 1,
    max: 87600,
    unit: "hours",
    badgeColor: "bg-rose-500",
  },
  {
    key: "duplicateRadiusMeters",
    label: "Duplicate detection radius",
    description: "Nearby same-category reports are flagged as possible duplicates.",
    min: 1,
    max: 10000,
    unit: "meters",
  },
  {
    key: "reminderIntervalMinutes",
    label: "Reminder interval",
    description: "How often pending-work reminders may be sent.",
    min: 1,
    max: 10080,
    unit: "minutes",
  },
];

const inputClass =
  "h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-slate-800 outline-none transition focus:border-[#0D9488] focus:ring-4 focus:ring-[#0D9488]/15 dark:border-white/10 dark:bg-slate-950/90 dark:text-slate-100 dark:focus:border-teal-400 dark:focus:ring-teal-400/15";

export default function AdminSystemPage() {
  const [config, setConfig] = useState<SystemConfig | null>(null);
  const [initialConfig, setInitialConfig] = useState<SystemConfig | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  const load = useCallback(async (signal: AbortSignal) => {
    setLoading(true);
    setError(null);
    try {
      const result = await apiClient.get<SystemConfig>("/api/settings", { signal });
      if (!signal.aborted) {
        setConfig(result);
        setInitialConfig(result);
      }
    } catch (caught) {
      if (!signal.aborted) {
        setError(
          caught instanceof Error ? caught.message : "Unable to load system settings"
        );
      }
    } finally {
      if (!signal.aborted) setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => void load(controller.signal), 0);
    return () => {
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, [load, reloadKey]);

  const hasChanges = useMemo(() => {
    if (!config || !initialConfig) return false;
    return (
      config.slaHoursLow !== initialConfig.slaHoursLow ||
      config.slaHoursMedium !== initialConfig.slaHoursMedium ||
      config.slaHoursHigh !== initialConfig.slaHoursHigh ||
      config.slaHoursCritical !== initialConfig.slaHoursCritical ||
      config.duplicateRadiusMeters !== initialConfig.duplicateRadiusMeters ||
      config.dispatchPolicy !== initialConfig.dispatchPolicy ||
      config.reminderIntervalMinutes !== initialConfig.reminderIntervalMinutes
    );
  }, [config, initialConfig]);

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!config || !hasChanges) return;
    setSaving(true);
    try {
      const saved = await apiClient.patch<SystemConfig>("/api/settings", {
        slaHoursLow: config.slaHoursLow,
        slaHoursMedium: config.slaHoursMedium,
        slaHoursHigh: config.slaHoursHigh,
        slaHoursCritical: config.slaHoursCritical,
        duplicateRadiusMeters: config.duplicateRadiusMeters,
        dispatchPolicy: config.dispatchPolicy,
        reminderIntervalMinutes: config.reminderIntervalMinutes,
      });
      setConfig(saved);
      setInitialConfig(saved);
      toast.success("System settings saved");
    } catch (caught) {
      toast.error(
        caught instanceof Error ? caught.message : "Unable to save system settings"
      );
    } finally {
      setSaving(false);
    }
  }

  function updateNumber(
    key: (typeof numericSettings)[number]["key"],
    rawValue: string
  ) {
    const parsed = rawValue === "" ? 0 : Number(rawValue);
    if (Number.isNaN(parsed)) return;
    setConfig((current) => (current ? { ...current, [key]: parsed } : current));
  }

  return (
    <div className="mx-auto max-w-[1100px] px-5 py-8 sm:px-8">
      {/* Header */}
      <header className="flex flex-col justify-between gap-4 border-b border-slate-200/80 pb-6 dark:border-white/10 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#0D9488] dark:text-teal-400">
            Platform governance
          </p>
          <h1 className="mt-1.5 text-2xl font-black tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            System settings
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Configure service-level targets, dispatch behavior, and automated reminders.
          </p>
        </div>

        <button
          className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-xs font-bold text-slate-700 shadow-sm transition hover:border-[#0D9488]/50 hover:text-[#0D9488] disabled:opacity-50 dark:border-white/10 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-teal-400/50 dark:hover:text-teal-400"
          disabled={loading}
          onClick={() => setReloadKey((key) => key + 1)}
          type="button"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
          Reload
        </button>
      </header>

      {/* Error Alert */}
      {error ? (
        <div
          className="mt-6 flex items-center justify-between gap-3 rounded-2xl border border-rose-300 bg-rose-50 p-4 text-sm text-rose-800 dark:border-rose-900/50 dark:bg-rose-950/20 dark:text-rose-300"
          role="alert"
        >
          <span className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0" />
            {error}
          </span>
          <button
            className="text-xs font-bold underline"
            onClick={() => setReloadKey((key) => key + 1)}
            type="button"
          >
            Retry
          </button>
        </div>
      ) : null}

      {/* Loading Skeleton */}
      {loading && !config ? (
        <div className="mt-6 space-y-6">
          <div className="h-64 animate-pulse rounded-2xl bg-slate-200/70 dark:bg-slate-800/70" />
          <div className="h-44 animate-pulse rounded-2xl bg-slate-200/70 dark:bg-slate-800/70" />
        </div>
      ) : null}

      {/* Form */}
      {config ? (
        <form className="mt-6 space-y-6" onSubmit={(event) => void save(event)}>
          {/* SLA Targets */}
          <section className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#111C33]/85 sm:p-6">
            <div className="mb-5 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#0D9488]/20 bg-[#0D9488]/10 text-[#0D9488] dark:border-teal-400/20 dark:bg-teal-500/10 dark:text-teal-400">
                <Clock3 className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-sm font-black text-slate-900 dark:text-white">
                  Service-level targets
                </h2>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  Resolution deadlines used for SLA reporting and operational follow-up.
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {numericSettings.slice(0, 4).map((setting) => (
                <label
                  className="rounded-xl border border-slate-100 bg-slate-50/60 p-4 transition hover:border-slate-200 dark:border-white/10 dark:bg-slate-950/40 dark:hover:border-white/20"
                  key={setting.key}
                >
                  <span className="flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-slate-200">
                    {setting.badgeColor ? (
                      <span
                        aria-hidden="true"
                        className={`h-2 w-2 rounded-full ${setting.badgeColor}`}
                      />
                    ) : null}
                    {setting.label}
                  </span>
                  <span className="mt-1 block text-[11px] leading-5 text-slate-500 dark:text-slate-400">
                    {setting.description}
                  </span>
                  <span className="mt-3 flex items-center gap-2">
                    <input
                      className={inputClass}
                      max={setting.max}
                      min={setting.min}
                      onChange={(event) =>
                        updateNumber(setting.key, event.target.value)
                      }
                      required
                      type="number"
                      value={config[setting.key] || ""}
                    />
                    <span className="w-14 shrink-0 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      {setting.unit}
                    </span>
                  </span>
                </label>
              ))}
            </div>
          </section>

          {/* Dispatch Policy */}
          <section className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#111C33]/85 sm:p-6">
            <div className="mb-5 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#0D9488]/20 bg-[#0D9488]/10 text-[#0D9488] dark:border-teal-400/20 dark:bg-teal-500/10 dark:text-teal-400">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-sm font-black text-slate-900 dark:text-white">
                  Dispatch policy
                </h2>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  Choose how new approved issues are routed to field teams.
                </p>
              </div>
            </div>

            <label className="block max-w-xl text-xs font-bold text-slate-700 dark:text-slate-300">
              Assignment strategy
              <select
                className={`${inputClass} mt-2`}
                onChange={(event) =>
                  setConfig((current) =>
                    current
                      ? {
                          ...current,
                          dispatchPolicy: event.target.value as DispatchPolicy,
                        }
                      : current
                  )
                }
                value={config.dispatchPolicy}
              >
                <option value="CATEGORY">By issue category</option>
                <option value="NEAREST">Nearest available team</option>
                <option value="WORKLOAD">Balance by team workload</option>
              </select>
            </label>
            <p className="mt-2 text-[11px] leading-5 text-slate-500 dark:text-slate-400">
              This policy is stored for dispatch workflows; category-based assignment remains the default routing behavior.
            </p>
          </section>

          {/* Automation & Duplicate Detection */}
          <section className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#111C33]/85 sm:p-6">
            <div className="mb-5 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-500/20 bg-amber-500/10 text-amber-600 dark:border-amber-400/20 dark:bg-amber-500/10 dark:text-amber-400">
                <Timer className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-sm font-black text-slate-900 dark:text-white">
                  Automation &amp; duplicate detection
                </h2>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  Tune the geographic matching radius and reminder cadence.
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {numericSettings.slice(4).map((setting) => (
                <label
                  className="rounded-xl border border-slate-100 bg-slate-50/60 p-4 transition hover:border-slate-200 dark:border-white/10 dark:bg-slate-950/40 dark:hover:border-white/20"
                  key={setting.key}
                >
                  <span className="block text-xs font-bold text-slate-800 dark:text-slate-200">
                    {setting.label}
                  </span>
                  <span className="mt-1 block text-[11px] leading-5 text-slate-500 dark:text-slate-400">
                    {setting.description}
                  </span>
                  <span className="mt-3 flex items-center gap-2">
                    <input
                      className={inputClass}
                      max={setting.max}
                      min={setting.min}
                      onChange={(event) =>
                        updateNumber(setting.key, event.target.value)
                      }
                      required
                      type="number"
                      value={config[setting.key] || ""}
                    />
                    <span className="w-14 shrink-0 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      {setting.unit}
                    </span>
                  </span>
                </label>
              ))}
            </div>
          </section>

          {/* Footer Action Bar */}
          <div className="flex flex-col-reverse justify-between gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/80 px-5 py-4 dark:border-white/10 dark:bg-slate-900/50 sm:flex-row sm:items-center">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Last updated{" "}
              <span className="font-medium text-slate-700 dark:text-slate-300">
                {new Intl.DateTimeFormat("en-US", {
                  dateStyle: "medium",
                  timeStyle: "short",
                }).format(new Date(config.updatedAt))}
              </span>
            </p>

            <button
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#0D9488] px-6 text-xs font-extrabold text-white shadow-sm transition hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-teal-500 dark:text-slate-950 dark:hover:bg-teal-400"
              disabled={saving || loading || !hasChanges}
              type="submit"
            >
              {saving ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Save className="h-4 w-4" />
              )}
              Save system settings
            </button>
          </div>
        </form>
      ) : null}
    </div>
  );
}
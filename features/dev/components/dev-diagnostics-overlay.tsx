"use client";

import { useEffect, useState } from "react";

import { getBenchmarkEntries } from "@/lib/dev/performance-benchmark";
import { getLastQaAuditSummary, runQaAudit } from "@/lib/dev/qa-audit";
import { isDevelopment } from "@/lib/dev/is-development";

export function DevDiagnosticsOverlay() {
  const [open, setOpen] = useState(false);
  const [benchmarks, setBenchmarks] = useState(getBenchmarkEntries());
  const [audit, setAudit] = useState(getLastQaAuditSummary());

  useEffect(() => {
    if (!isDevelopment()) return;

    const consoleErrors: string[] = [];
    const consoleWarnings: string[] = [];

    const originalError = console.error;
    const originalWarn = console.warn;

    console.error = (...args: unknown[]) => {
      consoleErrors.push(args.map(String).join(" "));
      originalError(...args);
    };

    console.warn = (...args: unknown[]) => {
      consoleWarnings.push(args.map(String).join(" "));
      originalWarn(...args);
    };

    const timer = window.setTimeout(() => {
      setAudit(runQaAudit(consoleErrors, consoleWarnings));
      setBenchmarks(getBenchmarkEntries());
    }, 1500);

    const interval = window.setInterval(() => {
      setBenchmarks(getBenchmarkEntries());
    }, 2000);

    return () => {
      window.clearTimeout(timer);
      window.clearInterval(interval);
      console.error = originalError;
      console.warn = originalWarn;
    };
  }, []);

  if (!isDevelopment()) return null;

  return (
    <div className="fixed bottom-4 right-4 z-[100] max-w-sm">
      <button
        type="button"
        className="rounded-full border border-border/80 bg-white px-4 py-2 text-xs font-semibold shadow-lg"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-label="Toggle development diagnostics"
      >
        Dev QA {audit?.passed === false ? "⚠" : "✓"}
      </button>

      {open ? (
        <div className="mt-2 max-h-[70vh] overflow-y-auto rounded-xl border border-border/80 bg-white p-4 text-xs shadow-xl">
          <p className="mb-2 font-semibold">Performance Benchmark</p>
          {benchmarks.length === 0 ? (
            <p className="text-muted-foreground">No samples yet</p>
          ) : (
            <ul className="mb-4 space-y-1">
              {benchmarks.slice(0, 8).map((entry) => (
                <li key={`${entry.label}-${entry.timestamp}`} className="flex justify-between gap-2">
                  <span>{entry.label}</span>
                  <span className="font-mono">{entry.durationMs}ms</span>
                </li>
              ))}
            </ul>
          )}

          <p className="mb-2 font-semibold">QA Audit</p>
          {audit ? (
            <div className="space-y-2">
              <p className={audit.passed ? "text-emerald-700" : "text-amber-700"}>
                {audit.passed ? "All checks passed" : "Issues detected"}
              </p>
              <ul className="space-y-1">
                {audit.checks.map((check) => (
                  <li key={check.id} className="flex justify-between gap-2">
                    <span>{check.label}</span>
                    <span>{check.passed ? "✓" : "✗"}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <p className="text-muted-foreground">Running audit…</p>
          )}
        </div>
      ) : null}
    </div>
  );
}

import { StatusChip } from "./StatusChip";
import { CheckIcon, SourceIcon } from "./icons";

/**
 * Bespoke product mock: a compact "Purchase Intelligence Report" comparing
 * three supplier quotations for one line item. Numbers use tabular mono to
 * read like a real procurement tool. Deliberately not a stock illustration.
 */
export function ReportMock() {
  const suppliers = [
    {
      name: "Sheetal Metals",
      status: "match" as const,
      landed: "₹2,41,900",
      best: true,
      delivery: "7 days",
      terms: "30 days credit",
    },
    {
      name: "Bharat Fasteners",
      status: "probable" as const,
      landed: "₹2,38,400",
      best: false,
      delivery: "15 days",
      terms: "Advance",
    },
    {
      name: "Ravi Steels",
      status: "incompatible" as const,
      landed: "—",
      best: false,
      delivery: "5 days",
      terms: "15 days credit",
    },
  ];

  return (
    <div className="w-full overflow-hidden rounded-2xl border border-line bg-surface shadow-lift">
      {/* window chrome */}
      <div className="flex items-center justify-between border-b border-line bg-paper/60 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
          <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
          <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
        </div>
        <div className="font-mono text-[0.7rem] tracking-tight text-ink-muted">
          Purchase Intelligence Report · RFQ&#8209;2048
        </div>
        <span className="hidden text-[0.7rem] font-medium text-ink-muted sm:inline">
          Draft
        </span>
      </div>

      <div className="p-4 sm:p-5">
        {/* line item header */}
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-[0.7rem] font-medium uppercase tracking-wide text-ink-muted">
              Line item · 1 of 6
            </div>
            <div className="mt-0.5 text-sm font-semibold text-ink">
              Hex Bolt M12&#215;50, Grade 8.8
            </div>
            <div className="mt-0.5 font-mono text-[0.72rem] text-ink-muted">
              Qty 4,000 pcs · IS 1364 · Zinc plated
            </div>
          </div>
          <div className="shrink-0 rounded-lg border border-brand-100 bg-brand-50 px-2.5 py-1 text-[0.68rem] font-semibold text-brand-700">
            3 quotes
          </div>
        </div>

        {/* comparison rows */}
        <div className="mt-4 space-y-2.5">
          {suppliers.map((s) => (
            <div
              key={s.name}
              className={`rounded-xl border p-3 transition-colors ${
                s.best
                  ? "border-brand-200 bg-brand-50/60"
                  : "border-line bg-paper/40"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2">
                  <span className="truncate text-sm font-medium text-ink">
                    {s.name}
                  </span>
                  {s.best && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-brand-600 px-1.5 py-0.5 text-[0.6rem] font-bold uppercase tracking-wide text-white">
                      <CheckIcon className="h-2.5 w-2.5" strokeWidth={2.4} />
                      Pick
                    </span>
                  )}
                </div>
                <StatusChip kind={s.status} />
              </div>
              <div className="mt-2 flex items-end justify-between">
                <div>
                  <div className="text-[0.62rem] uppercase tracking-wide text-ink-muted">
                    Landed cost
                  </div>
                  <div
                    className={`tnum font-mono text-base font-semibold ${
                      s.status === "incompatible"
                        ? "text-ink-muted"
                        : "text-ink"
                    }`}
                  >
                    {s.landed}
                  </div>
                </div>
                <div className="text-right font-mono text-[0.68rem] leading-tight text-ink-muted">
                  <div>{s.delivery} delivery</div>
                  <div>{s.terms}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* recommendation */}
        <div className="mt-4 rounded-xl border border-ink/10 bg-ink px-4 py-3 text-paper">
          <div className="flex items-center gap-2 text-[0.62rem] font-semibold uppercase tracking-wide text-brand-100">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-200" />
            Recommendation
          </div>
          <p className="mt-1.5 text-[0.82rem] leading-snug text-paper/90">
            <span className="font-semibold text-white">Sheetal Metals</span> —
            spec-exact and lowest comparable landed cost once Ravi&apos;s grade
            mismatch and Bharat&apos;s freight are accounted for.
          </p>
          <div className="mt-2 flex items-center gap-1.5 font-mono text-[0.68rem] text-paper/70">
            <SourceIcon className="h-3.5 w-3.5" />
            Every figure traces to its source quotation
          </div>
        </div>
      </div>
    </div>
  );
}

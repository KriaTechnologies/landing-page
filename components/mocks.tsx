import { Chip } from "./Chip";
import { Check, Alert, Source, Clock, Spark, Logo } from "./icons";

/* ============================================================
   Shared enterprise app chrome
   ============================================================ */
export function AppFrame({
  tab,
  meta,
  children,
  className = "",
}: {
  tab: string;
  meta?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded-lg border border-line bg-app-bg shadow-float ${className}`}
    >
      {/* top chrome */}
      <div className="flex items-center justify-between border-b border-app-line bg-[#FBFBFC] px-3.5 py-2.5">
        <div className="flex items-center gap-2.5">
          <Logo markSize={18} className="text-[0.82rem] text-ink" />
          <span className="h-3.5 w-px bg-app-line" aria-hidden />
          <span className="rounded-[5px] bg-blue-50 px-2 py-[3px] text-[0.64rem] font-semibold uppercase tracking-[0.05em] text-blue-700">
            {tab}
          </span>
        </div>
        <div className="flex items-center gap-2">
          {meta && (
            <span className="hidden text-[0.64rem] font-medium text-app-muted sm:inline">
              {meta}
            </span>
          )}
          <span className="h-6 w-6 rounded-full bg-gradient-to-br from-blue-500 to-blue-700" aria-hidden />
        </div>
      </div>
      {children}
    </div>
  );
}

function Stat({
  label,
  value,
  accent = false,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div>
      <div className="text-[0.6rem] font-semibold uppercase tracking-[0.06em] text-app-muted">
        {label}
      </div>
      <div
        className={`mt-1 font-mono text-[0.95rem] font-semibold tabular-nums ${
          accent ? "text-blue-700" : "text-ink"
        }`}
      >
        {value}
      </div>
    </div>
  );
}

/* ============================================================
   HERO — procurement comparison workspace
   ============================================================ */
export function HeroComparison() {
  const rows = [
    {
      name: "Ganpati Traders",
      landed: "₹7,27,668",
      unit: "₹49,800",
      spec: "inc" as const,
      note: "Section 45×45×5, undersized",
    },
    {
      name: "Prime Metal Co.",
      landed: "₹7,48,904",
      unit: "₹51,900",
      spec: "prob" as const,
      note: "18-day lead time",
    },
    {
      name: "Shakti Steels",
      landed: "₹7,42,100",
      unit: "₹52,600",
      spec: "match" as const,
      note: "7-day delivery · 97% on-time",
      pick: true,
    },
  ];
  return (
    <AppFrame tab="Comparison" meta="RFQ-2048 · 3 quotes">
      <div className="px-4 pt-4 sm:px-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-[0.95rem] font-semibold tracking-[-0.01em] text-ink">
              MS Angle 50×50×6
            </div>
            <div className="mt-0.5 font-mono text-[0.68rem] text-app-muted">
              IS 2062 E250 · 12.0 MT · Pune
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-sm bg-blue-50 px-2 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.05em] text-blue-700">
            <Check className="h-3 w-3" /> Analysed
          </span>
        </div>
      </div>

      <div className="mt-3.5 divide-y divide-app-line border-y border-app-line">
        {/* header */}
        <div className="grid grid-cols-[1.6fr_0.9fr_0.9fr] gap-2 bg-app-soft px-4 py-2 text-[0.58rem] font-semibold uppercase tracking-[0.06em] text-app-muted sm:px-5">
          <span>Supplier</span>
          <span className="text-right">Unit ₹/MT</span>
          <span className="text-right">Landed cost</span>
        </div>
        {rows.map((r) => (
          <div
            key={r.name}
            className={`relative grid grid-cols-[1.6fr_0.9fr_0.9fr] items-center gap-2 px-4 py-3 sm:px-5 ${
              r.pick ? "bg-blue-50/60" : ""
            }`}
          >
            {r.pick && (
              <span className="absolute inset-y-0 left-0 w-[3px] bg-blue-500" aria-hidden />
            )}
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="truncate text-[0.8rem] font-semibold text-ink">
                  {r.name}
                </span>
                {r.pick && (
                  <span className="shrink-0 rounded-sm bg-blue-500 px-1.5 py-[2px] text-[0.55rem] font-bold uppercase tracking-[0.05em] text-white">
                    Pick
                  </span>
                )}
              </div>
              <div className="mt-1 flex items-center gap-1.5">
                <Chip kind={r.spec} />
              </div>
              <div className="mt-1 text-[0.64rem] text-app-muted">{r.note}</div>
            </div>
            <div className="text-right font-mono text-[0.78rem] tabular-nums text-ink-soft">
              {r.unit}
            </div>
            <div
              className={`text-right font-mono text-[0.86rem] font-semibold tabular-nums ${
                r.pick ? "text-blue-700" : "text-ink"
              }`}
            >
              {r.landed}
            </div>
          </div>
        ))}
      </div>

      {/* recommendation footer */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-5">
        <div className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-orange-50 text-orange-600">
            <Spark className="h-4 w-4" />
          </span>
          <div className="text-[0.72rem] leading-tight text-ink-soft">
            Lowest sticker price was{" "}
            <span className="font-semibold text-red-600">out of spec</span>.
            <br className="hidden sm:block" /> Recommended supplier is compliant
            and reliable.
          </div>
        </div>
        <div className="rounded-md border border-orange-100 bg-orange-50 px-3 py-1.5 text-right">
          <div className="text-[0.55rem] font-semibold uppercase tracking-[0.06em] text-orange-700">
            Avoided rework
          </div>
          <div className="font-mono text-[0.9rem] font-semibold tabular-nums text-orange-700">
            ₹1,18,500
          </div>
        </div>
      </div>
    </AppFrame>
  );
}

/* ============================================================
   SECTION 1 — Messy quotations become structured data
   ============================================================ */
export function ExtractionPanel() {
  const sources = [
    { kind: "WhatsApp", txt: "“Angle 50x50x6 @ 52.6/kg, 12 ton, del 1wk”" },
    { kind: "PDF", txt: "Quotation_ShaktiSteels_Rev2.pdf" },
    { kind: "Excel", txt: "rate_list_dec.xlsx · Sheet 2" },
  ];
  const fields = [
    { k: "Material", v: "MS Angle", c: "match" as const },
    { k: "Section", v: "50 × 50 × 6 mm", c: "match" as const },
    { k: "Grade", v: "IS 2062 E250", c: "match" as const },
    { k: "Quantity", v: "12.0 MT", c: "match" as const },
    { k: "Unit rate", v: "₹52.60 / kg", c: "match" as const },
    { k: "GST", v: "18%, not stated", c: "prob" as const },
  ];
  return (
    <AppFrame tab="Ingest" meta="3 sources · 1 line item">
      <div className="grid gap-0 sm:grid-cols-[0.92fr_1.08fr]">
        {/* raw inputs */}
        <div className="space-y-2.5 border-b border-app-line p-4 sm:border-b-0 sm:border-r">
          <div className="text-[0.58rem] font-semibold uppercase tracking-[0.06em] text-app-muted">
            Raw inputs
          </div>
          {sources.map((s) => (
            <div
              key={s.kind}
              className="rounded-md border border-app-line bg-app-soft px-3 py-2.5"
            >
              <div className="mb-1 flex items-center gap-1.5">
                <span className="rounded-[4px] bg-ink px-1.5 py-[2px] text-[0.52rem] font-bold uppercase tracking-[0.05em] text-white">
                  {s.kind}
                </span>
              </div>
              <div className="font-mono text-[0.66rem] leading-snug text-ink-soft">
                {s.txt}
              </div>
            </div>
          ))}
        </div>
        {/* extracted */}
        <div className="p-4">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[0.58rem] font-semibold uppercase tracking-[0.06em] text-app-muted">
              Structured record
            </span>
            <span className="inline-flex items-center gap-1 text-[0.6rem] font-semibold text-blue-700">
              <Source className="h-3 w-3" /> traced to source
            </span>
          </div>
          <div className="divide-y divide-app-line rounded-md border border-app-line">
            {fields.map((f) => (
              <div
                key={f.k}
                className="flex items-center justify-between gap-3 px-3 py-[9px]"
              >
                <span className="text-[0.68rem] text-app-muted">{f.k}</span>
                <span className="flex items-center gap-2">
                  <span className="font-mono text-[0.72rem] font-medium tabular-nums text-ink">
                    {f.v}
                  </span>
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      f.c === "match" ? "bg-blue-500" : "bg-orange-500"
                    }`}
                    aria-hidden
                  />
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppFrame>
  );
}

/* ============================================================
   SECTION 2 — Specifications validated against the RFQ
   ============================================================ */
export function SpecValidation() {
  const attrs = [
    { a: "Section size", req: "50 × 50 × 6 mm", got: "50 × 50 × 6 mm", ok: true },
    { a: "Grade", req: "IS 2062 E250", got: "IS 2062 E250", ok: true },
    { a: "Length", req: "6 m standard", got: "6 m standard", ok: true },
    { a: "Tolerance", req: "IS 1852", got: "IS 1852", ok: true },
    { a: "Finish", req: "Black", got: "Galvanised", ok: false },
  ];
  return (
    <AppFrame tab="Specification" meta="Ganpati Traders">
      <div className="p-4 sm:p-5">
        <div className="grid grid-cols-[1.1fr_1fr_1fr_auto] gap-2 border-b border-app-line pb-2 text-[0.58rem] font-semibold uppercase tracking-[0.06em] text-app-muted">
          <span>Attribute</span>
          <span>Required</span>
          <span>Quoted</span>
          <span className="text-right">Status</span>
        </div>
        {attrs.map((r) => (
          <div
            key={r.a}
            className="grid grid-cols-[1.1fr_1fr_1fr_auto] items-center gap-2 border-b border-app-line/70 py-2.5 last:border-b-0"
          >
            <span className="text-[0.72rem] font-medium text-ink">{r.a}</span>
            <span className="font-mono text-[0.68rem] tabular-nums text-app-muted">
              {r.req}
            </span>
            <span
              className={`font-mono text-[0.68rem] tabular-nums ${
                r.ok ? "text-ink-soft" : "font-semibold text-red-600"
              }`}
            >
              {r.got}
            </span>
            <span className="flex justify-end">
              {r.ok ? (
                <Check className="h-4 w-4 text-blue-500" />
              ) : (
                <Alert className="h-4 w-4 text-red-500" />
              )}
            </span>
          </div>
        ))}
      </div>
      <div className="flex items-start gap-2.5 border-t border-red-500/20 bg-red-50 px-4 py-3 sm:px-5">
        <Alert className="mt-px h-4 w-4 shrink-0 text-red-500" />
        <div className="text-[0.72rem] leading-snug text-red-600">
          <span className="font-semibold">1 mismatch.</span>{" "}
          <span className="text-ink-soft">
            Galvanised finish was not requested and adds cost. Flagged before the
            quote enters comparison.
          </span>
        </div>
      </div>
    </AppFrame>
  );
}

/* ============================================================
   SECTION 3 — Landed costs compared, line by line
   ============================================================ */
export function LandedCostBreakdown() {
  const rows = [
    { k: "Base value · 12 MT", a: "₹6,31,200" },
    { k: "GST @ 18%", a: "₹1,13,616" },
    { k: "Freight to Pune", a: "₹9,500" },
    { k: "Loading & handling", a: "₹4,200" },
    { k: "Less: early-payment", a: "−₹16,416" },
  ];
  const bars = [
    { n: "Ganpati", v: 98, t: "₹7,27,668", flag: true },
    { n: "Shakti", v: 100, t: "₹7,42,100", pick: true },
    { n: "Prime", v: 101, t: "₹7,48,904" },
  ];
  return (
    <AppFrame tab="Landed cost" meta="Shakti Steels">
      <div className="grid gap-0 sm:grid-cols-[1.05fr_0.95fr]">
        <div className="border-b border-app-line p-4 sm:border-b-0 sm:border-r sm:p-5">
          <div className="mb-2 text-[0.58rem] font-semibold uppercase tracking-[0.06em] text-app-muted">
            Cost build-up
          </div>
          <div className="divide-y divide-app-line">
            {rows.map((r) => (
              <div
                key={r.k}
                className="flex items-center justify-between py-[9px]"
              >
                <span className="text-[0.7rem] text-ink-soft">{r.k}</span>
                <span className="font-mono text-[0.74rem] tabular-nums text-ink">
                  {r.a}
                </span>
              </div>
            ))}
            <div className="flex items-center justify-between pt-2.5">
              <span className="text-[0.72rem] font-semibold text-ink">
                Landed cost
              </span>
              <span className="font-mono text-[0.92rem] font-semibold tabular-nums text-blue-700">
                ₹7,42,100
              </span>
            </div>
          </div>
        </div>
        <div className="p-4 sm:p-5">
          <div className="mb-3 text-[0.58rem] font-semibold uppercase tracking-[0.06em] text-app-muted">
            All quotes · delivered
          </div>
          <div className="space-y-3.5">
            {bars.map((b) => (
              <div key={b.n}>
                <div className="mb-1 flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-[0.7rem] font-medium text-ink">
                    {b.n}
                    {b.flag && (
                      <Alert className="h-3 w-3 text-red-500" />
                    )}
                  </span>
                  <span className="font-mono text-[0.7rem] tabular-nums text-ink-soft">
                    {b.t}
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-app-soft">
                  <div
                    className={`h-full rounded-full ${
                      b.pick
                        ? "bg-blue-500"
                        : b.flag
                          ? "bg-red-500/70"
                          : "bg-app-line"
                    }`}
                    style={{ width: `${Math.min(b.v, 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 rounded-md border border-app-line bg-app-soft px-3 py-2 text-[0.66rem] leading-snug text-ink-soft">
            Cheapest sticker price, Ganpati, is non-compliant. Of the compliant
            quotes, Shakti is lowest delivered.
          </div>
        </div>
      </div>
    </AppFrame>
  );
}

/* ============================================================
   SECTION 4 — Supplier performance evaluated
   ============================================================ */
export function SupplierPerformance() {
  const metrics = [
    { k: "On-time delivery", v: "97%", w: 97 },
    { k: "Spec acceptance", v: "99%", w: 99 },
    { k: "Price stability", v: "92%", w: 92 },
    { k: "Response time", v: "4h avg", w: 88 },
  ];
  const history = [
    { d: "Oct 2026", o: "PO-1904 · 8 MT", s: "On time" },
    { d: "Aug 2026", o: "PO-1771 · 15 MT", s: "On time" },
    { d: "Jun 2026", o: "PO-1620 · 6 MT", s: "2 days late" },
  ];
  const spark = [60, 72, 68, 80, 86, 83, 94, 97];
  return (
    <AppFrame tab="Supplier" meta="Shakti Steels · since 2023">
      <div className="grid gap-0 sm:grid-cols-[1fr_1fr]">
        <div className="border-b border-app-line p-4 sm:border-b-0 sm:border-r sm:p-5">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-[0.58rem] font-semibold uppercase tracking-[0.06em] text-app-muted">
              Reliability score
            </span>
            <span className="font-mono text-[0.78rem] font-semibold tabular-nums text-blue-700">
              A · 94
            </span>
          </div>
          <div className="space-y-2.5">
            {metrics.map((m) => (
              <div key={m.k}>
                <div className="mb-1 flex items-center justify-between">
                  <span className="text-[0.68rem] text-ink-soft">{m.k}</span>
                  <span className="font-mono text-[0.68rem] font-medium tabular-nums text-ink">
                    {m.v}
                  </span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-app-soft">
                  <div
                    className="h-full rounded-full bg-blue-500"
                    style={{ width: `${m.w}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="p-4 sm:p-5">
          {/* trend */}
          <div className="mb-3 flex items-center justify-between">
            <span className="text-[0.58rem] font-semibold uppercase tracking-[0.06em] text-app-muted">
              On-time trend
            </span>
            <span className="inline-flex items-center gap-1 text-[0.62rem] font-semibold text-blue-700">
              <Spark className="h-3 w-3" /> +14 pts
            </span>
          </div>
          <div className="flex h-12 items-end gap-1">
            {spark.map((v, i) => (
              <div
                key={i}
                className="flex-1 rounded-sm bg-blue-100"
                style={{ height: `${v}%` }}
              >
                <div
                  className="w-full rounded-sm bg-blue-500"
                  style={{ height: i === spark.length - 1 ? "100%" : "0%" }}
                />
              </div>
            ))}
          </div>
          <div className="mt-4 space-y-0 divide-y divide-app-line border-t border-app-line">
            {history.map((h) => (
              <div
                key={h.o}
                className="flex items-center justify-between py-2 text-[0.66rem]"
              >
                <span className="font-medium text-ink">{h.o}</span>
                <span className="flex items-center gap-2">
                  <span className="font-mono text-app-muted">{h.d}</span>
                  <span
                    className={`inline-flex items-center gap-1 ${
                      h.s === "On time" ? "text-blue-700" : "text-orange-700"
                    }`}
                  >
                    <Clock className="h-3 w-3" />
                    {h.s}
                  </span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppFrame>
  );
}

/* ============================================================
   SECTION 5 — Recommendation becomes a defensible decision
   ============================================================ */
export function DecisionReport() {
  const trail = [
    { t: "Quotes ingested", d: "3 sources · auto-structured" },
    { t: "Specs validated", d: "1 mismatch flagged (Ganpati)" },
    { t: "Landed costs compared", d: "freight, GST, terms normalised" },
    { t: "Supplier scored", d: "Shakti · reliability 94 / A" },
    { t: "Recommendation signed", d: "approved by R. Mehta" },
  ];
  return (
    <AppFrame tab="Decision record" meta="RFQ-2048">
      <div className="grid gap-0 sm:grid-cols-[1.05fr_0.95fr]">
        <div className="border-b border-app-line p-4 sm:border-b-0 sm:border-r sm:p-5">
          <div className="text-[0.58rem] font-semibold uppercase tracking-[0.06em] text-app-muted">
            Recommendation
          </div>
          <div className="mt-2 text-[1.05rem] font-semibold tracking-[-0.01em] text-ink">
            Award to Shakti Steels
          </div>
          <div className="mt-1 text-[0.72rem] leading-snug text-ink-soft">
            Compliant to spec, lowest compliant landed cost, strongest delivery
            record of the three.
          </div>
          <div className="mt-3 grid grid-cols-3 gap-3 rounded-md border border-app-line bg-app-soft p-3">
            <Stat label="Landed" value="₹7.42L" accent />
            <Stat label="Lead time" value="7 days" />
            <Stat label="Reliability" value="94 / A" />
          </div>
          <div className="mt-3 inline-flex items-center gap-1.5 rounded-sm bg-blue-50 px-2.5 py-1.5 text-[0.64rem] font-semibold text-blue-700">
            <Check className="h-3.5 w-3.5" /> Full audit trail attached
          </div>
        </div>
        {/* audit trail */}
        <div className="p-4 sm:p-5">
          <div className="mb-3 text-[0.58rem] font-semibold uppercase tracking-[0.06em] text-app-muted">
            Audit trail
          </div>
          <ol className="relative space-y-3.5 pl-5">
            <span
              className="absolute left-[5px] top-1 bottom-1 w-px bg-app-line"
              aria-hidden
            />
            {trail.map((s, i) => (
              <li key={s.t} className="relative">
                <span
                  className={`absolute -left-5 top-[3px] h-[11px] w-[11px] rounded-full border-2 ${
                    i === trail.length - 1
                      ? "border-blue-500 bg-blue-500"
                      : "border-blue-200 bg-app-bg"
                  }`}
                  aria-hidden
                />
                <div className="text-[0.72rem] font-semibold text-ink">
                  {s.t}
                </div>
                <div className="text-[0.64rem] text-app-muted">{s.d}</div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </AppFrame>
  );
}

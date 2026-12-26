import { Chip } from "./Chip";
import {
  Grid,
  Doc,
  Lines,
  Scale,
  User,
  Report,
  Check,
  Source,
} from "./icons";

/* ---------- shared browser chrome ---------- */
export function BrowserFrame({
  url,
  children,
  className = "",
}: {
  url: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border border-line bg-white shadow-float ${className}`}
    >
      <div className="flex items-center gap-3 border-b border-app-line bg-[#FCFDFD] px-4 py-3">
        <div className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-[#E2E6E4]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#E2E6E4]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#E2E6E4]" />
        </div>
        <div className="mx-auto max-w-[340px] flex-1 rounded-md bg-[#F1F4F3] px-3 py-1.5 text-center font-mono text-[0.72rem] text-app-muted">
          {url}
        </div>
      </div>
      {children}
    </div>
  );
}

function MiniLogo() {
  return (
    <span className="flex items-center gap-2 font-extrabold tracking-[-0.03em]">
      <span className="flex h-[22px] w-[22px] items-center justify-center rounded-md bg-accent-600">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M8 5v14" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M17 5 9.5 11.8 17 19" stroke="#A7D8C6" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      Kria
    </span>
  );
}

const navItems = [
  { icon: Grid, label: "Dashboard" },
  { icon: Doc, label: "RFQs" },
  { icon: Lines, label: "Quotations" },
  { icon: Scale, label: "Comparisons", active: true },
  { icon: User, label: "Suppliers" },
  { icon: Report, label: "Reports" },
];

/* ---------- 1. Comparison workspace (hero) ---------- */
export function ComparisonWorkspace() {
  return (
    <BrowserFrame url="app.trykria.com / rfq-2048 / compare">
      <div className="grid grid-cols-1 md:grid-cols-[208px_1fr]">
        {/* sidebar */}
        <aside className="hidden flex-col gap-0.5 border-r border-app-line bg-[#FCFDFD] p-3 md:flex">
          <div className="px-2.5 pb-3 pt-1.5 text-[1.05rem]">
            <MiniLogo />
          </div>
          {navItems.map((n) => (
            <div
              key={n.label}
              className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-[0.9rem] ${
                n.active
                  ? "bg-accent-50 font-semibold text-accent-700"
                  : "font-medium text-app-muted"
              }`}
            >
              <n.icon className="h-[17px] w-[17px] shrink-0" />
              {n.label}
            </div>
          ))}
          <div className="mt-auto flex items-center gap-2.5 border-t border-app-line px-2 pt-3">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-accent-600 to-[#16A34A] text-[0.7rem] font-bold text-white">
              VS
            </span>
            <div className="leading-tight">
              <div className="text-[0.82rem] font-semibold">Vishal S.</div>
              <div className="text-[0.74rem] text-app-muted">Kria Metals</div>
            </div>
          </div>
        </aside>

        {/* main */}
        <div className="min-w-0 overflow-x-auto p-5">
          <div className="mb-4 flex items-start justify-between gap-4">
            <div>
              <h3 className="text-[1.05rem] font-bold tracking-[-0.02em]">
                RFQ-2048 · Hex bolts &amp; fasteners
              </h3>
              <p className="mt-0.5 text-[0.8rem] text-app-muted">
                6 line items · 3 quotations · updated 2h ago
              </p>
            </div>
            <span className="shrink-0 rounded-full bg-accent-600 px-3.5 py-2 text-[0.8rem] font-semibold text-white">
              Generate report
            </span>
          </div>

          <table className="w-full min-w-[520px] border-collapse text-[0.82rem]">
            <thead>
              <tr>
                <th className="border-b-[1.5px] border-[#E2E6E4]" />
                <th className="rounded-t-lg border-t-[3px] border-accent-600 bg-accent-50 px-3 pb-2.5 pt-3 text-right align-bottom">
                  <span className="mb-1.5 inline-block rounded bg-accent-600 px-1.5 py-0.5 text-[0.56rem] font-bold uppercase tracking-wide text-white">
                    Recommended
                  </span>
                  <div className="text-[0.92rem] font-bold">Sheetal Metals</div>
                  <div className="mt-1.5 flex justify-end">
                    <Chip kind="match" />
                  </div>
                </th>
                <th className="border-b-[1.5px] border-[#E2E6E4] px-3 pb-2.5 align-bottom text-right">
                  <div className="text-[0.92rem] font-bold">Bharat Fasteners</div>
                  <div className="mt-1.5 flex justify-end">
                    <Chip kind="prob" />
                  </div>
                </th>
                <th className="border-b-[1.5px] border-[#E2E6E4] px-3 pb-2.5 align-bottom text-right">
                  <div className="text-[0.92rem] font-bold">Ravi Steels</div>
                  <div className="mt-1.5 flex justify-end">
                    <Chip kind="inc" />
                  </div>
                </th>
              </tr>
            </thead>
            <tbody className="font-mono tnum">
              {[
                ["Unit price", "₹58.20", "₹57.10", "₹61.00"],
                ["Quantity", "4,000", "4,000", "4,000"],
                ["Discount", "4%", "2%", "—"],
                ["GST (18%)", "₹41,904", "₹41,328", "₹43,920"],
                ["Freight", "₹3,200", "₹6,500", "₹2,900"],
              ].map((r) => (
                <tr key={r[0]}>
                  <td className="whitespace-nowrap border-b border-app-line px-3 py-2.5 text-left font-sans font-medium text-app-muted">
                    {r[0]}
                  </td>
                  <td className="border-b border-app-line bg-accent-50 px-3 py-2.5 text-right">{r[1]}</td>
                  <td className="border-b border-app-line px-3 py-2.5 text-right">{r[2]}</td>
                  <td className="border-b border-app-line px-3 py-2.5 text-right text-app-muted">{r[3]}</td>
                </tr>
              ))}
              <tr>
                <td className="whitespace-nowrap px-3 py-3 text-left font-sans font-semibold">Landed cost</td>
                <td className="bg-accent-50 px-3 py-3 text-right text-[1rem] font-bold">₹2,41,900</td>
                <td className="px-3 py-3 text-right text-[1rem] font-bold">₹2,38,400</td>
                <td className="px-3 py-3 text-right text-[1rem] font-bold text-app-muted">—</td>
              </tr>
              {[
                ["Delivery", "7 days", "15 days", "5 days"],
                ["Payment", "30d credit", "Advance", "15d credit"],
              ].map((r) => (
                <tr key={r[0]}>
                  <td className="whitespace-nowrap border-t border-app-line px-3 py-2.5 text-left font-sans font-medium text-app-muted">
                    {r[0]}
                  </td>
                  <td className="border-t border-app-line bg-accent-50 px-3 py-2.5 text-right">{r[1]}</td>
                  <td className="border-t border-app-line px-3 py-2.5 text-right">{r[2]}</td>
                  <td className="border-t border-app-line px-3 py-2.5 text-right text-app-muted">{r[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="mt-4 flex items-center gap-3.5 rounded-xl border border-accent-100 bg-accent-50 p-4">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent-600">
              <Check className="h-[18px] w-[18px] text-white" strokeWidth={2.3} />
            </span>
            <p className="text-[0.86rem] leading-snug">
              <b className="text-accent-700">Sheetal Metals</b> is spec-exact and
              the lowest comparable landed cost. Ravi Steels is cheaper per unit
              but the grade does not match.
            </p>
            <div className="ml-auto shrink-0 text-right">
              <div className="font-mono text-[1.05rem] font-bold">₹18,400</div>
              <div className="text-[0.68rem] text-app-muted">saved vs. list</div>
            </div>
          </div>
        </div>
      </div>
    </BrowserFrame>
  );
}

/* ---------- 2. Quotation verification ---------- */
export function QuotationVerification() {
  return (
    <BrowserFrame url="app.trykria.com / quotations / verify">
      <div className="grid grid-cols-1 gap-0 sm:grid-cols-2">
        {/* source document */}
        <div className="border-b border-app-line bg-app-soft p-5 sm:border-b-0 sm:border-r">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-[0.72rem] font-semibold uppercase tracking-wide text-app-muted">
              Source quotation
            </span>
            <span className="rounded bg-white px-2 py-0.5 font-mono text-[0.68rem] text-app-muted">
              sheetal.pdf
            </span>
          </div>
          <div className="rounded-lg border border-app-line bg-white p-4 shadow-sm">
            <div className="text-[0.82rem] font-bold">Sheetal Metals Pvt Ltd</div>
            <div className="mt-0.5 font-mono text-[0.66rem] text-app-muted">
              GSTIN 27ABCDE1234F1Z5 · Pune
            </div>
            <div className="my-3 h-px bg-app-line" />
            {[
              ["Hex Bolt M12×50 8.8", "4,000"],
              ["Rate", "₹58.20"],
              ["Discount", "4%"],
              ["GST 18%", "₹41,904"],
            ].map(([a, b], i) => (
              <div
                key={a}
                className={`flex items-center justify-between py-1.5 text-[0.76rem] ${
                  i === 2 ? "rounded bg-status-prob-bg px-1.5" : ""
                }`}
              >
                <span className="text-ink-soft">{a}</span>
                <span className="font-mono">{b}</span>
              </div>
            ))}
          </div>
        </div>
        {/* extracted fields */}
        <div className="p-5">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-[0.72rem] font-semibold uppercase tracking-wide text-app-muted">
              Extracted &amp; checked
            </span>
            <span className="inline-flex items-center gap-1 text-[0.72rem] font-semibold text-status-match">
              <Source className="h-3.5 w-3.5" /> traced
            </span>
          </div>
          <div className="space-y-2.5">
            {[
              { k: "Unit price", v: "₹58.20", c: "99%", ok: true },
              { k: "Quantity", v: "4,000 pcs", c: "99%", ok: true },
              { k: "GST", v: "18% · ₹41,904", c: "97%", ok: true },
              { k: "Discount", v: "4%", c: "71%", ok: false },
            ].map((f) => (
              <div
                key={f.k}
                className="flex items-center justify-between rounded-lg border border-app-line px-3 py-2.5"
              >
                <div>
                  <div className="text-[0.68rem] text-app-muted">{f.k}</div>
                  <div className="font-mono text-[0.84rem] font-medium">{f.v}</div>
                </div>
                <span
                  className={`rounded-full px-2 py-1 text-[0.64rem] font-bold ${
                    f.ok
                      ? "bg-status-match-bg text-status-match"
                      : "bg-status-prob-bg text-status-prob"
                  }`}
                >
                  {f.ok ? f.c : `review · ${f.c}`}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-center gap-2 rounded-lg bg-accent-50 px-3 py-2.5 text-[0.78rem] text-accent-700">
            <Check className="h-4 w-4" strokeWidth={2.4} /> 3 of 4 fields auto-confirmed
          </div>
        </div>
      </div>
    </BrowserFrame>
  );
}

/* ---------- 3. Supplier scorecard ---------- */
export function SupplierScorecard() {
  const metrics = [
    { k: "On-time delivery", v: 94 },
    { k: "Quality pass rate", v: 98 },
    { k: "Quoted vs. actual", v: 88, note: "+2% avg" },
    { k: "Response time", v: 82, note: "1.2 days" },
  ];
  return (
    <div className="rounded-2xl border border-line bg-white p-6 shadow-float">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-[1.05rem] font-bold tracking-[-0.02em]">Sheetal Metals</div>
          <div className="mt-0.5 font-mono text-[0.72rem] text-app-muted">
            48 orders · last 18 months
          </div>
        </div>
        <span className="rounded-lg bg-status-match-bg px-2.5 py-1.5 text-[0.76rem] font-bold text-status-match">
          Reliable
        </span>
      </div>
      <div className="mt-5 space-y-3.5">
        {metrics.map((m) => (
          <div key={m.k}>
            <div className="mb-1.5 flex items-center justify-between text-[0.78rem]">
              <span className="text-ink-soft">{m.k}</span>
              <span className="font-mono font-medium">{m.note ?? `${m.v}%`}</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-app-soft">
              <div
                className="h-full rounded-full bg-accent-500"
                style={{ width: `${m.v}%` }}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-5 flex items-center gap-2 border-t border-app-line pt-4 text-[0.74rem] text-app-muted">
        <Source className="h-3.5 w-3.5" /> Every score links to the orders behind it
      </div>
    </div>
  );
}

/* ---------- 4. Purchase Intelligence Report ---------- */
export function PurchaseReport() {
  return (
    <div className="mx-auto max-w-[560px] rounded-2xl border border-line bg-white p-6 shadow-float sm:p-8">
      <div className="flex items-center justify-between border-b border-app-line pb-4">
        <div>
          <div className="text-[1.1rem] font-bold tracking-[-0.02em]">
            Purchase Intelligence Report
          </div>
          <div className="mt-0.5 font-mono text-[0.72rem] text-app-muted">
            RFQ-2048 · 27 Dec 2026
          </div>
        </div>
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-600">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path d="M8 5v14" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M17 5 9.5 11.8 17 19" stroke="#A7D8C6" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>

      <div className="mt-5 rounded-xl bg-accent-50 p-4">
        <div className="text-[0.66rem] font-bold uppercase tracking-wide text-accent-700">
          Recommendation
        </div>
        <p className="mt-1 text-[0.9rem] leading-snug">
          Award to <b>Sheetal Metals</b>. Spec-exact, best comparable landed cost,
          and reliable on delivery.
        </p>
      </div>

      <div className="mt-5 space-y-3">
        {[
          ["Landed cost", "₹2,41,900", "lowest comparable"],
          ["Specification", "Exact match", "IS 1364, grade 8.8"],
          ["Supplier", "Reliable", "94% on-time, 48 orders"],
        ].map(([k, v, note]) => (
          <div key={k} className="flex items-center justify-between border-b border-app-line pb-3">
            <span className="text-[0.82rem] text-ink-soft">{k}</span>
            <span className="text-right">
              <span className="font-mono text-[0.86rem] font-semibold">{v}</span>
              <span className="ml-2 text-[0.72rem] text-app-muted">{note}</span>
            </span>
          </div>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between">
        <span className="inline-flex items-center gap-2 text-[0.78rem] text-status-prob">
          <span className="h-1.5 w-1.5 rounded-full bg-status-prob" />1 flag: Ravi Steels grade mismatch
        </span>
        <span className="font-mono text-[0.72rem] text-app-muted">Approved · VS</span>
      </div>
    </div>
  );
}

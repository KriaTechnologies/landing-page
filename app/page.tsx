import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import { ReportMock } from "@/components/ReportMock";
import { StatusChip } from "@/components/StatusChip";
import {
  DocIcon,
  SpecIcon,
  PriceIcon,
  SupplierIcon,
  DecisionIcon,
  UploadIcon,
  CheckIcon,
  ScaleIcon,
  GavelIcon,
  SourceIcon,
  EyeIcon,
  UserCheckIcon,
  LockIcon,
  ArrowIcon,
  WhatsappIcon,
  GstIcon,
  RulerIcon,
} from "@/components/icons";

/* ---------- small presentational helpers ---------- */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-brand-700">
      <span className="h-px w-6 bg-brand-200" />
      {children}
    </div>
  );
}

function CTAButton({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost" | "light";
}) {
  const styles = {
    primary:
      "bg-ink text-paper hover:bg-brand-700 shadow-sm hover:shadow-md",
    ghost:
      "bg-transparent text-ink border border-line-strong hover:border-ink hover:bg-surface",
    light:
      "bg-paper text-ink hover:bg-white",
  }[variant];
  return (
    <a
      href={href}
      className={`group inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 ${styles}`}
    >
      {children}
    </a>
  );
}

/* ---------- data ---------- */

const layers = [
  {
    n: "01",
    icon: DocIcon,
    name: "Document Intelligence",
    purpose: "Convert quotations into structured, verifiable data",
    body: "Read supplier identity, line items, quantity, unit price, discounts, GST, freight, delivery and payment terms from PDF, Excel, images, email and manual entry — every field carrying its source, confidence and verification status.",
  },
  {
    n: "02",
    icon: SpecIcon,
    name: "Specification Intelligence",
    purpose: "Decide whether offers are genuinely comparable",
    body: "Normalise descriptions, grades, dimensions, units and pack sizes, then label each comparison exact, probable, incompatible or insufficient. Lookalike descriptions are never silently treated as equal.",
  },
  {
    n: "03",
    icon: PriceIcon,
    name: "Price Intelligence",
    purpose: "Explain the true cost of what you buy",
    body: "Compute landed cost with explicit, configurable rules for taxable value, discounts, taxes and freight — and compare against your own price history only after accounting for spec, unit and quantity differences.",
  },
  {
    n: "04",
    icon: SupplierIcon,
    name: "Supplier Intelligence",
    purpose: "Measure reliability from real outcomes",
    body: "Track on-time delivery, quoted-versus-actual price, quality and response time — always with sample size, recency and evidence. Missing data is never counted as poor performance.",
  },
  {
    n: "05",
    icon: DecisionIcon,
    name: "Decision Intelligence",
    purpose: "Bring the evidence together to decide",
    body: "Weigh specification fit, landed cost, delivery, terms, supplier history and risk into an explainable recommendation with trade-offs — never an unexplained score. An authorised person makes the final call.",
  },
];

const steps = [
  {
    icon: UploadIcon,
    title: "Collect quotations",
    body: "Forward PDFs, spreadsheets, photos and WhatsApp messages, or enter them by hand. Each quote is tied to the right supplier and RFQ.",
  },
  {
    icon: CheckIcon,
    title: "Verify the extraction",
    body: "See the source document beside every extracted value. Low-confidence or missing fields are flagged for a quick human check before anything moves on.",
  },
  {
    icon: ScaleIcon,
    title: "Compare like for like",
    body: "Landed cost, specification match, freight, tax, terms and delivery laid out side by side — with non-comparable offers clearly called out.",
  },
  {
    icon: GavelIcon,
    title: "Decide and issue a PO",
    body: "Record the rationale, capture approvals and generate a purchase order PDF — with an immutable audit trail behind the decision.",
  },
];

const principles = [
  {
    icon: SourceIcon,
    title: "Source traceability",
    body: "Every value links back to the exact quotation it came from. Nothing is a black box.",
  },
  {
    icon: EyeIcon,
    title: "Uncertainty stays visible",
    body: "Confidence, missing fields and match quality are shown with words and labels — never hidden behind colour alone.",
  },
  {
    icon: UserCheckIcon,
    title: "Human accountability",
    body: "Kria interprets, classifies and explains. It never approves a purchase or edits an approved record on its own.",
  },
  {
    icon: LockIcon,
    title: "Customer confidentiality",
    body: "Tenant-isolated data, private file storage and encryption. One customer's prices and suppliers are never exposed to another.",
  },
];

const inputs = [
  { icon: DocIcon, label: "PDF" },
  { icon: GstIcon, label: "Excel / CSV" },
  { icon: WhatsappIcon, label: "WhatsApp" },
  { icon: RulerIcon, label: "Scanned images" },
];

/* ---------- page ---------- */

export default function Page() {
  return (
    <>
      <Nav />
      <main id="top">
        {/* ============ HERO ============ */}
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0 grid-bg [mask-image:radial-gradient(900px_520px_at_72%_-8%,black,transparent)]" />
          <div className="pointer-events-none absolute -top-40 right-0 h-[520px] w-[520px] rounded-full bg-brand-100/50 blur-[120px]" />

          <div className="container-x relative grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:py-24">
            <div className="animate-fade-up">
              <div className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3 py-1 text-xs font-medium text-ink-soft">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
                Built for Indian manufacturing MSMEs
              </div>

              <h1 className="mt-5 text-balance text-[2.6rem] font-semibold leading-[1.04] tracking-[-0.02em] text-ink sm:text-6xl">
                The intelligence behind every purchase.
              </h1>

              <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-ink-soft">
                Kria turns messy supplier quotations — from PDF, Excel, email and
                WhatsApp — into verified, comparable, decision-ready
                intelligence. So you know what you&apos;re buying, what you should
                pay, and whom you can rely on.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <CTAButton href="#demo">
                  Book a demo
                  <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </CTAButton>
                <CTAButton href="#how" variant="ghost">
                  See how it works
                </CTAButton>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-muted">
                <span className="inline-flex items-center gap-1.5">
                  <CheckIcon className="h-4 w-4 text-brand-600" />
                  GST &amp; landed-cost aware
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckIcon className="h-4 w-4 text-brand-600" />
                  Source-traceable
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckIcon className="h-4 w-4 text-brand-600" />
                  Confidential by design
                </span>
              </div>
            </div>

            <div className="animate-fade-up [animation-delay:120ms]">
              <ReportMock />
            </div>
          </div>

          {/* input sources strip */}
          <div className="border-y border-line bg-surface/50">
            <div className="container-x flex flex-col items-center gap-4 py-5 sm:flex-row sm:justify-between">
              <span className="text-xs font-medium uppercase tracking-[0.14em] text-ink-muted">
                Reads the formats your suppliers actually send
              </span>
              <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
                {inputs.map((i) => (
                  <span
                    key={i.label}
                    className="inline-flex items-center gap-2 text-sm font-medium text-ink-soft"
                  >
                    <i.icon className="h-5 w-5 text-ink-muted" />
                    {i.label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ============ PROBLEM ============ */}
        <section className="container-x py-20 sm:py-28">
          <Reveal className="mx-auto max-w-3xl text-center">
            <Eyebrow>The problem</Eyebrow>
            <h2 className="mt-4 text-balance text-3xl font-semibold leading-tight tracking-[-0.02em] text-ink sm:text-[2.6rem]">
              Purchasing decisions worth lakhs are made in spreadsheets and
              WhatsApp.
            </h2>
            <p className="mt-5 text-pretty text-lg leading-relaxed text-ink-soft">
              Quotes arrive in a dozen formats with different units, grades and
              hidden charges. Comparing them by hand is slow, error-prone and
              impossible to audit later — so the cheapest-looking quote wins,
              not the genuinely best one.
            </p>
          </Reveal>

          <div className="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-3">
            {[
              {
                stat: "50%+",
                label: "less time targeted on quote comparison",
              },
              {
                stat: "95%",
                label: "accuracy goal on critical extracted fields",
              },
              {
                stat: "1",
                label: "traceable record behind every decision",
              },
            ].map((s, i) => (
              <Reveal
                key={s.label}
                delay={i * 90}
                className="rounded-2xl border border-line bg-surface p-6 text-center shadow-card"
              >
                <div className="tnum font-mono text-4xl font-semibold tracking-tight text-brand-700">
                  {s.stat}
                </div>
                <div className="mt-2 text-sm leading-snug text-ink-soft">
                  {s.label}
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mx-auto mt-4 max-w-4xl text-center text-xs text-ink-muted">
            Target outcomes from Kria&apos;s pilot hypotheses, measured with
            design-partner customers.
          </p>
        </section>

        {/* ============ FIVE LAYERS ============ */}
        <section id="intelligence" className="scroll-mt-20 bg-ink text-paper">
          <div className="container-x py-20 sm:py-28">
            <Reveal className="max-w-3xl">
              <div className="inline-flex items-center gap-2 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-brand-200">
                <span className="h-px w-6 bg-brand-500" />
                Five connected intelligence layers
              </div>
              <h2 className="mt-4 text-balance text-3xl font-semibold leading-tight tracking-[-0.02em] text-white sm:text-[2.6rem]">
                Not one clever trick. A workflow that reasons about the whole
                purchase.
              </h2>
              <p className="mt-5 text-pretty text-lg leading-relaxed text-paper/70">
                Each layer builds on the last — from raw document to defensible
                decision. Kria competes on the depth and explainability of the
                combined workflow, not on feature count.
              </p>
            </Reveal>

            <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
              {layers.map((l, i) => (
                <Reveal
                  key={l.name}
                  delay={(i % 3) * 80}
                  className="group flex flex-col bg-ink p-7 transition-colors hover:bg-[#15201C]"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-900/70 text-brand-100 ring-1 ring-inset ring-white/10">
                      <l.icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-xs text-paper/40">
                      {l.n}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-white">
                    {l.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-brand-200">
                    {l.purpose}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-paper/65">
                    {l.body}
                  </p>
                </Reveal>
              ))}
              {/* closing cell */}
              <div className="flex flex-col justify-center bg-gradient-to-br from-brand-700 to-brand-900 p-7">
                <div className="text-sm font-medium text-brand-100">
                  The signature output
                </div>
                <p className="mt-2 text-lg font-semibold leading-snug text-white">
                  One Purchase Intelligence Report for every RFQ.
                </p>
                <a
                  href="#report"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-white underline-offset-4 hover:underline"
                >
                  See the report
                  <ArrowIcon className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ============ HOW IT WORKS ============ */}
        <section id="how" className="scroll-mt-20">
          <div className="container-x py-20 sm:py-28">
            <Reveal className="max-w-3xl">
              <Eyebrow>How it works</Eyebrow>
              <h2 className="mt-4 text-balance text-3xl font-semibold leading-tight tracking-[-0.02em] text-ink sm:text-[2.6rem]">
                One clean path from a pile of quotes to a purchase order.
              </h2>
              <p className="mt-5 text-pretty text-lg leading-relaxed text-ink-soft">
                Kria fits the way purchase teams already work — email, Excel and
                WhatsApp — and adds the structure, checks and record-keeping
                that were missing.
              </p>
            </Reveal>

            <ol className="mt-14 grid gap-5 lg:grid-cols-4">
              {steps.map((s, i) => (
                <Reveal
                  key={s.title}
                  delay={i * 80}
                  as="li"
                  className="relative flex flex-col rounded-2xl border border-line bg-surface p-6 shadow-card"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-inset ring-brand-100">
                      <s.icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-sm font-semibold text-line-strong">
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 text-base font-semibold text-ink">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    {s.body}
                  </p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* ============ THE REPORT ============ */}
        <section id="report" className="scroll-mt-20 bg-surface/60">
          <div className="border-y border-line">
            <div className="container-x grid items-center gap-12 py-20 sm:py-28 lg:grid-cols-2 lg:gap-16">
              <Reveal>
                <Eyebrow>The Purchase Intelligence Report</Eyebrow>
                <h2 className="mt-4 text-balance text-3xl font-semibold leading-tight tracking-[-0.02em] text-ink sm:text-[2.6rem]">
                  Everything behind a decision, on a single page.
                </h2>
                <p className="mt-5 text-pretty text-lg leading-relaxed text-ink-soft">
                  For each RFQ, Kria assembles a quotation summary, specification
                  match status, landed-cost comparison, historical price context,
                  supplier performance, revision changes, risks and a clear
                  recommendation — with the decision and approval recorded.
                </p>

                <ul className="mt-7 space-y-3">
                  {[
                    "Comparable landed cost, not just quoted price",
                    "Match labels that refuse to fake equivalence",
                    "Every figure drillable to its source document",
                    "An immutable record of who decided, and why",
                  ].map((t) => (
                    <li key={t} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-700">
                        <CheckIcon className="h-3 w-3" strokeWidth={2.6} />
                      </span>
                      <span className="text-[0.95rem] text-ink-soft">{t}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap gap-2">
                  <StatusChip kind="match" />
                  <StatusChip kind="probable" />
                  <StatusChip kind="incompatible" />
                  <StatusChip kind="insufficient" />
                </div>
              </Reveal>

              <Reveal delay={120} className="lg:pl-4">
                <ReportMock />
              </Reveal>
            </div>
          </div>
        </section>

        {/* ============ WHY KRIA / PRINCIPLES ============ */}
        <section id="why" className="scroll-mt-20">
          <div className="container-x py-20 sm:py-28">
            <Reveal className="max-w-3xl">
              <Eyebrow>Why teams trust Kria</Eyebrow>
              <h2 className="mt-4 text-balance text-3xl font-semibold leading-tight tracking-[-0.02em] text-ink sm:text-[2.6rem]">
                Accuracy over automation. Always.
              </h2>
              <p className="mt-5 text-pretty text-lg leading-relaxed text-ink-soft">
                Kria is designed to be trusted with real purchasing money. That
                means explainable recommendations, verifiable sources and a human
                firmly in charge.
              </p>
            </Reveal>

            <div className="mt-14 grid gap-5 sm:grid-cols-2">
              {principles.map((p, i) => (
                <Reveal
                  key={p.title}
                  delay={(i % 2) * 90}
                  className="flex gap-4 rounded-2xl border border-line bg-surface p-6 shadow-card"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-inset ring-brand-100">
                    <p.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-ink">
                      {p.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                      {p.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* built for India band */}
            <Reveal className="mt-6 overflow-hidden rounded-2xl border border-line bg-gradient-to-br from-brand-50 to-surface p-7 sm:p-9">
              <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:items-center">
                <div>
                  <h3 className="text-xl font-semibold tracking-tight text-ink">
                    Built for how India actually buys
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                    GST, mixed units, credit terms and quotes that arrive as a
                    WhatsApp photo at 9&nbsp;pm. Kria is made for owner-managers
                    and purchase executives — and it works on the phone in your
                    pocket, not just the desktop in the office.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {[
                    { icon: GstIcon, label: "GST-native" },
                    { icon: RulerIcon, label: "Mixed units" },
                    { icon: WhatsappIcon, label: "WhatsApp quotes" },
                    { icon: PriceIcon, label: "Price history" },
                  ].map((f) => (
                    <div
                      key={f.label}
                      className="flex flex-col items-center gap-2 rounded-xl border border-line bg-surface/80 px-3 py-4 text-center"
                    >
                      <f.icon className="h-5 w-5 text-brand-700" />
                      <span className="text-xs font-medium text-ink-soft">
                        {f.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ============ CTA ============ */}
        <section id="demo" className="scroll-mt-20">
          <div className="container-x pb-24">
            <Reveal className="relative overflow-hidden rounded-3xl bg-ink px-6 py-16 text-center sm:px-12 sm:py-20">
              <div className="pointer-events-none absolute inset-0 grid-bg opacity-[0.5] [mask-image:radial-gradient(600px_300px_at_50%_0%,black,transparent)]" />
              <div className="pointer-events-none absolute -bottom-32 left-1/2 h-72 w-[640px] -translate-x-1/2 rounded-full bg-brand-700/40 blur-[120px]" />
              <div className="relative mx-auto max-w-2xl">
                <h2 className="text-balance text-3xl font-semibold leading-tight tracking-[-0.02em] text-white sm:text-5xl">
                  Know what you&apos;re buying.
                  <br className="hidden sm:block" /> Know what you should pay.
                </h2>
                <p className="mx-auto mt-5 max-w-xl text-pretty text-lg text-paper/70">
                  We&apos;re working with a small group of manufacturing MSMEs and
                  distributors as design partners. See Kria on your own
                  quotations.
                </p>
                <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <CTAButton href="mailto:hello@trykria.com?subject=Kria%20demo%20request" variant="light">
                    Book a demo
                    <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </CTAButton>
                  <a
                    href="mailto:hello@trykria.com?subject=Kria%20design%20partner"
                    className="text-sm font-semibold text-paper/80 underline-offset-4 hover:text-white hover:underline"
                  >
                    Become a design partner
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* ============ FOOTER ============ */}
      <footer className="border-t border-line bg-paper">
        <div className="container-x flex flex-col gap-8 py-12 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-xs">
            <div className="flex items-center gap-2">
              <svg width="22" height="22" viewBox="0 0 32 32" fill="none" aria-hidden>
                <rect width="32" height="32" rx="8" fill="#09573F" />
                <path d="M11 8v16" stroke="#FAFAF7" strokeWidth="2.2" strokeLinecap="round" />
                <path d="M21 8 12.5 15.8 21 24" stroke="#A6D6C1" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="text-lg font-semibold tracking-tight text-ink">Kria</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              Procurement intelligence for Indian manufacturing MSMEs and
              industrial distributors.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:gap-16">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
                Product
              </div>
              <ul className="mt-3 space-y-2 text-sm text-ink-soft">
                <li><a href="#intelligence" className="hover:text-ink">Intelligence layers</a></li>
                <li><a href="#how" className="hover:text-ink">How it works</a></li>
                <li><a href="#report" className="hover:text-ink">The report</a></li>
                <li><a href="#why" className="hover:text-ink">Why Kria</a></li>
              </ul>
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
                Company
              </div>
              <ul className="mt-3 space-y-2 text-sm text-ink-soft">
                <li><a href="#demo" className="hover:text-ink">Book a demo</a></li>
                <li><a href="mailto:hello@trykria.com" className="hover:text-ink">Contact</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="border-t border-line">
          <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-xs text-ink-muted sm:flex-row">
            <span>© {new Date().getFullYear()} Kria. All rights reserved.</span>
            <span>Accuracy over automation · Source traceability · Human accountability</span>
          </div>
        </div>
      </footer>
    </>
  );
}

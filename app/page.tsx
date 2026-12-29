import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import { Logo, ArrowRight } from "@/components/icons";
import {
  HeroComparison,
  ExtractionPanel,
  SpecValidation,
  LandedCostBreakdown,
  SupplierPerformance,
  DecisionReport,
} from "@/components/mocks";

const DEMO = "mailto:hello@trykria.com?subject=Kria%20demo";

/* ---- shared section heading with editorial numeral ---- */
function StepHead({
  n,
  title,
  body,
}: {
  n: string;
  title: string;
  body: string;
}) {
  return (
    <div>
      <div className="flex items-baseline gap-3">
        <span className="font-mono text-[0.95rem] font-semibold tabular-nums text-blue-500">
          {n}
        </span>
        <span className="h-px flex-1 translate-y-[-3px] bg-line" aria-hidden />
      </div>
      <h2 className="mt-4 text-balance text-[1.6rem] font-semibold leading-[1.12] tracking-[-0.02em] text-ink sm:text-[2rem]">
        {title}
      </h2>
      <p className="mt-3 max-w-prose text-pretty text-[1rem] leading-relaxed text-muted">
        {body}
      </p>
    </div>
  );
}

export default function Page() {
  return (
    <div id="top">
      <Nav />

      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden
          style={{
            background:
              "radial-gradient(62% 78% at 82% 6%, rgba(36,89,211,0.10) 0%, rgba(36,89,211,0) 58%), linear-gradient(180deg, #FAFAF7 0%, #F5F4EF 52%)",
          }}
        />
        <div className="container-x relative grid items-center gap-12 pb-16 pt-12 sm:pt-16 lg:grid-cols-[1fr_1.05fr] lg:gap-16 lg:pb-24 lg:pt-20">
          <Reveal>
            <h1 className="text-balance text-[2.5rem] font-semibold leading-[1.04] tracking-[-0.03em] text-ink sm:text-[3.4rem] lg:text-[3.75rem]">
              Every purchase,
              <br />
              backed by proof.
            </h1>
            <p className="mt-6 max-w-[34rem] text-pretty text-[1.1rem] leading-relaxed text-ink-soft">
              The lowest quote is rarely the real cost. Kria reads every
              supplier quotation, checks it against your specification, and shows
              you who to buy from and exactly why.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={DEMO}
                className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-6 py-3.5 text-[1rem] font-semibold text-white shadow-xs transition-colors hover:bg-blue-700"
              >
                Book a demo <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#how"
                className="inline-flex items-center gap-2 rounded-md border border-line-strong bg-paper px-6 py-3.5 text-[1rem] font-semibold text-ink transition-colors hover:border-ink/30"
              >
                See how it works
              </a>
            </div>
            <p className="mt-7 font-mono text-[0.72rem] uppercase tracking-[0.05em] text-muted">
              Reads PDF, Excel, WhatsApp and photos · Handles GST, freight and
              mixed units
            </p>
          </Reveal>

          <Reveal delay={120} className="lg:pl-4">
            <HeroComparison />
          </Reveal>
        </div>
      </section>

      {/* ============ NARRATIVE ============ */}
      <section id="how" className="border-t border-line bg-paper">
        <div className="container-x py-16 sm:py-24">
          {/* 01 — text left, mock right */}
          <Reveal className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <StepHead
              n="01"
              title="From a mess of quotes to one clean table."
              body="Suppliers send prices however they like, on letterheads, in spreadsheets, over WhatsApp. Kria pulls every line into a single structured record and keeps a link back to the original document."
            />
            <ExtractionPanel />
          </Reveal>

          {/* 02 — mock dominant, text as side rail */}
          <Reveal className="mt-24 grid items-center gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
            <div className="order-2 lg:order-1">
              <SpecValidation />
            </div>
            <div className="order-1 lg:order-2">
              <StepHead
                n="02"
                title="Checked against the spec you actually asked for."
                body="A cheaper grade or the wrong section size should never slip through. Kria compares each quote to your requirement and flags what does not match, before it reaches a decision."
              />
            </div>
          </Reveal>

          {/* 03 — centered heading, wide mock below */}
          <Reveal className="mt-24">
            <div className="mx-auto max-w-2xl text-center">
              <div className="flex items-center justify-center">
                <span className="font-mono text-[0.95rem] font-semibold tabular-nums text-blue-500">
                  03
                </span>
              </div>
              <h2 className="mt-3 text-balance text-[1.6rem] font-semibold leading-[1.12] tracking-[-0.02em] text-ink sm:text-[2rem]">
                The real price, once everything is added.
              </h2>
              <p className="mx-auto mt-3 max-w-prose text-pretty text-[1rem] leading-relaxed text-muted">
                GST, freight, handling and payment terms quietly change the
                ranking. Kria normalises every quote to its true landed cost, so
                the cheapest sticker price does not win by accident.
              </p>
            </div>
            <div className="mx-auto mt-10 max-w-3xl">
              <LandedCostBreakdown />
            </div>
          </Reveal>

          {/* 04 — mock left, text right */}
          <Reveal className="mt-24 grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="order-2 lg:order-1">
              <SupplierPerformance />
            </div>
            <div className="order-1 lg:order-2">
              <StepHead
                n="04"
                title="The supplier you can rely on, not just the cheap one."
                body="On-time delivery, spec acceptance and the history of past orders build a reliability score. Price is weighed against trust, the way an experienced buyer already does it in their head."
              />
            </div>
          </Reveal>

          {/* 05 — text left, mock right */}
          <Reveal className="mt-24 grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <StepHead
              n="05"
              title="A decision you can defend later."
              body="Every recommendation carries its reasoning and a complete audit trail. When someone asks why this supplier, the answer is already written down, ready for whoever signs the purchase order."
            />
            <DecisionReport />
          </Reveal>
        </div>
      </section>

      {/* ============ CLOSING CTA ============ */}
      <section id="demo" className="bg-ink">
        <div className="container-x py-20 sm:py-28">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-balance text-[2rem] font-semibold leading-[1.1] tracking-[-0.02em] text-paper sm:text-[2.6rem]">
              See it on your own quotations.
            </h2>
            <p className="mx-auto mt-4 max-w-prose text-pretty text-[1.05rem] leading-relaxed text-paper/70">
              Send us a handful of recent supplier quotes. We will show you the
              comparison Kria builds, with the spec checks and the landed cost,
              on your own numbers.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a
                href={DEMO}
                className="inline-flex items-center gap-2 rounded-md bg-blue-500 px-6 py-3.5 text-[1rem] font-semibold text-white transition-colors hover:bg-blue-600"
              >
                Book a demo <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={DEMO}
                className="inline-flex items-center gap-2 rounded-md border border-paper/25 px-6 py-3.5 text-[1rem] font-semibold text-paper transition-colors hover:bg-paper/10"
              >
                Talk to the team
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ============ FOOTER ============ */}
      <footer className="border-t border-line bg-paper">
        <div className="container-x flex flex-col gap-6 py-12 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Logo className="text-[1.2rem] text-ink" />
            <p className="mt-2 max-w-xs text-[0.85rem] leading-relaxed text-muted">
              Procurement intelligence for Indian manufacturing.
            </p>
          </div>
          <div className="flex flex-wrap gap-x-8 gap-y-3 text-[0.9rem] font-medium text-muted">
            <a href="#how" className="hover:text-ink">
              How it works
            </a>
            <a href={DEMO} className="hover:text-ink">
              Book a demo
            </a>
            <a href="mailto:hello@trykria.com" className="hover:text-ink">
              hello@trykria.com
            </a>
          </div>
        </div>
        <div className="border-t border-line/70">
          <div className="container-x flex flex-col gap-2 py-5 text-[0.78rem] text-muted sm:flex-row sm:items-center sm:justify-between">
            <span>© {new Date().getFullYear()} Kria. All rights reserved.</span>
            <span className="font-mono uppercase tracking-[0.05em]">
              Built in India
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}

import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import {
  ComparisonWorkspace,
  QuotationVerification,
  SupplierScorecard,
  PurchaseReport,
} from "@/components/mocks";
import { ArrowRight, Logo, Source } from "@/components/icons";

const DEMO = "mailto:hello@trykria.com?subject=Kria%20demo%20request";

function PrimaryCTA({
  href = DEMO,
  children,
  size = "md",
}: {
  href?: string;
  children: React.ReactNode;
  size?: "md" | "lg";
}) {
  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-accent-600 font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-accent-700 ${
        size === "lg" ? "px-7 py-4 text-[1.02rem]" : "px-5 py-3 text-[0.95rem]"
      }`}
    >
      {children}
    </a>
  );
}

const inputs = ["PDF", "Excel", "WhatsApp", "Email", "Scans"];

const layers = [
  ["Document", "Quotes become clean data."],
  ["Specification", "Only comparable offers."],
  ["Price", "The real landed cost."],
  ["Supplier", "Trust earned by record."],
  ["Decision", "A call you can defend."],
];

export default function Page() {
  return (
    <>
      <Nav />
      <main id="top">
        {/* ===== HERO ===== */}
        <section className="relative overflow-hidden">
          <div
            className="pointer-events-none absolute left-1/2 top-[320px] h-[520px] w-[min(1120px,94vw)] -translate-x-1/2 rounded-[40px]"
            style={{
              background:
                "radial-gradient(60% 75% at 50% 0, #D3E7DE, transparent 70%)",
              opacity: 0.7,
            }}
            aria-hidden
          />
          <div className="container-x relative pt-16 text-center sm:pt-24">
            <h1 className="mx-auto max-w-[15ch] text-balance text-[2.6rem] font-extrabold leading-[1.02] tracking-tightest sm:text-6xl lg:text-[4.6rem]">
              Every purchase, backed by proof.
            </h1>
            <p className="mx-auto mt-5 max-w-[40ch] text-pretty text-lg text-muted sm:text-xl">
              The right supplier, at the right price. Every&nbsp;time.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <PrimaryCTA size="lg" href="/try">Try it on a quote</PrimaryCTA>
              <a href={DEMO} className="inline-flex items-center gap-1.5 font-semibold text-ink">
                Book a demo <ArrowRight className="h-4 w-4" />
              </a>
            </div>
            <p className="mt-5 text-sm text-app-muted">
              Built for Indian manufacturing MSMEs
            </p>
          </div>

          <div id="product" className="container-x relative mt-14 scroll-mt-20 pb-6 sm:mt-20">
            <div className="animate-fade-up">
              <ComparisonWorkspace />
            </div>
          </div>
        </section>

        {/* ===== INPUTS STRIP ===== */}
        <section className="container-x py-10">
          <div className="flex flex-col items-center gap-5 sm:flex-row sm:justify-between">
            <p className="text-[0.95rem] font-medium text-muted">
              Reads the quotes your suppliers already send
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              {inputs.map((i) => (
                <span
                  key={i}
                  className="rounded-full border border-line bg-white px-3.5 py-1.5 text-sm font-medium text-ink-soft"
                >
                  {i}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ===== FEATURE 1: VERIFY ===== */}
        <section id="how" className="scroll-mt-20 border-t border-line/70 bg-white/50">
          <div className="container-x grid items-center gap-10 py-20 lg:grid-cols-2 lg:gap-16 lg:py-28">
            <Reveal>
              <h2 className="max-w-[16ch] text-balance text-3xl font-extrabold tracking-tightest sm:text-[2.6rem]">
                See every quote the same way.
              </h2>
              <p className="mt-4 max-w-[42ch] text-pretty text-lg leading-relaxed text-muted">
                Kria reads each quotation and checks the fields that matter. It
                confirms what it is sure of and flags the rest for a quick look,
                so nothing slips through.
              </p>
            </Reveal>
            <Reveal delay={120}>
              <QuotationVerification />
            </Reveal>
          </div>
        </section>

        {/* ===== FEATURE 2: SUPPLIER ===== */}
        <section className="border-t border-line/70">
          <div className="container-x grid items-center gap-10 py-20 lg:grid-cols-2 lg:gap-16 lg:py-28">
            <Reveal className="order-2 lg:order-1">
              <SupplierScorecard />
            </Reveal>
            <Reveal delay={120} className="order-1 lg:order-2">
              <h2 className="max-w-[16ch] text-balance text-3xl font-extrabold tracking-tightest sm:text-[2.6rem]">
                Know who actually delivers.
              </h2>
              <p className="mt-4 max-w-[42ch] text-pretty text-lg leading-relaxed text-muted">
                Every supplier carries a track record built from real orders, not
                promises. On-time, quality, and price, each one traceable to the
                orders behind it.
              </p>
            </Reveal>
          </div>
        </section>

        {/* ===== REPORT HIGHLIGHT ===== */}
        <section id="why" className="scroll-mt-20 border-t border-line/70 bg-white/50">
          <div className="container-x py-20 text-center lg:py-28">
            <Reveal>
              <h2 className="mx-auto max-w-[18ch] text-balance text-3xl font-extrabold tracking-tightest sm:text-[2.6rem]">
                One report behind every decision.
              </h2>
              <p className="mx-auto mt-4 max-w-[46ch] text-pretty text-lg leading-relaxed text-muted">
                The whole case for a purchase on a single page. Ready to approve,
                and kept for whenever anyone asks why.
              </p>
            </Reveal>
            <Reveal delay={120} className="mt-12">
              <PurchaseReport />
            </Reveal>
          </div>
        </section>

        {/* ===== FIVE LAYERS ===== */}
        <section className="border-t border-line/70">
          <div className="container-x py-20 lg:py-24">
            <Reveal>
              <h2 className="text-balance text-3xl font-extrabold tracking-tightest sm:text-[2.6rem]">
                Five layers. One clear call.
              </h2>
            </Reveal>
            <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-5">
              {layers.map(([name, line], i) => (
                <Reveal
                  key={name}
                  delay={(i % 5) * 70}
                  className="flex flex-col gap-3 bg-paper p-6"
                >
                  <span className="font-mono text-sm text-accent-600">
                    0{i + 1}
                  </span>
                  <div className="mt-2">
                    <div className="text-base font-bold">{name}</div>
                    <div className="mt-1 text-sm text-muted">{line}</div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ===== CTA ===== */}
        <section id="demo" className="scroll-mt-20 border-t border-line/70">
          <div className="container-x py-24">
            <Reveal className="relative overflow-hidden rounded-3xl bg-ink px-6 py-16 text-center sm:px-12 sm:py-20">
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-full"
                style={{
                  background:
                    "radial-gradient(60% 100% at 50% 0, rgba(14,134,99,.45), transparent 70%)",
                }}
                aria-hidden
              />
              <div className="relative mx-auto max-w-[36ch]">
                <h2 className="text-balance text-3xl font-extrabold tracking-tightest text-white sm:text-5xl">
                  See Kria on your own quotes.
                </h2>
                <p className="mx-auto mt-4 max-w-[40ch] text-pretty text-lg text-white/70">
                  Bring a recent RFQ. We will turn it into a decision you can
                  stand behind.
                </p>
                <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                  <a
                    href="/try"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 text-[1.02rem] font-semibold text-ink transition-transform hover:-translate-y-0.5"
                  >
                    Try it on a quote <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href={DEMO}
                    className="inline-flex items-center gap-2 rounded-full border border-white/30 px-7 py-4 text-[1.02rem] font-semibold text-white transition-colors hover:bg-white/10"
                  >
                    Book a demo
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* ===== FOOTER ===== */}
      <footer className="border-t border-line">
        <div className="container-x flex flex-col gap-8 py-12 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-xs">
            <Logo className="text-[1.2rem] text-ink" markSize={24} />
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Procurement intelligence for Indian manufacturing MSMEs and
              industrial distributors.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 text-xs text-app-muted">
              <Source className="h-3.5 w-3.5" /> Accuracy over automation
            </div>
          </div>
          <div className="grid grid-cols-2 gap-12 sm:gap-16">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wide text-app-muted">
                Product
              </div>
              <ul className="mt-3 space-y-2 text-sm text-ink-soft">
                <li><a href="#product" className="hover:text-ink">The product</a></li>
                <li><a href="#how" className="hover:text-ink">How it works</a></li>
                <li><a href="#why" className="hover:text-ink">The report</a></li>
              </ul>
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wide text-app-muted">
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
          <div className="container-x py-5 text-center text-xs text-app-muted sm:text-left">
            © {new Date().getFullYear()} Kria. trykria.com
          </div>
        </div>
      </footer>
    </>
  );
}

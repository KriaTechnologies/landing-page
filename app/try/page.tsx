import type { Metadata } from "next";
import Nav from "@/components/Nav";
import TryDemo from "@/components/TryDemo";
import { Logo } from "@/components/icons";

export const metadata: Metadata = {
  title: "Try it on a quote",
  description:
    "Upload or paste a supplier quotation and see Kria read it into verified line items — part, quantity, unit, price, GST and amount — flagging anything missing.",
};

export default function TryPage() {
  return (
    <>
      <Nav />
      <main id="top" className="min-h-screen">
        <section className="container-x pt-14 sm:pt-20">
          <div className="mx-auto max-w-narrow text-center">
            <h1 className="text-balance text-[2.1rem] font-extrabold leading-[1.05] tracking-tightest sm:text-5xl">
              See Kria read your quote.
            </h1>
            <p className="mx-auto mt-4 max-w-[46ch] text-pretty text-lg text-muted">
              Drop in a quotation or paste the text. Kria turns it into clean
              line items and flags anything worth a second look.
            </p>
          </div>
        </section>

        <section className="container-x py-10 sm:py-12">
          <TryDemo />
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="container-x flex flex-col gap-3 py-10 sm:flex-row sm:items-center sm:justify-between">
          <Logo className="text-[1.1rem] text-ink" markSize={22} />
          <p className="text-xs text-app-muted">
            © {new Date().getFullYear()} Kria. trykria.com
          </p>
        </div>
      </footer>
    </>
  );
}

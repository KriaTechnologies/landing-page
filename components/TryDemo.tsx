"use client";

import { useRef, useState } from "react";
import {
  BatchResult,
  LOW_CONFIDENCE,
  LineItem,
  QField,
  Quotation,
  looksLikeEnquiry,
  priceMissingCount,
} from "./qi";
import { ArrowRight, Source } from "./icons";

const ACCEPT = ".pdf,.png,.jpg,.jpeg,.tif,.tiff,.bmp,.webp,.heic,.docx,.xlsx,.xlsm,.xls,.csv,.tsv,.txt,.md,.eml";

const SAMPLE = `Ravi Steels, Pune  GSTIN 27ABCDE1234F1Z5
Quotation RS/2026/0412   Date: 12-03-2026   Payment: 30 days

MS Angle 50x50x6  - 2 MT  @ 61500/MT   GST 18%
MS Plate 10mm     - 1.5 MT @ 58000/MT   GST 18%
HR Coil 2mm       - 3 MT  @ 54000/MT   GST 18%
Freight extra. Validity 7 days.`;

type Mode = "upload" | "paste";

export default function TryDemo() {
  const [mode, setMode] = useState<Mode>("upload");
  const [files, setFiles] = useState<File[]>([]);
  const [text, setText] = useState("");
  const [dragging, setDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<BatchResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const canSubmit = mode === "upload" ? files.length > 0 : text.trim().length > 0;

  function addFiles(list: FileList | null) {
    if (!list) return;
    setFiles((prev) => [...prev, ...Array.from(list)].slice(0, 10));
  }

  async function run() {
    if (!canSubmit || loading) return;
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      let res: Response;
      if (mode === "upload") {
        const form = new FormData();
        files.forEach((f) => form.append("files", f));
        res = await fetch("/api/extract", { method: "POST", body: form });
      } else {
        res = await fetch("/api/extract", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ text, name: "pasted quotation" }),
        });
      }
      const data: BatchResult = await res.json();
      if (!res.ok) {
        setError(data?.error || "Something went wrong reading that quotation.");
      } else {
        setResult(data);
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-narrow">
      {/* Mode switch */}
      <div className="inline-flex rounded-full border border-line bg-white p-1 text-sm font-semibold">
        {(["upload", "paste"] as Mode[]).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            className={`rounded-full px-5 py-2 transition-colors ${
              mode === m ? "bg-ink text-white" : "text-muted hover:text-ink"
            }`}
          >
            {m === "upload" ? "Upload a file" : "Paste text"}
          </button>
        ))}
      </div>

      {/* Input */}
      <div className="mt-5">
        {mode === "upload" ? (
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragging(false);
              addFiles(e.dataTransfer.files);
            }}
            className={`rounded-2xl border-2 border-dashed p-8 text-center transition-colors ${
              dragging ? "border-accent-500 bg-accent-50" : "border-line bg-white"
            }`}
          >
            <input
              ref={inputRef}
              type="file"
              accept={ACCEPT}
              multiple
              className="hidden"
              onChange={(e) => addFiles(e.target.files)}
            />
            <p className="text-base font-semibold text-ink">
              Drop a quotation here
            </p>
            <p className="mt-1 text-sm text-muted">
              PDF, Excel, Word, CSV, images or scans. Up to 10 files.
            </p>
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="mt-4 inline-flex items-center rounded-full border border-line bg-paper px-5 py-2.5 text-sm font-semibold text-ink hover:border-line-strong"
            >
              Choose files
            </button>

            {files.length > 0 && (
              <ul className="mx-auto mt-5 flex max-w-md flex-col gap-2 text-left">
                {files.map((f, i) => (
                  <li
                    key={`${f.name}-${i}`}
                    className="flex items-center justify-between gap-3 rounded-lg border border-line bg-paper px-3 py-2 text-sm"
                  >
                    <span className="truncate text-ink-soft">{f.name}</span>
                    <button
                      type="button"
                      aria-label={`Remove ${f.name}`}
                      onClick={() => setFiles((p) => p.filter((_, j) => j !== i))}
                      className="shrink-0 text-muted hover:text-ink"
                    >
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ) : (
          <div>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={9}
              placeholder="Paste a WhatsApp message, email or quotation text..."
              className="w-full resize-y rounded-2xl border border-line bg-white px-4 py-3 font-mono text-sm leading-relaxed text-ink-soft placeholder:text-app-muted focus:border-accent-500"
            />
            <button
              type="button"
              onClick={() => setText(SAMPLE)}
              className="mt-2 text-sm font-semibold text-accent-600 hover:text-accent-700"
            >
              Use a sample
            </button>
          </div>
        )}
      </div>

      {/* Action */}
      <div className="mt-5 flex items-center gap-4">
        <button
          type="button"
          onClick={run}
          disabled={!canSubmit || loading}
          className="inline-flex items-center gap-2 rounded-full bg-accent-600 px-6 py-3 text-[0.95rem] font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-accent-700 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0"
        >
          {loading ? "Reading..." : "Extract the quote"}
          {!loading && <ArrowRight className="h-4 w-4" />}
        </button>
        <p className="text-xs text-app-muted">
          Nothing is stored. Files are read once and discarded.
        </p>
      </div>

      {error && (
        <div className="mt-6 rounded-xl border border-status-inc/40 bg-status-inc-bg px-4 py-3 text-sm text-status-inc">
          {error}
        </div>
      )}

      {result && <Results result={result} />}
    </div>
  );
}

/* ---------- Results ---------- */

function Results({ result }: { result: BatchResult }) {
  const { quotations, errors } = result;
  return (
    <div className="mt-10 flex flex-col gap-8">
      {quotations.map((q, i) => (
        <QuotationCard key={i} q={q} />
      ))}
      {errors?.length > 0 && (
        <div className="rounded-xl border border-status-inc/40 bg-status-inc-bg px-4 py-3 text-sm text-status-inc">
          {errors.map((e, i) => (
            <div key={i}>
              Could not read <strong>{e.source}</strong>: {e.error}
            </div>
          ))}
        </div>
      )}
      {quotations.length === 0 && !errors?.length && (
        <p className="text-sm text-muted">No quotations found in that input.</p>
      )}
    </div>
  );
}

function QuotationCard({ q }: { q: Quotation }) {
  const noPrices = looksLikeEnquiry(q);
  const missingPrices = priceMissingCount(q);

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-card">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-app-soft px-5 py-4">
        <div className="flex items-center gap-2 text-sm">
          <Source className="h-4 w-4 text-accent-600" />
          <span className="font-semibold text-ink">{q.source_document}</span>
          <span className="text-app-muted">· {q.source_type}</span>
        </div>
        <span className="rounded-full border border-line bg-white px-3 py-1 font-mono text-xs text-muted">
          {q.extractor}
        </span>
      </div>

      {/* Flags */}
      {(noPrices || missingPrices > 0 || q.missing_fields.length > 0 || q.notes.length > 0) && (
        <div className="flex flex-col gap-2 border-b border-line px-5 py-4">
          {noPrices && (
            <Flag tone="prob">
              Looks like an enquiry or BOM. No prices found on any line.
            </Flag>
          )}
          {!noPrices && missingPrices > 0 && (
            <Flag tone="inc">
              {missingPrices} line{missingPrices > 1 ? "s" : ""} missing a unit price.
            </Flag>
          )}
          {q.missing_fields.filter((f) => !f.includes("unit_price")).length > 0 && (
            <Flag tone="prob">
              To verify:{" "}
              {q.missing_fields
                .filter((f) => !f.includes("unit_price"))
                .map(prettyField)
                .join(", ")}
            </Flag>
          )}
          {q.notes.map((n, i) => (
            <Flag key={i} tone="prob">
              {n}
            </Flag>
          ))}
        </div>
      )}

      {/* Header fields */}
      <div className="grid grid-cols-2 gap-x-6 gap-y-3 px-5 py-4 sm:grid-cols-3">
        <HeaderField label="Supplier" f={q.supplier_name} />
        <HeaderField label="GSTIN" f={q.supplier_gstin} mono />
        <HeaderField label="Quote no." f={q.quotation_number} mono />
        <HeaderField label="Date" f={q.quotation_date} />
        <HeaderField label="Payment" f={q.payment_terms} />
        <HeaderField label="Delivery" f={q.delivery_terms} />
      </div>

      {/* Line items */}
      <div className="overflow-x-auto border-t border-line">
        <table className="w-full min-w-[640px] text-sm">
          <thead>
            <tr className="border-b border-line text-left text-xs uppercase tracking-wide text-app-muted">
              <th className="px-5 py-2.5 font-semibold">#</th>
              <th className="px-3 py-2.5 font-semibold">Description</th>
              <th className="px-3 py-2.5 font-semibold">Part no.</th>
              <th className="px-3 py-2.5 text-right font-semibold">Qty</th>
              <th className="px-3 py-2.5 font-semibold">Unit</th>
              <th className="px-3 py-2.5 text-right font-semibold">Unit price</th>
              <th className="px-3 py-2.5 text-right font-semibold">GST %</th>
              <th className="px-5 py-2.5 text-right font-semibold">Amount</th>
            </tr>
          </thead>
          <tbody>
            {q.line_items.map((li, i) => (
              <tr key={i} className="border-b border-line/60 last:border-0">
                <td className="px-5 py-2.5 font-mono text-xs text-app-muted">{i + 1}</td>
                <Cell f={li.description} />
                <Cell f={li.part_number} mono />
                <Cell f={li.quantity} align="right" mono />
                <Cell f={li.unit} />
                <Cell f={li.unit_price} align="right" mono />
                <Cell f={li.gst_rate} align="right" mono />
                <Cell f={li.amount} align="right" mono last />
              </tr>
            ))}
            {q.line_items.length === 0 && (
              <tr>
                <td colSpan={8} className="px-5 py-5 text-center text-muted">
                  No line items detected.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Flag({ tone, children }: { tone: "inc" | "prob" | "match"; children: React.ReactNode }) {
  const map = {
    inc: "border-status-inc/30 bg-status-inc-bg text-status-inc",
    prob: "border-status-prob/30 bg-status-prob-bg text-status-prob",
    match: "border-status-match/30 bg-status-match-bg text-status-match",
  } as const;
  return (
    <div className={`rounded-lg border px-3 py-2 text-sm ${map[tone]}`}>{children}</div>
  );
}

function HeaderField({ label, f, mono }: { label: string; f: QField; mono?: boolean }) {
  const missing = f.status === "missing";
  return (
    <div>
      <div className="text-xs uppercase tracking-wide text-app-muted">{label}</div>
      <div
        className={`mt-0.5 text-sm ${mono ? "font-mono" : ""} ${
          missing ? "text-status-inc" : "text-ink-soft"
        }`}
      >
        {missing ? "missing" : String(f.value)}
        {!missing && f.confidence < LOW_CONFIDENCE && <LowDot />}
      </div>
    </div>
  );
}

function Cell({
  f,
  align = "left",
  mono,
  last,
}: {
  f: QField;
  align?: "left" | "right";
  mono?: boolean;
  last?: boolean;
}) {
  const missing = f.status === "missing";
  return (
    <td
      className={`${last ? "px-5" : "px-3"} py-2.5 ${align === "right" ? "text-right" : ""} ${
        mono ? "font-mono" : ""
      } ${missing ? "text-status-inc" : "text-ink-soft"}`}
    >
      {missing ? "—" : String(f.value)}
      {!missing && f.confidence < LOW_CONFIDENCE && <LowDot />}
    </td>
  );
}

function LowDot() {
  return (
    <span
      title="Low confidence — worth a check"
      className="ml-1 inline-block h-1.5 w-1.5 translate-y-[-1px] rounded-full bg-status-prob align-middle"
    />
  );
}

function prettyField(f: string): string {
  return f
    .replace(/line_item\[(\d+)\]\./, "line $1 ")
    .replace(/_/g, " ");
}

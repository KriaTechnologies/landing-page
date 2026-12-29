// Shape of the JSON returned by the qi pipeline (qi/models.py -> to_dict()).

export type FieldStatus = "unverified" | "verified" | "corrected" | "missing";

export interface QField {
  value: string | number | null;
  raw: string | null;
  source: string | null;
  confidence: number;
  status: FieldStatus;
}

export interface LineItem {
  description: QField;
  part_number: QField;
  quantity: QField;
  unit: QField;
  unit_price: QField;
  discount: QField;
  gst_rate: QField;
  amount: QField;
}

export interface Quotation {
  source_document: string;
  source_type: string;
  extractor: string;
  supplier_name: QField;
  supplier_gstin: QField;
  quotation_number: QField;
  quotation_date: QField;
  validity: QField;
  payment_terms: QField;
  delivery_terms: QField;
  freight: QField;
  packaging: QField;
  currency: QField;
  line_items: LineItem[];
  missing_fields: string[];
  notes: string[];
}

export interface BatchResult {
  quotations: Quotation[];
  errors: { source: string; error: string }[];
  error?: string; // proxy-level failure
}

export const LOW_CONFIDENCE = 0.6;

// True when the document carries line items but none of them has a price —
// i.e. it reads like an enquiry / BOM rather than a priced quotation.
export function looksLikeEnquiry(q: Quotation): boolean {
  if (!q.line_items.length) return false;
  return q.line_items.every((li) => li.unit_price.status === "missing");
}

export function priceMissingCount(q: Quotation): number {
  return q.line_items.filter((li) => li.unit_price.status === "missing").length;
}

type Kind = "match" | "prob" | "inc";

const map: Record<Kind, { label: string; cls: string; dot: string }> = {
  match: {
    label: "Verified",
    cls: "bg-blue-50 text-blue-700 border-blue-100",
    dot: "bg-blue-500",
  },
  prob: {
    label: "Check spec",
    cls: "bg-orange-50 text-orange-700 border-orange-100",
    dot: "bg-orange-500",
  },
  inc: {
    label: "Mismatch",
    cls: "bg-red-50 text-red-600 border-red-500/20",
    dot: "bg-red-500",
  },
};

export function Chip({ kind, label }: { kind: Kind; label?: string }) {
  const s = map[kind];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-sm border px-2 py-[3px] text-[0.64rem] font-semibold uppercase leading-none tracking-[0.04em] ${s.cls}`}
    >
      <span className={`h-[5px] w-[5px] rounded-full ${s.dot}`} aria-hidden />
      {label ?? s.label}
    </span>
  );
}

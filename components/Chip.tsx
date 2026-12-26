type Kind = "match" | "prob" | "inc";

const map: Record<Kind, { label: string; cls: string; dot: string }> = {
  match: { label: "Exact match", cls: "bg-status-match-bg text-status-match", dot: "bg-status-match" },
  prob: { label: "Probable match", cls: "bg-status-prob-bg text-status-prob", dot: "bg-status-prob" },
  inc: { label: "Incompatible", cls: "bg-status-inc-bg text-status-inc", dot: "bg-status-inc" },
};

export function Chip({ kind, label }: { kind: Kind; label?: string }) {
  const s = map[kind];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.66rem] font-bold leading-none ${s.cls}`}
    >
      <span className={`h-[5px] w-[5px] rounded-full ${s.dot}`} aria-hidden />
      {label ?? s.label}
    </span>
  );
}

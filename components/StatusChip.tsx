type Kind = "match" | "probable" | "incompatible" | "insufficient";

const map: Record<Kind, { label: string; cls: string; dot: string }> = {
  match: {
    label: "Exact match",
    cls: "bg-status-match-bg text-status-match",
    dot: "bg-status-match",
  },
  probable: {
    label: "Probable match",
    cls: "bg-status-probable-bg text-status-probable",
    dot: "bg-status-probable",
  },
  incompatible: {
    label: "Incompatible",
    cls: "bg-status-incompatible-bg text-status-incompatible",
    dot: "bg-status-incompatible",
  },
  insufficient: {
    label: "Insufficient info",
    cls: "bg-status-insufficient-bg text-status-insufficient",
    dot: "bg-status-insufficient",
  },
};

export function StatusChip({
  kind,
  label,
  className = "",
}: {
  kind: Kind;
  label?: string;
  className?: string;
}) {
  const s = map[kind];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.68rem] font-semibold leading-none ${s.cls} ${className}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} aria-hidden />
      {label ?? s.label}
    </span>
  );
}

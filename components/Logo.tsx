export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg
        width="26"
        height="26"
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="32" height="32" rx="8" fill="#09573F" />
        {/* Stylised "K" formed from converging decision lines */}
        <path
          d="M11 8v16"
          stroke="#FAFAF7"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M21 8 12.5 15.8 21 24"
          stroke="#A6D6C1"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="21" cy="8" r="1.9" fill="#FAFAF7" />
      </svg>
      <span className="text-[1.15rem] font-semibold tracking-tight text-ink">
        Kria
      </span>
    </span>
  );
}

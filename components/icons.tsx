import type { SVGProps } from "react";

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  viewBox: "0 0 24 24",
};

export function Check(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...p}>
      <path d="m4.5 12.5 4.5 4.5L20 6" />
    </svg>
  );
}
export function ArrowRight(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...p}>
      <path d="M5 12h14m0 0-6-6m6 6-6 6" />
    </svg>
  );
}
export function Alert(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...p}>
      <path d="M12 4 2.8 20h18.4z" />
      <path d="M12 10v4.5M12 17.4v.1" />
    </svg>
  );
}
export function Flow(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...p}>
      <rect x="3" y="4" width="7" height="5" rx="1" />
      <rect x="14" y="15" width="7" height="5" rx="1" />
      <path d="M6.5 9v4a2 2 0 0 0 2 2H14" />
    </svg>
  );
}
export function Spark(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...p}>
      <path d="M3 16l4-5 3 3 4-7 3 4 4-6" />
    </svg>
  );
}
export function Source(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...p}>
      <path d="M10 13a3.5 3.5 0 0 0 5 .2l2-2a3.5 3.5 0 0 0-5-5l-1 1" />
      <path d="M14 11a3.5 3.5 0 0 0-5-.2l-2 2a3.5 3.5 0 0 0 5 5l1-1" />
    </svg>
  );
}
export function Clock(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...p}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </svg>
  );
}
export function Grid(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...p}>
      <rect x="4" y="4" width="7" height="7" rx="1.2" />
      <rect x="13" y="4" width="7" height="7" rx="1.2" />
      <rect x="4" y="13" width="7" height="7" rx="1.2" />
      <rect x="13" y="13" width="7" height="7" rx="1.2" />
    </svg>
  );
}
export function Doc(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...p}>
      <path d="M6 3.5h8L18 8v12.5H6z" />
      <path d="M14 3.5V8h4" />
    </svg>
  );
}
export function Scale(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...p}>
      <path d="M12 4v16M5 20h14" />
      <path d="M6 8 3.5 13h5zM18 8l-2.5 5h5z" />
    </svg>
  );
}
export function User(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...p}>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3.5 19a5.5 5.5 0 0 1 11 0" />
    </svg>
  );
}
export function Report(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...p}>
      <path d="M5 4h14v16H5z" />
      <path d="M8 9h8M8 13h8M8 17h5" />
    </svg>
  );
}
export function Lines(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...p}>
      <path d="M4 6h16M4 12h16M4 18h10" />
    </svg>
  );
}

export function Logo({
  className = "",
  markSize = 26,
}: {
  className?: string;
  markSize?: number;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 font-bold tracking-[-0.02em] ${className}`}
    >
      <span
        className="flex items-center justify-center rounded-md bg-blue-500"
        style={{ width: markSize, height: markSize }}
      >
        <svg
          width={markSize * 0.58}
          height={markSize * 0.58}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden
        >
          <path d="M8 5v14" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
          <path
            d="M17 5 9.5 11.8 17 19"
            stroke="#A9C1F2"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      Kria
    </span>
  );
}

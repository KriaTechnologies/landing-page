import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function DocIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      <path d="M6 3.5h7L18 8v12.5H6z" />
      <path d="M13 3.5V8h5" />
      <path d="M8.5 12.5h7M8.5 15.5h7M8.5 18h4" />
    </svg>
  );
}

export function SpecIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      <path d="M4 7.5h7M4 12h7M4 16.5h4" />
      <circle cx="17" cy="9" r="3.2" />
      <path d="M19.3 11.3 21 13" />
    </svg>
  );
}

export function PriceIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      <path d="M4 19V5M4 19h16" />
      <path d="M8 15l3.2-3.4 2.6 2.1L20 7" />
    </svg>
  );
}

export function SupplierIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      <path d="M12 3.5 5 6.2v4.6c0 4 3 7.3 7 9.2 4-1.9 7-5.2 7-9.2V6.2z" />
      <path d="M9 11.8l2.1 2.1L15 9.5" />
    </svg>
  );
}

export function DecisionIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      <path d="M12 3.5v4.2" />
      <circle cx="12" cy="10" r="2.3" />
      <path d="M12 12.3V15m0 0-4 5m4-5 4 5" />
      <path d="M5 8.5 9.7 10M19 8.5 14.3 10" />
    </svg>
  );
}

export function UploadIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      <path d="M12 15V4.5m0 0L8 8.5m4-4 4 4" />
      <path d="M4.5 15v3a1.5 1.5 0 0 0 1.5 1.5h12a1.5 1.5 0 0 0 1.5-1.5v-3" />
    </svg>
  );
}

export function CheckIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      <path d="m4.5 12.5 4.5 4.5L20 6" />
    </svg>
  );
}

export function ScaleIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      <path d="M12 3.5v17M5 20h14" />
      <path d="M6 7h12M6 7 3.5 12.5h5zM18 7l-2.5 5.5h5z" />
      <path d="M3.5 12.5a2.5 2.5 0 0 0 5 0M15.5 12.5a2.5 2.5 0 0 0 5 0" />
    </svg>
  );
}

export function GavelIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      <path d="m9 10 5-5 4 4-5 5z" />
      <path d="m7.5 11.5 2 2-4 4-2-2z" />
      <path d="M14 15l4 4M11 21h10" />
    </svg>
  );
}

export function ShieldIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      <path d="M12 3.5 5 6.2v5c0 4.2 3 7.8 7 9.3 4-1.5 7-5.1 7-9.3v-5z" />
    </svg>
  );
}

export function SourceIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      <path d="M10 13a3.5 3.5 0 0 0 5 .2l2-2a3.5 3.5 0 0 0-5-5l-1 1" />
      <path d="M14 11a3.5 3.5 0 0 0-5-.2l-2 2a3.5 3.5 0 0 0 5 5l1-1" />
    </svg>
  );
}

export function EyeIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
      <circle cx="12" cy="12" r="2.6" />
    </svg>
  );
}

export function UserCheckIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3.5 20a5.5 5.5 0 0 1 11 0" />
      <path d="m16 12.5 1.8 1.8 3.2-3.5" />
    </svg>
  );
}

export function LockIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      <rect x="5" y="10.5" width="14" height="9.5" rx="1.6" />
      <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" />
    </svg>
  );
}

export function ArrowIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      <path d="M5 12h14m0 0-5.5-5.5M19 12l-5.5 5.5" />
    </svg>
  );
}

export function WhatsappIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      <path d="M4 20l1.3-4A7.5 7.5 0 1 1 8 18.7z" />
      <path d="M9 9.2c0 3 2.1 5 4.8 5.3.5 0 .9-.3 1-.7l.2-.8-2-1-.7.7c-1-.4-1.7-1.1-2.1-2l.7-.7-1-2-.8.2c-.4.1-.6.5-.6 1z" />
    </svg>
  );
}

export function GstIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      <rect x="4" y="4.5" width="16" height="15" rx="1.8" />
      <path d="M8 9h5M8 12.5h8M8 16h8" />
    </svg>
  );
}

export function RulerIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      <rect x="3" y="8" width="18" height="8" rx="1.4" transform="rotate(0 12 12)" />
      <path d="M7 8v3M11 8v4M15 8v3M19 8v4" />
    </svg>
  );
}

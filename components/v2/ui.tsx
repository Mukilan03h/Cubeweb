import Link from "next/link";
import { to } from "@/lib/v2";

/** Small label above a section title, with a short rule. */
export function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`inline-flex items-center gap-2 text-sm text-gray-600 ${className}`}>
      <span className="h-[3px] w-3 rounded-full bg-current opacity-70" aria-hidden="true" />
      {children}
    </p>
  );
}

/** Two-tone serif title: first line in ink, second line in stone. */
export function Title({
  as: Tag = "h2",
  lead,
  muted,
  className = "",
}: {
  as?: "h1" | "h2" | "h3";
  lead: React.ReactNode;
  muted?: React.ReactNode;
  className?: string;
}) {
  return (
    <Tag className={`text-[2.5rem] leading-[1.05] text-gray-900 md:text-[3.5rem] ${className}`}>
      {lead}
      {muted && <span className="block text-gray-500">{muted}</span>}
    </Tag>
  );
}

export function SectionHead({
  eyebrow,
  lead,
  muted,
  text,
  center = false,
  action,
}: {
  eyebrow: string;
  lead: React.ReactNode;
  muted?: React.ReactNode;
  text?: React.ReactNode;
  center?: boolean;
  action?: React.ReactNode;
}) {
  return (
    <div
      data-reveal
      className={`mb-12 flex flex-col gap-6 md:mb-16 ${center ? "items-center text-center" : "md:flex-row md:items-end md:justify-between"}`}
    >
      <div className={center ? "max-w-3xl" : "max-w-2xl"}>
        <Eyebrow className="mb-5">{eyebrow}</Eyebrow>
        <Title lead={lead} muted={muted} />
        {text && <p className={`mt-5 text-lg leading-relaxed text-gray-600 ${center ? "mx-auto max-w-2xl" : ""}`}>{text}</p>}
      </div>
      {action}
    </div>
  );
}

const base = "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-[15px] transition";

export function Button({
  href,
  children,
  variant = "ink",
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "ink" | "ghost" | "light";
  className?: string;
}) {
  const v =
    variant === "ink"
      ? "bg-gray-900 text-white hover:bg-gray-800"
      : variant === "light"
        ? "bg-white text-gray-900 hover:bg-gray-100"
        : "text-gray-900 ring-1 ring-gray-300 hover:bg-white";
  const external = /^(https?:|mailto:|tel:)/.test(href);
  if (external)
    return (
      <a href={href} className={`${base} ${v} ${className}`} {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>
        {children}
      </a>
    );
  return (
    <Link href={to(href)} className={`${base} ${v} ${className}`}>
      {children}
    </Link>
  );
}

export function Arrow() {
  return (
    <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
      →
    </span>
  );
}

/**
 * Soft grey "studio" panel used behind floating cards and images.
 * Light falls from the top centre, like a product photo backdrop.
 */
export function Stage({ children, className = "" }: { children?: React.ReactNode; className?: string }) {
  return (
    <div className={`relative isolate overflow-hidden rounded-[28px] bg-[#e6e5e1] ${className}`}>
      <div
        className="absolute inset-0 -z-10 [background:radial-gradient(75%_65%_at_50%_30%,#f7f6f3_0%,#e9e8e4_55%,#dcdad5_100%)]"
        aria-hidden="true"
      />
      {children}
    </div>
  );
}

/** White card that floats over a painting. */
export function Glass({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl bg-white/90 p-4 shadow-[0_20px_50px_-20px_rgba(28,26,21,0.35)] ring-1 ring-black/5 backdrop-blur-md ${className}`}>
      {children}
    </div>
  );
}

export function Check({ className = "" }: { className?: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" className={`mt-0.5 shrink-0 ${className}`} aria-hidden="true">
      <path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

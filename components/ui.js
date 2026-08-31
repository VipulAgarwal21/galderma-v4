"use client";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";

export function PageHeader({ code, title, lead }) {
  return (
    <div className="mb-6 fade-up">
      <div className="eyebrow mb-2">{code}</div>
      <h1 className="font-display text-[30px] md:text-[34px] leading-[1.05] text-ink font-semibold">
        {title}
      </h1>
      {lead && (
        <p className="mt-2 text-[14px] text-ink2 max-w-3xl leading-relaxed">
          {lead}
        </p>
      )}
    </div>
  );
}

export function Card({ children, className = "", pad = true }) {
  return (
    <div
      className={`bg-card border border-line rounded-xl2 shadow-card ${
        pad ? "p-5" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function CardTitle({ children, right }) {
  return (
    <div className="flex items-center justify-between mb-4">
      <h3 className="text-[13px] font-semibold text-ink tracking-tight">
        {children}
      </h3>
      {right}
    </div>
  );
}

const toneMap = {
  amber: "bg-ambersoft text-amber",
  blue: "bg-bluesoft text-blue",
  green: "bg-greensoft text-green",
  red: "bg-redsoft text-red",
  ink: "bg-paper text-ink2",
};

export function Badge({ children, tone = "ink", className = "" }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${toneMap[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

export function Delta({ up, children }) {
  const Icon = up ? ArrowUpRight : ArrowDownRight;
  return (
    <span
      className={`inline-flex items-center gap-0.5 text-[12px] font-semibold ${
        up ? "text-green" : "text-red"
      }`}
    >
      <Icon size={13} />
      {children}
    </span>
  );
}

const sev = {
  high: { dot: "bg-red", label: "text-red", chip: "bg-redsoft" },
  med: { dot: "bg-amber", label: "text-amber", chip: "bg-ambersoft" },
  low: { dot: "bg-muted", label: "text-muted", chip: "bg-paper" },
};
export function SevBadge({ level }) {
  const s = sev[level] || sev.low;
  const txt = level === "high" ? "High" : level === "med" ? "Watch" : "Low";
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full ${s.chip} px-2.5 py-0.5 text-[11px] font-semibold ${s.label}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
      {txt}
    </span>
  );
}

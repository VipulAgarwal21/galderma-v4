"use client";
import { Calendar, MapPin, Layers, Filter } from "lucide-react";

const Chip = ({ icon: Icon, label, value }) => (
  <button className="flex items-center gap-2 rounded-full border border-line bg-card px-3.5 py-1.5 text-[12.5px] text-ink2 hover:border-ink/30 transition-colors">
    <Icon size={14} className="text-muted" />
    <span className="text-muted">{label}</span>
    <span className="font-semibold text-ink">{value}</span>
  </button>
);

export default function Topbar() {
  return (
    <header className="sticky top-0 z-20 bg-paper/85 backdrop-blur border-b border-line px-5 md:px-8 py-3">
      <div className="max-w-[1400px] mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          <Chip icon={Calendar} label="Period" value="Apr–Sep FY26" />
          <Chip icon={Layers} label="Brand" value="All" />
          <Chip icon={MapPin} label="Region" value="Pan-India" />
          <Chip icon={Filter} label="Format" value="All SPF 50+" />
        </div>
        <div className="hidden md:flex items-center gap-2 text-[11px] text-muted">
          <span className="h-2 w-2 rounded-full bg-green inline-block" />
          Mock data · T-1 day
        </div>
      </div>
    </header>
  );
}

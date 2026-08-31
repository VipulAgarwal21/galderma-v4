"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { NAV } from "@/lib/data";

export default function Sidebar() {
  const path = usePathname();
  return (
    <aside className="hidden lg:flex w-[248px] shrink-0 flex-col border-r border-line bg-card">
      <div className="px-6 pt-7 pb-6 border-b border-line">
        <div className="font-display text-[22px] tracking-[0.18em] text-ink leading-none">
          GALDERMA
        </div>
        <div className="mt-2 text-[10.5px] tracking-[0.14em] uppercase text-muted font-semibold">
          Sun-care · India
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto py-4 px-3">
        {NAV.map((item, i) => {
          if (item.section) {
            return (
              <div key={i} className="eyebrow px-3 pt-5 pb-2">
                {item.section}
              </div>
            );
          }
          const active =
            item.href === "/" ? path === "/" : path.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`group flex items-center gap-3 rounded-lg px-3 py-2 mb-0.5 text-[13.5px] transition-colors ${
                active
                  ? "bg-ink text-white"
                  : "text-ink2 hover:bg-paper"
              }`}
            >
              <span
                className={`tnum text-[10px] font-semibold w-7 shrink-0 ${
                  active ? "text-white/70" : "text-muted"
                }`}
              >
                {item.code}
              </span>
              <span className="truncate">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="px-5 py-4 border-t border-line">
        <div className="text-[11px] text-muted leading-relaxed">
          North star
        </div>
        <div className="text-[13px] text-ink font-semibold mt-0.5">
          Attach on the trusted base
        </div>
      </div>
    </aside>
  );
}

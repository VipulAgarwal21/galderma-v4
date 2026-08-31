"use client";
import { FUNNEL } from "@/lib/data";

// Signature element: the Trust -> Trial -> Attach -> Repeat flow, rendered as a
// clean clinical lab-flow. Bar width encodes the surviving share of the base.
const stageColor = ["#0B2A5B", "#004987", "#C8922B", "#5E8C1E"];

export default function AttachFunnel() {
  return (
    <div className="w-full">
      <div className="space-y-3">
        {FUNNEL.map((s, i) => {
          const pct = s.value;
          return (
            <div key={s.stage} className="fade-up" style={{ animationDelay: `${i * 60}ms` }}>
              <div className="flex items-center gap-4">
                <div className="w-[92px] shrink-0 text-right">
                  <div className="text-[13px] font-semibold text-ink">{s.stage}</div>
                </div>
                <div className="flex-1 relative h-11">
                  <div
                    className="h-full rounded-md flex items-center px-3 transition-all"
                    style={{
                      width: `${pct}%`,
                      minWidth: 88,
                      background: stageColor[i],
                    }}
                  >
                    <span className="tnum text-white font-semibold text-[15px]">
                      {pct}
                      <span className="text-white/70 text-[11px] font-medium ml-0.5">
                        {i === 0 ? " · index" : "%"}
                      </span>
                    </span>
                  </div>
                </div>
                <div className="w-[190px] shrink-0 text-[11.5px] text-muted leading-tight hidden sm:block">
                  {s.note}
                </div>
              </div>
              {s.leak && (
                <div className="flex items-center gap-4 mt-1.5">
                  <div className="w-[92px] shrink-0" />
                  <div className="flex-1 flex items-center gap-2">
                    <span className="text-[10px] tracking-wide text-red font-semibold uppercase">
                      Leak
                    </span>
                    <span className="text-[11.5px] text-ink2">{s.leak}</span>
                    <span className="flex-1 border-t border-dashed border-line" />
                  </div>
                  <div className="w-[190px] shrink-0 hidden sm:block" />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

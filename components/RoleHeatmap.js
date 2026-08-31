"use client";
import { ROLE_HEATMAP } from "@/lib/data";

// blue scale for intensity
function shade(v) {
  // v 0-100 -> from paper to deep blue
  const t = Math.max(0, Math.min(1, v / 100));
  const bg = `rgba(0,73,135,${0.08 + t * 0.82})`;
  const fg = t > 0.5 ? "#FFFFFF" : "#0B2A5B";
  return { background: bg, color: fg };
}

export default function RoleHeatmap() {
  const { jobs, rows } = ROLE_HEATMAP;
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-separate" style={{ borderSpacing: "0 6px" }}>
        <thead>
          <tr>
            <th className="text-left text-[11px] text-muted font-semibold pr-3 pb-1">
              Channel
            </th>
            {jobs.map((j) => (
              <th key={j} className="text-center text-[11px] text-muted font-semibold px-1 pb-1">
                {j}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.channel}>
              <td className="text-[12.5px] text-ink font-medium pr-3 whitespace-nowrap">
                {r.channel}
              </td>
              {r.scores.map((s, i) => (
                <td key={i} className="px-1">
                  <div
                    className="tnum text-center text-[12.5px] font-semibold rounded-md py-2 transition-transform hover:scale-[1.03]"
                    style={shade(s)}
                    title={`${r.channel} · ${jobs[i]}: ${s}`}
                  >
                    {s}
                  </div>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-2 text-[11px] text-muted">
        Cell = how much of that job the channel is doing (0–100). Read across a row to see a
        channel's role; read down a column to see who owns trust, trial or repeat.
      </p>
    </div>
  );
}

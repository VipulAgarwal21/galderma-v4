"use client";
import { useMemo, useState } from "react";
import { geoMercator, geoPath } from "d3-geo";
import geo from "@/lib/india-states.geo.json";
import { STATE_DATA, MAP_METRICS } from "@/lib/data";

const W = 560, H = 620;

// Cetaphil-blue sequential scale: light tint -> deep congress blue
function color(t) {
  t = Math.max(0, Math.min(1, t));
  // interpolate #EAF1F8 (232,241,248) -> #004987 (0,73,135)
  const a = [232, 241, 248], b = [0, 73, 135];
  const c = a.map((v, i) => Math.round(v + (b[i] - v) * (0.15 + 0.85 * t)));
  return `rgb(${c[0]},${c[1]},${c[2]})`;
}

export default function IndiaMap() {
  const [metricKey, setMetricKey] = useState("sun");
  const [hover, setHover] = useState(null);
  const metric = MAP_METRICS.find((m) => m.key === metricKey);

  const { paths, ranked } = useMemo(() => {
    const projection = geoMercator().fitSize([W, H], geo);
    const gp = geoPath(projection);
    const [lo, hi] = metric.domain;
    const paths = geo.features.map((f) => {
      const name = f.properties.st_nm;
      const rec = STATE_DATA[name];
      const val = rec ? rec[metric.key] : null;
      const t = val == null ? null : (val - lo) / (hi - lo);
      return { name, d: gp(f), val, fill: val == null ? "#EDF1F6" : color(t) };
    });
    const ranked = Object.entries(STATE_DATA)
      .map(([name, r]) => ({ name, val: r[metric.key] }))
      .sort((a, b) => b.val - a.val)
      .slice(0, 8);
    return { paths, ranked };
  }, [metricKey]); // eslint-disable-line

  const hoverRec = hover ? STATE_DATA[hover] : null;

  return (
    <div>
      {/* metric selector */}
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <span className="eyebrow mr-1">Metric</span>
        {MAP_METRICS.map((m) => (
          <button
            key={m.key}
            onClick={() => setMetricKey(m.key)}
            className={`rounded-full px-3.5 py-1.5 text-[12.5px] font-medium border transition-colors ${
              metricKey === m.key ? "bg-ink text-white border-ink" : "bg-card text-ink2 border-line hover:border-ink/30"
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-[1.5fr_1fr] gap-6 items-start">
        {/* map */}
        <div className="relative">
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label="India choropleth">
            {paths.map((p) => (
              <path
                key={p.name}
                d={p.d}
                fill={hover === p.name ? "#00A6B7" : p.fill}
                stroke="#FFFFFF"
                strokeWidth={0.6}
                onMouseEnter={() => setHover(p.name)}
                onMouseLeave={() => setHover(null)}
                style={{ cursor: "pointer", transition: "fill .12s" }}
              />
            ))}
          </svg>

          {/* hover readout */}
          <div className="absolute top-2 left-2 bg-card border border-line rounded-lg shadow-card px-3 py-2 min-w-[150px]">
            {hover ? (
              <>
                <div className="text-[12.5px] font-semibold text-ink">{hover}</div>
                {hoverRec ? (
                  <div className="text-[12px] text-ink2 mt-0.5">
                    {metric.label}: <span className="tnum font-semibold text-ink">{metric.fmt(hoverRec[metric.key])}{metric.unit}</span>
                  </div>
                ) : (
                  <div className="text-[11.5px] text-muted mt-0.5">no data</div>
                )}
              </>
            ) : (
              <div className="text-[11.5px] text-muted">Hover a state</div>
            )}
          </div>

          {/* legend */}
          <div className="mt-3 flex items-center gap-3">
            <span className="text-[11px] text-muted tnum">{metric.fmt(metric.domain[0])}{metric.unit}</span>
            <div className="h-2.5 flex-1 rounded-full" style={{ background: `linear-gradient(90deg, ${color(0)}, ${color(0.5)}, ${color(1)})` }} />
            <span className="text-[11px] text-muted tnum">{metric.fmt(metric.domain[1])}{metric.unit}</span>
          </div>
        </div>

        {/* ranked list */}
        <div>
          <div className="eyebrow mb-2">Top states — {metric.label}</div>
          <div className="space-y-1.5">
            {ranked.map((r, i) => {
              const [lo, hi] = metric.domain;
              const t = (r.val - lo) / (hi - lo);
              return (
                <div
                  key={r.name}
                  className="flex items-center gap-3"
                  onMouseEnter={() => setHover(r.name)}
                  onMouseLeave={() => setHover(null)}
                >
                  <span className="tnum text-[11px] text-muted w-4">{i + 1}</span>
                  <span className="text-[12.5px] text-ink2 w-32 truncate">{r.name}</span>
                  <div className="flex-1 h-2 rounded-full bg-paper overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${Math.max(6, t * 100)}%`, background: color(t) }} />
                  </div>
                  <span className="tnum text-[12px] font-semibold text-ink w-12 text-right">{metric.fmt(r.val)}{metric.unit}</span>
                </div>
              );
            })}
          </div>
          <p className="mt-4 text-[11.5px] text-muted leading-relaxed">
            Darker states index higher on the selected metric. Switch metrics to read where sun-care demand,
            attach, digital reach, price realisation and derma-consciousness concentrate geographically.
          </p>
        </div>
      </div>
    </div>
  );
}

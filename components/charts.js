"use client";
import {
  ResponsiveContainer, LineChart, Line, AreaChart, Area, BarChart, Bar,
  PieChart, Pie, Cell, XAxis, YAxis, Tooltip, CartesianGrid, ReferenceLine,
  ReferenceArea, ComposedChart, ScatterChart, Scatter, ZAxis, LabelList,
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend,
} from "recharts";

const AXIS = { fontSize: 11, fill: "#6E82A0", fontFamily: "var(--font-sans)" };
const tip = {
  contentStyle: {
    borderRadius: 10, border: "1px solid #E1E8F1",
    boxShadow: "0 6px 24px rgba(11,27,51,0.08)", fontSize: 12,
    fontFamily: "var(--font-sans)",
  },
  labelStyle: { color: "#0B2A5B", fontWeight: 600 },
};
function Box({ children, h = 240 }) {
  return <div style={{ width: "100%", height: h }}><ResponsiveContainer>{children}</ResponsiveContainer></div>;
}

export function Spark({ data, color = "#004987" }) {
  const d = data.map((v, i) => ({ i, v }));
  return (
    <div style={{ width: "100%", height: 34 }}>
      <ResponsiveContainer>
        <LineChart data={d} margin={{ top: 4, bottom: 2, left: 0, right: 0 }}>
          <Line type="monotone" dataKey="v" stroke={color} strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export function Donut({ data, h = 250 }) {
  return (
    <Box h={h}>
      <PieChart>
        <Tooltip {...tip} formatter={(v, n) => [`${v}%`, n]} />
        <Pie data={data} dataKey="value" nameKey="name" innerRadius={h > 200 ? 62 : 44} outerRadius={h > 200 ? 96 : 70} paddingAngle={2} stroke="none">
          {data.map((e, i) => <Cell key={i} fill={e.color} />)}
        </Pie>
      </PieChart>
    </Box>
  );
}

// vertical single-series bars: data [{k,v}]
export function VBars({ data, color = "#004987", h = 230, zeroLine = false, fmt }) {
  return (
    <Box h={h}>
      <BarChart data={data} margin={{ top: 12, right: 8, left: -18, bottom: 0 }}>
        <CartesianGrid stroke="#EAEFF5" vertical={false} />
        <XAxis dataKey="k" tick={AXIS} axisLine={false} tickLine={false} />
        <YAxis tick={AXIS} axisLine={false} tickLine={false} />
        <Tooltip {...tip} cursor={{ fill: "#F3F6FA" }} />
        {zeroLine && <ReferenceLine y={0} stroke="#C9CFDA" />}
        <Bar dataKey="v" radius={[4, 4, 0, 0]} maxBarSize={46}>
          {data.map((e, i) => <Cell key={i} fill={e.v < 0 ? "#C6413B" : color} />)}
          {fmt && <LabelList dataKey="v" position="top" style={{ fontSize: 11, fill: "#33425B" }} formatter={fmt} />}
        </Bar>
      </BarChart>
    </Box>
  );
}

// horizontal single-series bars: data [{k,v}]
export function HBars({ data, color = "#004987", h = 230, domain, unit = "", width = 120 }) {
  return (
    <Box h={h}>
      <BarChart data={data} layout="vertical" margin={{ top: 4, right: 34, left: 6, bottom: 0 }}>
        <CartesianGrid stroke="#EAEFF5" horizontal={false} />
        <XAxis type="number" tick={AXIS} axisLine={false} tickLine={false} domain={domain || [0, "dataMax"]} />
        <YAxis type="category" dataKey="k" tick={AXIS} axisLine={false} tickLine={false} width={width} />
        <Tooltip {...tip} cursor={{ fill: "#F3F6FA" }} />
        <Bar dataKey="v" fill={color} radius={[0, 4, 4, 0]} maxBarSize={22}>
          <LabelList dataKey="v" position="right" style={{ fontSize: 11, fill: "#33425B" }} formatter={(v) => `${v}${unit}`} />
        </Bar>
      </BarChart>
    </Box>
  );
}

// stacked or grouped multi-series vertical bars
export function MultiBars({ data, xKey, series, h = 250, stacked = false, unit = "%" }) {
  return (
    <Box h={h}>
      <BarChart data={data} margin={{ top: 10, right: 8, left: -18, bottom: 0 }}>
        <CartesianGrid stroke="#EAEFF5" vertical={false} />
        <XAxis dataKey={xKey} tick={AXIS} axisLine={false} tickLine={false} />
        <YAxis tick={AXIS} axisLine={false} tickLine={false} />
        <Tooltip {...tip} cursor={{ fill: "#F3F6FA" }} formatter={(v, n) => [`${v}${unit}`, n]} />
        {series.map((s) => (
          <Bar key={s.key} dataKey={s.key} name={s.name} fill={s.color} stackId={stacked ? "a" : undefined}
            radius={stacked ? 0 : [3, 3, 0, 0]} maxBarSize={40} />
        ))}
      </BarChart>
    </Box>
  );
}

// area/line trend: data with xKey + one or two series
export function Trend({ data, xKey = "m", series, h = 240, area = true }) {
  const Chart = area ? AreaChart : LineChart;
  return (
    <Box h={h}>
      <Chart data={data} margin={{ top: 8, right: 8, left: -14, bottom: 0 }}>
        <defs>
          <linearGradient id="tg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#004987" stopOpacity={0.16} />
            <stop offset="100%" stopColor="#004987" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid stroke="#EAEFF5" vertical={false} />
        <XAxis dataKey={xKey} tick={AXIS} axisLine={false} tickLine={false} />
        <YAxis tick={AXIS} axisLine={false} tickLine={false} />
        <Tooltip {...tip} />
        {series.map((s, i) =>
          area ? (
            <Area key={s.key} type="monotone" dataKey={s.key} name={s.name} stroke={s.color} strokeWidth={2.4}
              fill={i === series.length - 1 ? "url(#tg)" : "none"} />
          ) : (
            <Line key={s.key} type="monotone" dataKey={s.key} name={s.name} stroke={s.color} strokeWidth={2.4} dot={{ r: 2.5 }} />
          )
        )}
      </Chart>
    </Box>
  );
}

// composed: stacked revenue bars + attach-rate line on right axis
export function RevenueBuild({ model, h = 280 }) {
  const data = model.years.map((y, i) => ({
    y, trial: model.trialRev[i], full: model.fullRev[i], attach: model.attachRate[i],
  }));
  return (
    <Box h={h}>
      <ComposedChart data={data} margin={{ top: 10, right: 6, left: -12, bottom: 0 }}>
        <CartesianGrid stroke="#EAEFF5" vertical={false} />
        <XAxis dataKey="y" tick={AXIS} axisLine={false} tickLine={false} />
        <YAxis yAxisId="l" tick={AXIS} axisLine={false} tickLine={false} />
        <YAxis yAxisId="r" orientation="right" tick={AXIS} axisLine={false} tickLine={false} unit="%" domain={[0, 30]} />
        <Tooltip {...tip} />
        <Bar yAxisId="l" dataKey="trial" name="Trial revenue ₹cr" stackId="a" fill="#C8922B" maxBarSize={46} />
        <Bar yAxisId="l" dataKey="full" name="Full-size revenue ₹cr" stackId="a" fill="#004987" radius={[4, 4, 0, 0]} maxBarSize={46} />
        <Line yAxisId="r" type="monotone" dataKey="attach" name="Attach rate %" stroke="#0B2A5B" strokeWidth={2.5} dot={{ r: 3 }} />
      </ComposedChart>
    </Box>
  );
}

// contribution bars (negative allowed) + cumulative line
export function Contribution({ model, h = 250 }) {
  const data = model.years.map((y, i) => ({ y, c: model.contribution[i], cum: model.cumContribution[i] }));
  return (
    <Box h={h}>
      <ComposedChart data={data} margin={{ top: 10, right: 6, left: -14, bottom: 0 }}>
        <CartesianGrid stroke="#EAEFF5" vertical={false} />
        <XAxis dataKey="y" tick={AXIS} axisLine={false} tickLine={false} />
        <YAxis tick={AXIS} axisLine={false} tickLine={false} />
        <Tooltip {...tip} />
        <ReferenceLine y={0} stroke="#C9CFDA" />
        <Bar dataKey="c" name="Contribution ₹cr" maxBarSize={42} radius={[3, 3, 0, 0]}>
          {data.map((e, i) => <Cell key={i} fill={e.c < 0 ? "#C6413B" : "#5E8C1E"} />)}
        </Bar>
        <Line type="monotone" dataKey="cum" name="Cumulative ₹cr" stroke="#0B2A5B" strokeWidth={2.4} dot={{ r: 2.5 }} />
      </ComposedChart>
    </Box>
  );
}

// price ladder with survey acceptable-price band
export function PriceLadder({ data, band, h = 240 }) {
  return (
    <Box h={h}>
      <BarChart data={data} layout="vertical" margin={{ top: 4, right: 40, left: 8, bottom: 0 }}>
        <CartesianGrid stroke="#EAEFF5" horizontal={false} />
        <XAxis type="number" tick={AXIS} axisLine={false} tickLine={false} unit="" domain={[0, 1500]} />
        <YAxis type="category" dataKey="k" tick={AXIS} axisLine={false} tickLine={false} width={150} />
        <Tooltip {...tip} formatter={(v) => [`₹${v}`, "Price"]} />
        {band && <ReferenceArea x1={band.lo} x2={band.hi} fill="#5E8C1E" fillOpacity={0.08} />}
        <Bar dataKey="v" radius={[0, 4, 4, 0]} maxBarSize={20}>
          {data.map((e, i) => <Cell key={i} fill={e.band ? "#004987" : "#6E82A0"} />)}
          <LabelList dataKey="v" position="right" style={{ fontSize: 11, fill: "#33425B" }} formatter={(v) => `₹${v}`} />
        </Bar>
      </BarChart>
    </Box>
  );
}

// bubble scatter: co-purchase anchors — x attach%, y lift, size base
export function Bubble({ data, h = 280 }) {
  const d = data.map((x) => ({ ...x, z: x.base }));
  return (
    <Box h={h}>
      <ScatterChart margin={{ top: 12, right: 18, left: -6, bottom: 6 }}>
        <CartesianGrid stroke="#EAEFF5" />
        <XAxis type="number" dataKey="attach" name="Attach %" unit="%" tick={AXIS} axisLine={false} tickLine={false} domain={[0, 40]}
          label={{ value: "Attach %", position: "insideBottom", offset: -2, fontSize: 11, fill: "#6E82A0" }} />
        <YAxis type="number" dataKey="lift" name="Lift" unit="x" tick={AXIS} axisLine={false} tickLine={false} domain={[1, 3]}
          label={{ value: "Basket lift", angle: -90, position: "insideLeft", fontSize: 11, fill: "#6E82A0" }} />
        <ZAxis type="number" dataKey="z" range={[120, 900]} />
        <Tooltip {...tip} cursor={{ strokeDasharray: "3 3" }}
          formatter={(v, n) => (n === "z" ? [v, "Base vol."] : [v, n])}
          labelFormatter={() => ""} />
        <Scatter data={d} fill="#004987" fillOpacity={0.55} stroke="#004987">
          <LabelList dataKey="anchor" position="top" style={{ fontSize: 10.5, fill: "#33425B" }} />
        </Scatter>
      </ScatterChart>
    </Box>
  );
}

// conversion ladder: lines across Trial -> Attach -> Repeat, one per channel
export function Ladder({ data, h = 300 }) {
  const stages = ["Trial", "Attach", "Repeat"];
  const shaped = stages.map((s) => {
    const row = { stage: s };
    data.forEach((c) => { row[c.ch] = c[s]; });
    return row;
  });
  return (
    <Box h={h}>
      <LineChart data={shaped} margin={{ top: 10, right: 12, left: -16, bottom: 0 }}>
        <CartesianGrid stroke="#EAEFF5" vertical={false} />
        <XAxis dataKey="stage" tick={AXIS} axisLine={false} tickLine={false} />
        <YAxis tick={AXIS} axisLine={false} tickLine={false} unit="%" />
        <Tooltip {...tip} formatter={(v) => [`${v}%`, ""]} />
        {data.map((c) => (
          <Line key={c.ch} type="monotone" dataKey={c.ch} stroke={c.color} strokeWidth={2.4} dot={{ r: 3 }} />
        ))}
      </LineChart>
    </Box>
  );
}

// radar: region factors vs national
export function FactorRadar({ data, h = 300 }) {
  return (
    <Box h={h}>
      <RadarChart data={data} margin={{ top: 8, right: 26, bottom: 8, left: 26 }}>
        <PolarGrid stroke="#E2E7EF" />
        <PolarAngleAxis dataKey="factor" tick={{ fontSize: 10.5, fill: "#33425B" }} />
        <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
        <Radar name="National" dataKey="national" stroke="#C9CFDA" fill="#C9CFDA" fillOpacity={0.25} />
        <Radar name="Region" dataKey="region" stroke="#004987" fill="#004987" fillOpacity={0.28} />
        <Tooltip {...tip} />
        <Legend wrapperStyle={{ fontSize: 11 }} />
      </RadarChart>
    </Box>
  );
}

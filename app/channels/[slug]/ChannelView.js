"use client";
import { useState } from "react";
import { PageHeader, Card, CardTitle, Badge, Delta, SevBadge } from "@/components/ui";
import { VBars, Trend, Donut } from "@/components/charts";
import Tabs from "@/components/Tabs";
import RegionalTab from "@/components/RegionalTab";
import { CHANNEL_CODE } from "@/lib/data";

function Performance({ c }) {
  const zero = c.bars.data.some((d) => d.v < 0);
  const trendData = ["Apr", "May", "Jun", "Jul", "Aug", "Sep"].map((m, i) => ({ m, v: c.trend[i] }));
  return (
    <div>
      {/* headline metric band */}
      <Card className="mb-6 bg-ink text-white border-ink">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="text-[11px] tracking-[0.14em] uppercase text-white/60 font-semibold">Channel role</div>
            <div className="font-display text-[22px] mt-1">{c.role}</div>
          </div>
          <div className="md:text-right">
            <div className="text-[12px] text-white/70">{c.headline.metric}</div>
            <div className="flex items-center gap-3 md:justify-end mt-0.5">
              <span className="font-display text-[40px] leading-none font-semibold">{c.headline.value}</span>
              <span className={c.headline.up ? "text-green" : "text-red"}>
                <Delta up={c.headline.up}>{c.headline.delta}</Delta>
              </span>
            </div>
            <div className="text-[11.5px] text-white/60 mt-1 max-w-sm md:ml-auto">{c.headline.note}</div>
          </div>
        </div>
      </Card>

      {/* KPI tiles */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {c.kpis.map((k) => (
          <Card key={k.label}>
            <div className="text-[12px] text-ink2 font-medium">{k.label}</div>
            <div className="font-display text-[26px] text-ink font-semibold mt-1.5 leading-none">{k.value}</div>
            <div className="text-[11px] text-muted mt-1.5">{k.note}</div>
          </Card>
        ))}
      </div>

      {/* charts row 1 */}
      <div className="grid lg:grid-cols-3 gap-4 mb-4">
        <Card className="lg:col-span-2">
          <CardTitle>{c.bars.title}</CardTitle>
          <VBars data={c.bars.data} zeroLine={zero} h={240} />
        </Card>
        <Card>
          <CardTitle>Sub-channel split</CardTitle>
          <Donut data={c.mix} h={200} />
          <div className="mt-2 space-y-1">
            {c.mix.map((m) => (
              <div key={m.name} className="flex items-center gap-1.5 text-[11px]">
                <span className="h-2.5 w-2.5 rounded-sm" style={{ background: m.color }} />
                <span className="text-ink2 flex-1 truncate">{m.name}</span>
                <span className="tnum font-semibold text-ink">{m.value}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* charts row 2 */}
      <div className="grid lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2">
          <CardTitle>Sell-out trend (indexed)</CardTitle>
          <Trend data={trendData} series={[{ key: "v", color: "#004987", name: "Sell-out" }]} h={220} />
        </Card>
        <Card>
          <CardTitle right={<Badge tone="red">signals</Badge>}>Friction to watch</CardTitle>
          <div className="space-y-3">
            {c.issues.map((iss) => (
              <div key={iss.t} className="flex gap-3">
                <SevBadge level={iss.sev} />
                <div className="min-w-0">
                  <div className="text-[12.5px] font-semibold text-ink">{iss.t}</div>
                  <div className="text-[11.5px] text-ink2 leading-snug mt-0.5">{iss.d}</div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

export default function ChannelView({ channel: c }) {
  const [tab, setTab] = useState("performance");
  return (
    <div>
      <PageHeader code={`${CHANNEL_CODE[c.slug]} · Channel`} title={c.name} lead={c.blurb} />
      <Tabs
        tabs={[
          { id: "performance", label: "Performance" },
          { id: "regional", label: "Regional & market context" },
        ]}
        active={tab}
        onChange={setTab}
      />
      {tab === "performance" ? <Performance c={c} /> : <RegionalTab slug={c.slug} />}
    </div>
  );
}

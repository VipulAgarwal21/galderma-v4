"use client";
import { PageHeader, Card, CardTitle, Badge, Delta } from "@/components/ui";
import {
  Spark, Donut, RevenueBuild, Contribution, PriceLadder, VBars, MultiBars,
} from "@/components/charts";
import AttachFunnel from "@/components/AttachFunnel";
import {
  SCOREBOARD, MODEL, SCENARIOS, UNIT_MIX, PRICE_LADDER, VW_BAND,
  UNIT_ECON, CHANNEL_MIX, CHANNEL_COMPARE,
} from "@/lib/data";
import { Star } from "lucide-react";

const sparkColor = { amber: "#C8922B", blue: "#004987", green: "#5E8C1E" };

export default function Overview() {
  const scenarioData = SCENARIOS.map((s) => ({ k: s.case, v: s.rev }));
  return (
    <div>
      <PageHeader
        code="01 · Overview"
        title="Sun-care performance overview"
        lead="A compiled view of the sun-care numbers — the attach-driven revenue build, channel distribution, and the unit and price structure behind it. Figures track the FY27–FY31 business-case model."
      />

      {/* KPI scoreboard */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {SCOREBOARD.map((k) => (
          <Card key={k.key}>
            <div className="flex items-center gap-1.5">
              <span className="text-[12px] font-semibold text-ink2">{k.label}</span>
              {k.star && <Star size={12} className="text-amber fill-amber" />}
            </div>
            <div className="text-[11px] text-muted mt-0.5">{k.sub}</div>
            <div className="mt-3 flex items-end justify-between">
              <div className="font-display text-[32px] text-ink font-semibold leading-none">{k.value}</div>
            </div>
            <div className="mt-3"><Spark data={k.spark} color={sparkColor[k.tone] || "#004987"} /></div>
            <div className="mt-2 flex items-center justify-between text-[11px]">
              <span className="text-muted">{k.today}</span>
              <span className="font-semibold text-ink2">{k.target}</span>
            </div>
          </Card>
        ))}
      </div>

      {/* revenue build + funnel */}
      <div className="grid lg:grid-cols-3 gap-4 mb-6">
        <Card className="lg:col-span-2">
          <CardTitle
            right={
              <div className="flex items-center gap-3 text-[11px]">
                <span className="flex items-center gap-1"><span className="h-2 w-3 rounded-sm bg-amber inline-block" />Trial</span>
                <span className="flex items-center gap-1"><span className="h-2 w-3 rounded-sm bg-blue inline-block" />Full-size</span>
                <span className="flex items-center gap-1"><span className="h-2 w-3 rounded-sm bg-ink inline-block" />Attach %</span>
              </div>
            }
          >
            Revenue build — trial harvest + full-size attach (₹cr)
          </CardTitle>
          <RevenueBuild model={MODEL} />
        </Card>
        <Card>
          <CardTitle right={<Badge tone="amber">conversion</Badge>}>Trust → Trial → Attach → Repeat</CardTitle>
          <AttachFunnel />
        </Card>
      </div>

      {/* contribution + scenarios + unit mix */}
      <div className="grid lg:grid-cols-3 gap-4 mb-6">
        <Card>
          <CardTitle right={<span className="text-[11px] text-muted">payback FY28</span>}>
            Contribution & cumulative (₹cr)
          </CardTitle>
          <Contribution model={MODEL} />
        </Card>
        <Card>
          <CardTitle>FY31 revenue range (₹cr)</CardTitle>
          <VBars data={scenarioData} h={250} color="#004987" fmt={(v) => `₹${v}`} />
          <p className="mt-1 text-[11.5px] text-muted">Cautious · base · optimistic on the three swing drivers.</p>
        </Card>
        <Card>
          <CardTitle right={<span className="text-[11px] text-muted">ASP ₹794</span>}>Full-size unit mix</CardTitle>
          <Donut data={UNIT_MIX} h={210} />
          <div className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1">
            {UNIT_MIX.map((u) => (
              <div key={u.name} className="flex items-center gap-1.5 text-[11px]">
                <span className="h-2.5 w-2.5 rounded-sm" style={{ background: u.color }} />
                <span className="text-ink2 flex-1 truncate">{u.name}</span>
                <span className="tnum font-semibold text-ink">{u.value}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* price ladder + channel mix */}
      <div className="grid lg:grid-cols-2 gap-4 mb-6">
        <Card>
          <CardTitle right={<Badge tone="green">survey band ₹390–665</Badge>}>
            Price ladder vs market benchmarks
          </CardTitle>
          <PriceLadder data={PRICE_LADDER} band={VW_BAND} />
          <p className="mt-1 text-[11.5px] text-muted">
            Portfolio SKUs (blue) against mass and derma-cosmetic medians; green band is the survey&apos;s acceptable-price range.
          </p>
        </Card>
        <Card>
          <CardTitle>Channel distribution of sun-care revenue</CardTitle>
          <Donut data={CHANNEL_MIX} h={210} />
          <div className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1">
            {CHANNEL_MIX.map((c) => (
              <div key={c.name} className="flex items-center gap-1.5 text-[11px]">
                <span className="h-2.5 w-2.5 rounded-sm" style={{ background: c.color }} />
                <span className="text-ink2 flex-1 truncate">{c.name}</span>
                <span className="tnum font-semibold text-ink">{c.value}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* cross-channel comparison */}
      <Card className="mb-6">
        <CardTitle
          right={
            <div className="flex items-center gap-3 text-[11px]">
              <span className="flex items-center gap-1"><span className="h-2 w-3 rounded-sm bg-blue inline-block" />Attach %</span>
              <span className="flex items-center gap-1"><span className="h-2 w-3 rounded-sm bg-ink inline-block" />Repeat %</span>
            </div>
          }
        >
          Attach & repeat by channel
        </CardTitle>
        <MultiBars
          data={CHANNEL_COMPARE}
          xKey="ch"
          series={[
            { key: "attach", name: "Attach %", color: "#004987" },
            { key: "repeat", name: "Repeat %", color: "#0B2A5B" },
          ]}
          h={260}
        />
        <p className="mt-1 text-[11.5px] text-muted">
          The same base converts very differently by channel: D2C leads on attach, derm and quick commerce on repeat,
          general trade trails on both — consistent with each channel's role.
        </p>
      </Card>

      {/* unit economics */}
      <Card>
        <CardTitle right={<span className="text-[11px] text-muted">from the model</span>}>Unit economics</CardTitle>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {UNIT_ECON.map((u) => (
            <div key={u.k} className="rounded-xl2 border border-line p-4">
              <div className="text-[12px] text-ink2">{u.k}</div>
              <div className="font-display text-[26px] text-ink font-semibold mt-1 leading-none">{u.v}</div>
              <div className="text-[11px] text-muted mt-1.5">{u.note}</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

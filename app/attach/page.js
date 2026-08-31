"use client";
import { PageHeader, Card, CardTitle, Badge } from "@/components/ui";
import { Bubble, Ladder, Trend } from "@/components/charts";
import { COPURCHASE, ATTACH_LADDER, ATTACH_MATRIX, WHITESPACE, MODEL } from "@/lib/data";
import { Target } from "lucide-react";

function shade(v) {
  const t = Math.max(0, Math.min(1, v / 40));
  return { background: `rgba(0,73,135,${0.08 + t * 0.82})`, color: t > 0.5 ? "#fff" : "#0B2A5B" };
}

export default function AttachAnalytics() {
  const ramp = MODEL.years.map((y, i) => ({ m: y, v: MODEL.attachRate[i] }));
  return (
    <div>
      <PageHeader
        code="AA · Analytics"
        title="Attach Analytics"
        lead="How the trusted skincare base converts into attached, repeating sunscreen buyers — which baskets pull a sunscreen in, how far each channel carries the routine, and how the attach rate builds over the plan."
      />

      {/* whitespace figure */}
      <Card className="mb-6 border-amber/40 bg-ambersoft/50">
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-xl2 bg-amber/15 flex items-center justify-center">
              <Target className="text-amber" size={22} />
            </div>
            <div>
              <div className="eyebrow">Attach whitespace</div>
              <div className="font-display text-[34px] text-ink font-semibold leading-none mt-0.5">{WHITESPACE.count}</div>
            </div>
          </div>
          <div className="text-[13px] text-ink2 md:border-l md:border-amber/30 md:pl-4 leading-relaxed">
            {WHITESPACE.note}.
          </div>
        </div>
      </Card>

      <div className="grid lg:grid-cols-2 gap-4 mb-4">
        <Card>
          <CardTitle right={<Badge tone="blue">bubble = base volume</Badge>}>
            Co-purchase — attach % vs basket lift by anchor
          </CardTitle>
          <Bubble data={COPURCHASE} />
          <p className="mt-1 text-[11.5px] text-muted">
            Top-right, larger bubbles are the strongest attach anchors: oil-control and the Biluma corrective range
            pull sunscreen in hardest, where a skin concern already primes a protection need.
          </p>
        </Card>

        <Card>
          <CardTitle right={<span className="text-[11px] text-muted">line per channel</span>}>
            Conversion ladder — Trial → Attach → Repeat
          </CardTitle>
          <Ladder data={ATTACH_LADDER} />
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
            {ATTACH_LADDER.map((c) => (
              <span key={c.ch} className="flex items-center gap-1.5 text-[11px]">
                <span className="h-2 w-3 rounded-sm" style={{ background: c.color }} />
                <span className="text-ink2">{c.ch}</span>
              </span>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        <Card>
          <CardTitle>Attach rate build (FY27–FY31)</CardTitle>
          <Trend data={ramp} xKey="m" series={[{ key: "v", color: "#C8922B", name: "Attach rate %" }]} h={240} />
          <p className="mt-1 text-[11.5px] text-muted">Realised attach on the reached base, ramping from near-zero to 18%.</p>
        </Card>

        <Card>
          <CardTitle>Attach rate by anchor × channel (%)</CardTitle>
          <div className="overflow-x-auto">
            <table className="w-full border-separate" style={{ borderSpacing: "0 5px" }}>
              <thead>
                <tr>
                  <th className="text-left text-[11px] text-muted font-semibold pr-3 pb-1">Anchor product</th>
                  {ATTACH_MATRIX.channels.map((c) => (
                    <th key={c} className="text-center text-[11px] text-muted font-semibold px-1 pb-1">{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ATTACH_MATRIX.rows.map((r) => (
                  <tr key={r.anchor}>
                    <td className="text-[12px] text-ink font-medium pr-3 whitespace-nowrap">{r.anchor}</td>
                    {r.v.map((s, i) => (
                      <td key={i} className="px-1">
                        <div className="tnum text-center text-[12px] font-semibold rounded-md py-1.5" style={shade(s)}>{s}</div>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-[11.5px] text-muted">
            The same anchor attaches at very different rates by channel — first-party and quick commerce convert the routine
            most completely, general trade least.
          </p>
        </Card>
      </div>
    </div>
  );
}

"use client";
import { useState } from "react";
import { PageHeader, Card, CardTitle } from "@/components/ui";
import { VBars, HBars, Donut } from "@/components/charts";
import { CUSTOMER, CUST_LABELS, CUST_CHANNELS } from "@/lib/data";

export default function CustomerBase() {
  const [ch, setCh] = useState("All");
  const d = CUSTOMER[ch];
  const toData = (labels, arr) => labels.map((k, i) => ({ k, v: arr[i] }));
  const toDonut = (labels, arr, colors) =>
    labels.map((name, i) => ({ name, value: arr[i], color: colors[i] }));

  return (
    <div>
      <PageHeader
        code="CB · Customer Base"
        title="Who the customers are"
        lead="A distribution of the customer base by channel — demographic, behavioural and psychographic traits — to read who sits behind each channel's numbers. No named personas; every panel is a share of the base."
      />

      {/* channel selector */}
      <div className="flex flex-wrap items-center gap-2 mb-6">
        <span className="eyebrow mr-1">Channel</span>
        {CUST_CHANNELS.map((c) => (
          <button
            key={c}
            onClick={() => setCh(c)}
            className={`rounded-full px-3.5 py-1.5 text-[12.5px] font-medium border transition-colors ${
              ch === c ? "bg-ink text-white border-ink" : "bg-card text-ink2 border-line hover:border-ink/30"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* behaviour scalars */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <Card>
          <div className="text-[12px] text-ink2">Repeat rate</div>
          <div className="font-display text-[28px] text-ink font-semibold mt-1 leading-none">{d.repeat}%</div>
          <div className="text-[11px] text-muted mt-1.5">re-purchase within cycle</div>
        </Card>
        <Card>
          <div className="text-[12px] text-ink2">Avg basket</div>
          <div className="font-display text-[28px] text-ink font-semibold mt-1 leading-none">₹{d.basket}</div>
          <div className="text-[11px] text-muted mt-1.5">per order</div>
        </Card>
        <Card>
          <div className="text-[12px] text-ink2">Purchase frequency</div>
          <div className="font-display text-[28px] text-ink font-semibold mt-1 leading-none">{d.freq}<span className="text-[15px] text-muted">/yr</span></div>
          <div className="text-[11px] text-muted mt-1.5">orders per buyer</div>
        </Card>
      </div>

      {/* demographic row */}
      <div className="eyebrow mb-3">Demographic</div>
      <div className="grid lg:grid-cols-3 gap-4 mb-6">
        <Card>
          <CardTitle>Age distribution</CardTitle>
          <VBars data={toData(CUST_LABELS.age, d.age)} h={220} fmt={(v) => `${v}%`} />
        </Card>
        <Card>
          <CardTitle>Income band</CardTitle>
          <Donut data={toDonut(CUST_LABELS.income, d.income, ["#6E82A0", "#004987", "#C8922B"])} h={200} />
          <div className="mt-2 flex justify-center gap-4">
            {CUST_LABELS.income.map((l, i) => (
              <span key={l} className="flex items-center gap-1.5 text-[11px]">
                <span className="h-2.5 w-2.5 rounded-sm" style={{ background: ["#6E82A0", "#004987", "#C8922B"][i] }} />
                <span className="text-ink2">{l}</span><span className="tnum font-semibold text-ink">{d.income[i]}%</span>
              </span>
            ))}
          </div>
        </Card>
        <Card>
          <CardTitle>City tier</CardTitle>
          <VBars data={toData(CUST_LABELS.tier, d.tier)} h={220} color="#0B2A5B" fmt={(v) => `${v}%`} />
        </Card>
      </div>

      {/* psychographic + behaviour row */}
      <div className="eyebrow mb-3">Psychographic & behavioural</div>
      <div className="grid lg:grid-cols-2 gap-4 mb-6">
        <Card>
          <CardTitle>Attitude mix</CardTitle>
          <HBars data={toData(CUST_LABELS.attitude, d.attitude)} unit="%" domain={[0, 50]} width={140} color="#004987" h={240} />
        </Card>
        <Card>
          <CardTitle>Discovery / how they find sunscreen</CardTitle>
          <HBars data={toData(CUST_LABELS.discovery, d.discovery)} unit="%" domain={[0, 70]} width={140} color="#C8922B" h={240} />
        </Card>
      </div>

      {/* gender */}
      <Card>
        <CardTitle>Gender split</CardTitle>
        <div className="flex items-center gap-6">
          <div className="w-48">
            <Donut data={toDonut(CUST_LABELS.gender, d.gender, ["#004987", "#0B2A5B", "#C8922B"])} h={170} />
          </div>
          <div className="space-y-2">
            {CUST_LABELS.gender.map((l, i) => (
              <div key={l} className="flex items-center gap-2 text-[13px]">
                <span className="h-3 w-3 rounded-sm" style={{ background: ["#004987", "#0B2A5B", "#C8922B"][i] }} />
                <span className="text-ink2 w-16">{l}</span>
                <span className="tnum font-semibold text-ink">{d.gender[i]}%</span>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}

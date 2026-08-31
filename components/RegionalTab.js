"use client";
import { useState } from "react";
import { Card, CardTitle, Badge } from "@/components/ui";
import { FactorRadar, VBars, MultiBars, HBars } from "@/components/charts";
import {
  REGIONS, FACTOR_LABELS, FORMAT_LABELS, REGION_FORMAT,
  MEDIA_LABELS, REGION_MEDIA, REGION_CHANNEL_SALES,
} from "@/lib/data";

function nationalAvg(key) {
  return Math.round(REGIONS.reduce((s, r) => s + r.factors[key], 0) / REGIONS.length);
}

export default function RegionalTab({ slug }) {
  const [region, setRegion] = useState(REGIONS[1].key); // West default
  const R = REGIONS.find((r) => r.key === region);

  const radar = FACTOR_LABELS.map(([k, label]) => ({
    factor: label, region: R.factors[k], national: nationalAvg(k),
  }));

  const salesData = REGIONS.map((r, i) => ({ k: r.key, v: REGION_CHANNEL_SALES[slug][i] }));

  const fmt = FORMAT_LABELS.map((f, i) => ({ k: f, v: REGION_FORMAT[region][i] }));
  const media = MEDIA_LABELS.map((m, i) => ({ k: m, v: REGION_MEDIA[region][i] }));

  const strongest = [...FACTOR_LABELS].sort((a, b) => R.factors[b[0]] - R.factors[a[0]]).slice(0, 2).map((x) => x[1]);

  return (
    <div>
      {/* region selector */}
      <div className="flex flex-wrap items-center gap-2 mb-5">
        <span className="eyebrow mr-1">Region</span>
        {REGIONS.map((r) => (
          <button
            key={r.key}
            onClick={() => setRegion(r.key)}
            className={`rounded-full px-3.5 py-1.5 text-[12.5px] font-medium border transition-colors ${
              region === r.key ? "bg-ink text-white border-ink" : "bg-card text-ink2 border-line hover:border-ink/30"
            }`}
          >
            {r.key}
          </button>
        ))}
      </div>

      {/* region context header */}
      <Card className="mb-5">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <div className="font-display text-[22px] text-ink font-semibold">{R.key}</div>
            <div className="text-[12px] text-muted">{R.cities}</div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge tone="amber">Dominant age {R.trait.age}</Badge>
            <Badge tone="blue">{R.trait.income}</Badge>
            <Badge tone="green">{R.trait.attitude}</Badge>
          </div>
        </div>
      </Card>

      <div className="grid lg:grid-cols-2 gap-4 mb-4">
        <Card>
          <CardTitle right={<span className="text-[11px] text-muted">region vs national</span>}>
            Market context profile
          </CardTitle>
          <FactorRadar data={radar} />
          <p className="mt-1 text-[11.5px] text-muted">
            Strongest signals here: <span className="text-ink font-medium">{strongest.join(" · ")}</span>.
            The shape of this profile is what differentiates media and product emphasis across regions.
          </p>
        </Card>

        <Card>
          <CardTitle>Channel sales by region (indexed)</CardTitle>
          <VBars data={salesData} h={280} />
          <p className="mt-1 text-[11.5px] text-muted">
            Where this channel over- and under-indexes nationally. {R.key} sits at{" "}
            <span className="text-ink font-medium">{salesData.find((s) => s.k === region).v}</span> vs a 100 base.
          </p>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        <Card>
          <CardTitle right={<Badge tone="blue">product emphasis</Badge>}>
            Format demand mix — {R.key}
          </CardTitle>
          <HBars data={fmt} unit="%" domain={[0, 60]} width={90} color="#004987" h={240} />
          <p className="mt-1 text-[11.5px] text-muted">
            Which formats index highest here — the read on <span className="text-ink font-medium">what to promote</span> in {R.key}.
          </p>
        </Card>

        <Card>
          <CardTitle right={<Badge tone="amber">media emphasis</Badge>}>
            Trial driven by media source — {R.key}
          </CardTitle>
          <HBars data={media} unit="%" domain={[0, 50]} width={120} color="#C8922B" h={240} />
          <p className="mt-1 text-[11.5px] text-muted">
            Which sources create trial here — the read on <span className="text-ink font-medium">how to promote</span> in {R.key}.
          </p>
        </Card>
      </div>
    </div>
  );
}

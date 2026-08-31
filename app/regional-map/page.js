"use client";
import { PageHeader, Card, CardTitle, Badge } from "@/components/ui";
import IndiaMap from "@/components/IndiaMap";

export default function RegionalMap() {
  return (
    <div>
      <PageHeader
        code="RM · Regional Map"
        title="Regional distribution map"
        lead="A geographic read of the sun-care base across India. Colour intensity shows where each metric concentrates — switch metrics to compare demand, attach, digital reach, price realisation and derma-consciousness by state."
      />
      <Card>
        <CardTitle right={<Badge tone="blue">state-level heatmap</Badge>}>India — choropleth</CardTitle>
        <IndiaMap />
      </Card>
      <p className="mt-3 text-[11.5px] text-muted">
        State boundaries from an open-source India GeoJSON; state values are illustrative and reconcile with the regional profiles used across the channels.
      </p>
    </div>
  );
}

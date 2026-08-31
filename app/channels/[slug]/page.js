import { notFound } from "next/navigation";
import { CHANNELS, CHANNEL_BY_SLUG } from "@/lib/data";
import ChannelView from "./ChannelView";

export function generateStaticParams() {
  return CHANNELS.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }) {
  const c = CHANNEL_BY_SLUG[params.slug];
  return { title: c ? `${c.name} — Attach Command Centre` : "Channel" };
}

export default function Page({ params }) {
  const channel = CHANNEL_BY_SLUG[params.slug];
  if (!channel) return notFound();
  return <ChannelView channel={channel} />;
}

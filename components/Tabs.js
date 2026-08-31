"use client";
export default function Tabs({ tabs, active, onChange }) {
  return (
    <div className="flex items-center gap-1 mb-6 border-b border-line">
      {tabs.map((t) => (
        <button
          key={t.id}
          onClick={() => onChange(t.id)}
          className={`relative px-4 py-2.5 text-[13.5px] font-medium transition-colors ${
            active === t.id ? "text-ink" : "text-muted hover:text-ink2"
          }`}
        >
          {t.label}
          {active === t.id && (
            <span className="absolute left-3 right-3 -bottom-px h-0.5 bg-blue rounded-full" />
          )}
        </button>
      ))}
    </div>
  );
}

"use client";

import { useState } from "react";
import { frontRegions, backRegions, type PainRegion } from "@/lib/pain-map";

function BodyFigure() {
  return (
    <svg viewBox="0 0 200 400" className="h-full w-auto max-w-full opacity-90" aria-hidden="true">
      <defs>
        <linearGradient id="bodyFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f4efe6" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#f4efe6" stopOpacity="0.55" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="34" rx="22" ry="26" fill="url(#bodyFill)" />
      <rect x="90" y="56" width="20" height="16" fill="url(#bodyFill)" />
      <path d="M62 82 Q100 68 138 82 L148 200 Q100 220 52 200 Z" fill="url(#bodyFill)" />
      <path d="M62 86 Q42 128 46 188 Q48 216 54 240" stroke="url(#bodyFill)" strokeWidth="15" fill="none" strokeLinecap="round" />
      <path d="M138 86 Q158 128 154 188 Q152 216 154 240" stroke="url(#bodyFill)" strokeWidth="15" fill="none" strokeLinecap="round" />
      <path d="M54 198 Q100 216 146 198 L138 240 Q100 252 62 240 Z" fill="url(#bodyFill)" />
      <path d="M78 238 Q72 300 76 366" stroke="url(#bodyFill)" strokeWidth="19" fill="none" strokeLinecap="round" />
      <path d="M122 238 Q128 300 124 366" stroke="url(#bodyFill)" strokeWidth="19" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function HotspotLayer({
  regions,
  selected,
  onSelect,
}: {
  regions: PainRegion[];
  selected: string | null;
  onSelect: (id: string) => void;
}) {
  return (
    <>
      {regions.map((r) => (
        <button
          key={r.id}
          onClick={() => onSelect(r.id)}
          aria-label={r.label}
          className="absolute flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center"
          style={{ left: `${r.x}%`, top: `${r.y}%` }}
        >
          <span
            className="absolute h-6 w-6 rounded-full"
            style={{
              background: "var(--signal)",
              opacity: 0.35,
              animation: selected === r.id ? "none" : "ping-slow 2.4s ease-out infinite",
            }}
          />
          <span
            className="relative h-3 w-3 rounded-full border-2 border-white transition-transform"
            style={{
              background: selected === r.id ? "var(--clay-500)" : "var(--signal)",
              transform: selected === r.id ? "scale(1.3)" : "scale(1)",
            }}
          />
        </button>
      ))}
    </>
  );
}

export default function PainMap() {
  const [view, setView] = useState<"front" | "back">("front");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const all = [...frontRegions, ...backRegions];
  const selected = all.find((r) => r.id === selectedId) ?? null;

  return (
    <div className="grid gap-10 md:grid-cols-[1fr_1.1fr] md:items-center">
      <div className="flex flex-col items-center">
        <div className="flip-card relative aspect-[1/2] w-full max-w-[240px]">
          <div
            className="flip-card-inner"
            style={{ transform: view === "back" ? "rotateY(180deg)" : "rotateY(0deg)" }}
          >
            <div className="flip-card-front flex items-center justify-center rounded-[var(--r-panel)] bg-gradient-to-b from-[var(--pine-700)] to-[var(--pine-900)] p-4">
              <BodyFigure />
              <HotspotLayer regions={frontRegions} selected={selectedId} onSelect={setSelectedId} />
            </div>
            <div className="flip-card-back flex items-center justify-center rounded-[var(--r-panel)] bg-gradient-to-b from-[var(--pine-700)] to-[var(--pine-900)] p-4">
              <BodyFigure />
              <HotspotLayer regions={backRegions} selected={selectedId} onSelect={setSelectedId} />
            </div>
          </div>
        </div>

        <button
          onClick={() => setView((v) => (v === "front" ? "back" : "front"))}
          className="magnetic glow-border mt-6 inline-flex items-center gap-2 rounded-[var(--r-pill)] border border-[var(--line-strong)] bg-white px-5 py-2.5 text-sm font-semibold text-[var(--pine-800)]"
        >
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 12a9 9 0 1 1-3-6.7" />
            <path d="M21 3v5h-5" />
          </svg>
          View {view === "front" ? "Back" : "Front"}
        </button>
        <p className="mt-2 text-xs text-[var(--muted)]">Tap a hotspot to see what we treat there.</p>
      </div>

      <div className="glass-panel min-h-[220px] rounded-[var(--r-panel)] p-6 sm:p-8">
        {selected ? (
          <div key={selected.id} className="rise-in">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--clay-600)]">
              {selected.label}
            </p>
            <h3 className="mt-2 font-display text-xl font-bold text-[var(--pine-800)]">Commonly linked to</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {selected.conditions.map((c) => (
                <li key={c} className="rounded-[var(--r-pill)] bg-[var(--bone)] px-3 py-1 text-xs font-medium text-[var(--pine-800)]">
                  {c}
                </li>
              ))}
            </ul>
            <h3 className="mt-5 font-display text-xl font-bold text-[var(--pine-800)]">Typical treatments</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {selected.treatments.map((t) => (
                <li key={t} className="rounded-[var(--r-pill)] border border-[var(--clay-500)] px-3 py-1 text-xs font-medium text-[var(--clay-600)]">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="flex h-full min-h-[180px] flex-col items-center justify-center text-center">
            <p className="font-display text-lg font-bold text-[var(--pine-800)]">
              Select a point on the body
            </p>
            <p className="mt-2 max-w-xs text-sm text-[var(--muted)]">
              Flip between front and back views and tap any marker to see the conditions and
              treatments we pair with that area.
            </p>
          </div>
        )}
      </div>

      <style jsx global>{`
        @keyframes ping-slow {
          0% {
            transform: scale(1);
            opacity: 0.5;
          }
          100% {
            transform: scale(2.2);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}

"use client";

import { useState } from "react";
import { arivuAgents } from "@/lib/arivu-demo";

/** Illustrative transcripts from the ARIVU voice-agent sandbox on the live site. */
export default function ArivuDemo() {
  const [active, setActive] = useState(0);
  const agent = arivuAgents[active];

  return (
    <div className="overflow-hidden rounded-3xl bg-gray-900 shadow-2xl shadow-blue-900/20 ring-1 ring-black/5 md:grid md:grid-cols-12">
      <div className="border-b border-white/10 p-6 md:col-span-4 md:border-b-0 md:border-r">
        <p className="text-xs font-semibold tracking-wide text-gray-400">Choose an agent</p>
        <div role="tablist" aria-label="Voice agents" className="mt-4 space-y-2">
          {arivuAgents.map((a, i) => (
            <button
              key={a.name}
              role="tab"
              aria-selected={i === active}
              onClick={() => setActive(i)}
              className={`w-full rounded-xl px-4 py-3 text-left transition ${
                i === active ? "bg-blue-600/20 ring-1 ring-blue-400/50" : "hover:bg-white/5"
              }`}
            >
              <span className="block text-sm font-semibold text-white">{a.name}</span>
              <span className="block font-tamil text-xs text-gray-400">{a.subtitle}</span>
            </button>
          ))}
        </div>
        <p className="mt-6 text-xs leading-relaxed text-gray-500">
          Voice agents · Text to speech · Speech to text · Parse & grounding
        </p>
      </div>

      <div role="tabpanel" className="p-6 md:col-span-8 md:p-8">
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold tracking-wide text-sky-300">Illustrative transcript</p>
          <span className="inline-flex items-center gap-2 text-xs text-gray-400">
            <span className="h-2 w-2 animate-pulse rounded-full bg-blue-400" />
            {agent.persona}
          </span>
        </div>
        <ol className="mt-6 space-y-4">
          {agent.turns.map((t, i) => (
            <li key={i} className={`flex ${t.who === "agent" ? "justify-start" : "justify-end"}`}>
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                  t.who === "agent" ? "rounded-tl-sm bg-white/10 text-white" : "rounded-tr-sm bg-blue-600 text-white"
                }`}
              >
                <p className="font-tamil">{t.ta}</p>
                {t.en && <p className={`mt-1 text-sm ${t.who === "agent" ? "text-gray-400" : "text-blue-100"}`}>{t.en}</p>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

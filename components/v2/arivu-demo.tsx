"use client";

import { useState } from "react";
import { arivuAgents } from "@/lib/arivu-demo";

/** Transcripts from the ARIVU voice-agent sandbox on the live site (new UI). */
export default function ArivuDemo() {
  const [active, setActive] = useState(0);
  const agent = arivuAgents[active];

  return (
    <div className="grid gap-2 rounded-[32px] bg-gray-100 p-2 md:grid-cols-12" data-reveal>
      <div className="p-5 md:col-span-4 md:p-6">
        <p className="text-sm text-gray-500">Choose an agent</p>
        <div role="tablist" aria-label="Voice agents" className="mt-4 space-y-1">
          {arivuAgents.map((a, i) => (
            <button
              key={a.name}
              role="tab"
              aria-selected={i === active}
              onClick={() => setActive(i)}
              className={`w-full rounded-2xl px-4 py-3 text-left transition ${i === active ? "bg-white shadow-sm ring-1 ring-gray-200" : "hover:bg-white/60"}`}
            >
              <span className="block text-[15px] text-gray-900">{a.name}</span>
              <span className="mt-0.5 block font-tamil text-xs text-gray-500">{a.subtitle}</span>
            </button>
          ))}
        </div>
        <p className="mt-6 text-xs leading-relaxed text-gray-500">Voice agents · Text to speech · Speech to text · Parse & grounding</p>
      </div>

      <div role="tabpanel" className="rounded-[26px] bg-white p-6 md:col-span-8 md:p-8">
        <div className="flex items-center justify-between">
          <p className="text-xs text-gray-500">Illustrative transcript</p>
          <span className="inline-flex items-center gap-2 text-xs text-gray-600">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
            {agent.persona}
          </span>
        </div>
        <ol className="mt-6 space-y-4">
          {agent.turns.map((t, i) => (
            <li key={i} className={`flex ${t.who === "agent" ? "justify-start" : "justify-end"}`}>
              <div className={`max-w-[85%] rounded-2xl px-4 py-3 ${t.who === "agent" ? "rounded-tl-sm bg-gray-100 text-gray-900" : "rounded-tr-sm bg-gray-900 text-white"}`}>
                <p className="font-tamil">{t.ta}</p>
                {t.en && <p className={`mt-1 text-sm ${t.who === "agent" ? "text-gray-500" : "text-gray-400"}`}>{t.en}</p>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

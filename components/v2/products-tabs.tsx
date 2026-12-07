"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { products } from "@/lib/site";
import { to } from "@/lib/v2";
import { Stage, Arrow } from "./ui";


export default function ProductsTabs() {
  const [i, setI] = useState(0);
  const p = products[i];
  return (
    <div className="grid gap-6 rounded-[32px] bg-gray-100 p-2 lg:grid-cols-12" data-reveal>
      <div className="p-4 md:p-6 lg:col-span-4">
        <ul role="tablist" aria-label="Products" className="space-y-1">
          {products.map((x, k) => (
            <li key={x.name}>
              <button
                role="tab"
                aria-selected={k === i}
                onClick={() => setI(k)}
                onMouseEnter={() => setI(k)}
                className={`w-full rounded-2xl px-4 py-3 text-left transition ${k === i ? "bg-white shadow-sm ring-1 ring-gray-200" : "hover:bg-white/60"}`}
              >
                <span className={`block text-[15px] ${k === i ? "text-gray-900" : "text-gray-600"}`}>{x.name}</span>
                {k === i && <span className="mt-0.5 block text-sm text-gray-500">{x.tagline}</span>}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="lg:col-span-8">
        <Stage className="h-full min-h-[440px] rounded-[26px]">
          <div className="absolute inset-0 flex flex-col justify-end p-5 md:p-8">
            <div key={p.name} className="grid gap-4 rounded-2xl bg-white/95 p-3 shadow-[0_30px_60px_-25px_rgba(28,26,21,0.5)] backdrop-blur md:grid-cols-5" role="tabpanel">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-gray-100 md:col-span-2">
                <Image src={p.image} alt="" fill sizes="(min-width: 768px) 20rem, 90vw" className="object-cover" />
              </div>
              <div className="flex flex-col justify-center p-2 md:col-span-3">
                <h3 className="font-serif text-2xl text-gray-900">{p.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{p.description}</p>
                <Link href={to(p.href)} className="group mt-4 inline-flex items-center gap-1.5 text-sm text-gray-900 underline-offset-4 hover:underline">
                  Explore {p.name.replace("™", "")} <Arrow />
                </Link>
              </div>
            </div>
          </div>
        </Stage>
      </div>
    </div>
  );
}

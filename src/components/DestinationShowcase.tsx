"use client";

import { useState } from "react";
import { ArrowRight, MapPin, Star } from "lucide-react";
import { DESTINATIONS, getWhatsAppUrl } from "@/data/anandData";

export default function DestinationShowcase() {
  const [activeIdx, setActiveIdx] = useState(2); // Default 03 (Kerala) in center like screenshot

  const prevIdx = (activeIdx - 1 + DESTINATIONS.length) % DESTINATIONS.length;
  const nextIdx = (activeIdx + 1) % DESTINATIONS.length;

  const prevDest = DESTINATIONS[prevIdx];
  const current = DESTINATIONS[activeIdx];
  const nextDest = DESTINATIONS[nextIdx];

  return (
    <section
      id="destinations"
      className="py-16 sm:py-24 bg-[#eef1f6] overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Heading Only (exact screenshot) */}
          <div className="lg:col-span-4">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0b1528] leading-[1.15]">
              Destinations For Unforgettable Journeys.
            </h2>
          </div>

          {/* Center Vertical 3-Card Stack (exact screenshot) */}
          <div className="lg:col-span-5 flex flex-col gap-3.5 items-center">
            {/* Top Peeking Card */}
            <button
              type="button"
              onClick={() => setActiveIdx(prevIdx)}
              className="w-full max-w-[340px] rounded-2xl bg-white/70 p-3.5 text-left opacity-60 hover:opacity-90 transition border border-white cursor-pointer"
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-1 text-[10px] font-semibold text-slate-500">
                    <Star className="h-3 w-3 fill-slate-400 text-slate-400" />
                    <span>{prevDest.rating}</span>
                  </div>
                  <p className="font-display text-sm font-bold text-[#0b1528] mt-0.5">
                    {prevDest.title}
                  </p>
                  <p className="flex items-center gap-1 text-[10px] text-slate-500 mt-0.5">
                    <MapPin className="h-3 w-3" />
                    {prevDest.location}
                  </p>
                </div>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#eef1f6] text-[#0b1528]">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </button>

            {/* Center Focused Card */}
            <div className="w-full max-w-[360px] rounded-2xl bg-white p-3 shadow-xl border border-slate-200/60 transition-all">
              <div className="h-44 sm:h-48 w-full overflow-hidden rounded-xl">
                <img
                  src={current.image}
                  alt={current.title}
                  className="h-full w-full object-cover transition duration-500"
                />
              </div>
              <div className="px-1.5 pt-3 pb-1 flex items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-1 text-[11px] font-semibold text-[#0b1528]">
                    <Star className="h-3 w-3 fill-[#0b1528] text-[#0b1528]" />
                    <span>{current.rating}</span>
                  </div>
                  <h3 className="font-display text-base font-bold text-[#0b1528] mt-0.5">
                    {current.title}
                  </h3>
                  <p className="flex items-center gap-1 text-[11px] text-slate-500 mt-0.5">
                    <MapPin className="h-3 w-3 text-[#1a4fff]" />
                    {current.location}
                  </p>
                </div>
                <a
                  href={getWhatsAppUrl(
                    `Hi Anand Tours & Travels, please share cab/package details for ${current.title}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Book ${current.title}`}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#eef1f6] text-[#0b1528] hover:bg-[#1a4fff] hover:text-white transition"
                >
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Bottom Peeking Card */}
            <button
              type="button"
              onClick={() => setActiveIdx(nextIdx)}
              className="w-full max-w-[340px] rounded-2xl bg-white/70 p-3 text-left opacity-70 hover:opacity-95 transition border border-white cursor-pointer"
            >
              <div className="h-20 w-full overflow-hidden rounded-xl">
                <img
                  src={nextDest.image}
                  alt={nextDest.title}
                  className="h-full w-full object-cover"
                />
              </div>
            </button>
          </div>

          {/* Right Minimal Index Selector (exact screenshot: 03 + horizontal line) */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            {DESTINATIONS.map((dest, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={dest.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className="group flex items-center gap-3 py-1 text-left cursor-pointer"
                >
                  <span
                    className={`w-6 font-display text-xs font-semibold transition ${
                      isActive ? "text-[#1a4fff]" : "text-transparent group-hover:text-slate-400"
                    }`}
                  >
                    {dest.index}
                  </span>
                  <div className="flex-1 border-b border-slate-300/80 pb-2">
                    <p
                      className={`text-xs transition truncate ${
                        isActive
                          ? "font-bold text-[#0b1528]"
                          : "font-medium text-slate-400 group-hover:text-slate-600"
                      }`}
                    >
                      {dest.title}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

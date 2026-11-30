"use client";

import { useState } from "react";
import { ArrowRight, MapPin, Star } from "lucide-react";
import { DESTINATIONS, getWhatsAppUrl } from "@/data/anandData";

export default function DestinationShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = DESTINATIONS[activeIdx];

  return (
    <section
      id="destinations"
      className="py-16 sm:py-24 bg-[#f4f6fb]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Heading (Image 1) */}
          <div className="lg:col-span-4">
            <span className="inline-block rounded-full bg-[#1a4fff]/10 px-3.5 py-1 text-xs font-semibold text-[#1a4fff] mb-4">
              Top Destinations
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#071426] leading-tight">
              Destinations For Unforgettable Journeys.
            </h2>
            <p className="mt-4 text-sm text-slate-600 leading-relaxed">
              Whether it&apos;s a weekend coastal drive from Pondicherry or a
              5-day family holiday across Kerala and Goa, every route is planned
              with reliable AC vehicles and experienced drivers.
            </p>
            <a
              href={getWhatsAppUrl(
                `Hi Anand Tours & Travels, I'd like to plan a trip to ${current.title}.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#071426] px-5 py-3 text-xs font-semibold text-white transition hover:bg-[#1a4fff]"
            >
              <span>Plan {current.title.split(" ")[0]} Trip</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Center Featured Destination Card (Image 1) */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-white p-3.5 shadow-xl border border-slate-200/70 transition-all">
              <div className="relative h-64 sm:h-72 w-full overflow-hidden rounded-2xl">
                <img
                  src={current.image}
                  alt={current.title}
                  className="h-full w-full object-cover transition duration-500"
                />
                <span className="absolute top-3 left-3 rounded-full bg-[#071426]/80 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                  {current.tag}
                </span>
              </div>

              <div className="p-3 sm:p-4 flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-1 text-xs font-semibold text-amber-500 mb-1">
                    <Star className="h-3.5 w-3.5 fill-current" />
                    <span>{current.rating}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#071426]">
                    {current.title}
                  </h3>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                    <MapPin className="h-3.5 w-3.5 text-[#1a4fff]" />
                    {current.location}
                  </p>
                  <p className="mt-2.5 text-xs text-slate-600 leading-relaxed">
                    {current.description}
                  </p>
                </div>

                <a
                  href={getWhatsAppUrl(
                    `Hi Anand Tours & Travels, please share cab/package details for ${current.title}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Book ${current.title}`}
                  className="shrink-0 flex h-10 w-10 items-center justify-center rounded-full bg-[#f4f6fb] text-[#071426] hover:bg-[#1a4fff] hover:text-white transition"
                >
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Numbered Index Selector (Image 1 signature: 01 - 05) */}
          <div className="lg:col-span-3 flex flex-col gap-2">
            {DESTINATIONS.map((dest, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={dest.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-left transition cursor-pointer ${
                    isActive
                      ? "bg-white shadow-md border border-[#1a4fff]/25"
                      : "hover:bg-white/60 text-slate-400"
                  }`}
                >
                  <span
                    className={`font-display text-sm font-bold ${
                      isActive ? "text-[#1a4fff]" : "text-slate-400"
                    }`}
                  >
                    {dest.index}
                  </span>
                  <span className="h-px flex-1 bg-slate-200" />
                  <span
                    className={`text-xs font-semibold truncate max-w-[150px] ${
                      isActive ? "text-[#071426]" : "text-slate-400"
                    }`}
                  >
                    {dest.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

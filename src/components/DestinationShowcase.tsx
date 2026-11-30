"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ChevronDown, ChevronUp, MapPin, Star } from "lucide-react";
import { DESTINATIONS, getWhatsAppUrl } from "@/data/anandData";

gsap.registerPlugin(ScrollTrigger);

export default function DestinationShowcase() {
  const [activeIdx, setActiveIdx] = useState(2);
  const sectionRef = useRef<HTMLElement>(null);
  const centerCardRef = useRef<HTMLDivElement>(null);
  const topCardRef = useRef<HTMLButtonElement>(null);
  const bottomCardRef = useRef<HTMLButtonElement>(null);

  const prevIdx = (activeIdx - 1 + DESTINATIONS.length) % DESTINATIONS.length;
  const nextIdx = (activeIdx + 1) % DESTINATIONS.length;

  const prevDest = DESTINATIONS[prevIdx];
  const current = DESTINATIONS[activeIdx];
  const nextDest = DESTINATIONS[nextIdx];

  // Scroll-driven destination progression + entrance
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!sectionRef.current) return;

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 40%",
        end: "bottom 60%",
        scrub: true,
        onUpdate: (self) => {
          const idx = Math.min(
            DESTINATIONS.length - 1,
            Math.floor(self.progress * DESTINATIONS.length)
          );
          setActiveIdx((prev) => (prev !== idx ? idx : prev));
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Crisp GSAP deck motion whenever activeIdx changes
  useEffect(() => {
    if (centerCardRef.current) {
      gsap.fromTo(
        centerCardRef.current,
        { y: 18, scale: 0.96, opacity: 0.75 },
        { y: 0, scale: 1, opacity: 1, duration: 0.45, ease: "power3.out" }
      );
    }
    if (topCardRef.current) {
      gsap.fromTo(
        topCardRef.current,
        { y: 10, opacity: 0.4 },
        { y: 0, opacity: 0.65, duration: 0.4, ease: "power2.out" }
      );
    }
    if (bottomCardRef.current) {
      gsap.fromTo(
        bottomCardRef.current,
        { y: -10, opacity: 0.4 },
        { y: 0, opacity: 0.75, duration: 0.4, ease: "power2.out" }
      );
    }
  }, [activeIdx]);

  return (
    <section
      ref={sectionRef}
      id="destinations"
      className="py-20 sm:py-28 bg-[#eef1f6] overflow-hidden"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Heading + Scroll Controls */}
          <div className="lg:col-span-4">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0b1528] leading-[1.15]">
              Destinations For Unforgettable Journeys.
            </h2>
            <p className="mt-3 text-xs text-slate-500">
              Scroll or click through our top South India &amp; Pondicherry escapes.
            </p>
            <div className="mt-5 flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous destination"
                onClick={() => setActiveIdx(prevIdx)}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#0b1528] shadow-sm border border-slate-200 hover:bg-[#3f45f4] hover:text-white transition cursor-pointer"
              >
                <ChevronUp className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next destination"
                onClick={() => setActiveIdx(nextIdx)}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#0b1528] shadow-sm border border-slate-200 hover:bg-[#3f45f4] hover:text-white transition cursor-pointer"
              >
                <ChevronDown className="h-4 w-4" />
              </button>
              <span className="ml-2 font-display text-xs font-semibold text-[#3f45f4]">
                {current.index} / 0{DESTINATIONS.length}
              </span>
            </div>
          </div>

          {/* Center Vertical Scrollable 3-Card Deck */}
          <div className="lg:col-span-5 flex flex-col gap-3.5 items-center">
            {/* Top Peeking Card */}
            <button
              ref={topCardRef}
              type="button"
              onClick={() => setActiveIdx(prevIdx)}
              className="w-full max-w-[340px] scale-95 rounded-2xl bg-white/75 p-3.5 text-left opacity-65 hover:opacity-95 transition border border-white shadow-sm cursor-pointer"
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
            <div
              ref={centerCardRef}
              className="w-full max-w-[370px] rounded-2xl bg-white p-3 shadow-2xl border border-slate-200/70"
            >
              <div className="h-44 sm:h-52 w-full overflow-hidden rounded-xl">
                <img
                  src={current.image}
                  alt={current.title}
                  className="h-full w-full object-cover transition duration-700 hover:scale-105"
                />
              </div>
              <div className="px-1.5 pt-3 pb-1 flex items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-1 text-[11px] font-semibold text-[#0b1528]">
                    <Star className="h-3 w-3 fill-[#3f45f4] text-[#3f45f4]" />
                    <span>{current.rating}</span>
                  </div>
                  <h3 className="font-display text-base font-bold text-[#0b1528] mt-0.5">
                    {current.title}
                  </h3>
                  <p className="flex items-center gap-1 text-[11px] text-slate-500 mt-0.5">
                    <MapPin className="h-3 w-3 text-[#3f45f4]" />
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
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#eef1f6] text-[#0b1528] hover:bg-[#3f45f4] hover:text-white transition"
                >
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Bottom Peeking Card */}
            <button
              ref={bottomCardRef}
              type="button"
              onClick={() => setActiveIdx(nextIdx)}
              className="w-full max-w-[340px] scale-95 rounded-2xl bg-white/75 p-3 text-left opacity-75 hover:opacity-95 transition border border-white shadow-sm cursor-pointer"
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

          {/* Right Minimal Index Selector */}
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
                      isActive
                        ? "text-[#3f45f4]"
                        : "text-transparent group-hover:text-slate-400"
                    }`}
                  >
                    {dest.index}
                  </span>
                  <div
                    className={`flex-1 border-b pb-2 transition ${
                      isActive ? "border-[#3f45f4]" : "border-slate-300/80"
                    }`}
                  >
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

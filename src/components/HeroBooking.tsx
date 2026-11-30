"use client";

import { ArrowRight, Play } from "lucide-react";
import { getWhatsAppUrl } from "@/data/anandData";

export default function HeroBooking() {
  return (
    <section
      id="home"
      className="relative min-h-[640px] sm:min-h-[700px] lg:min-h-[740px] w-full overflow-hidden bg-[#1e5cb8] pt-20 pb-12 sm:pb-16 flex flex-col justify-between"
    >
      {/* Background Scenic Image + Blue Sky/Navy Gradient */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/hero-travel.jpg')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#2c7be5]/55 via-[#18488f]/35 to-[#061326]/85" />

      {/* Giant Edge-to-Edge Translucent Display Wordmark */}
      <div
        aria-hidden="true"
        className="hero-wordmark pointer-events-none select-none relative z-10 w-full overflow-hidden pt-4 sm:pt-2"
      >
        <p className="font-display text-[21vw] sm:text-[18.5vw] lg:text-[215px] font-bold leading-[0.82] tracking-tighter text-white/80 text-center mix-blend-overlay">
          Anand
        </p>
      </div>

      {/* Bottom Split: Left Headline + CTA | Right Floating Video/Story Card */}
      <div className="relative z-20 mx-auto w-full max-w-7xl px-4 sm:px-8 lg:px-12 mt-auto pt-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          {/* Left Headline + Pill CTA */}
          <div className="hero-stagger max-w-lg text-white">
            <h1 className="font-display text-2xl sm:text-4xl lg:text-[38px] font-medium leading-[1.16] tracking-tight">
              Tailored journeys for travelers who want more than a standard trip.
            </h1>
            <a
              href="#destinations"
              className="bg-anand-gradient mt-6 inline-flex items-center gap-3 rounded-full pl-5 pr-2 py-2 text-xs font-semibold text-white shadow-xl transition"
            >
              <span>Explore Destination</span>
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#ff4d00]">
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </a>
          </div>

          {/* Right Floating White Preview Card */}
          <a
            href={getWhatsAppUrl(
              "Hi Anand Tours & Travels, I'd like to plan my next trip from Pondicherry."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="hero-stagger group w-full max-w-[235px] rounded-2xl bg-white p-2.5 text-[#0b1528] shadow-2xl transition hover:-translate-y-1"
          >
            <div className="px-1.5 pt-1 pb-2 text-center">
              <p className="text-[11px] font-bold text-[#0b1528]">
                • Plan your next vacation
              </p>
              <p className="mt-0.5 text-[9px] text-slate-500 leading-tight">
                Affordable cab rentals, tourist buses, and curated stays across
                South India.
              </p>
            </div>
            <div className="relative h-32 w-full overflow-hidden rounded-xl">
              <img
                src="/images/pondicherry-promenade.jpg"
                alt="Pondicherry Promenade"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#061326]/50 via-transparent to-transparent flex items-center justify-center">
                <span className="bg-anand-gradient flex h-9 w-9 items-center justify-center rounded-full text-white shadow-md transition group-hover:scale-110">
                  <Play className="h-3.5 w-3.5 fill-current ml-0.5" />
                </span>
              </div>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}

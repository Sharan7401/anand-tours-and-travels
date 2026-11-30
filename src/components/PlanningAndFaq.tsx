"use client";

import { useState } from "react";
import { ArrowRight, ChevronRight, Minus, Plus } from "lucide-react";
import {
  PLANNING_SERVICES,
  TESTIMONIALS,
  getWhatsAppUrl,
} from "@/data/anandData";

export function ServicesAccordion() {
  const [openIdx, setOpenIdx] = useState(1);

  return (
    <section id="services" className="py-16 sm:py-24 bg-[#eef1f6]">
      <div className="mx-auto max-w-6xl px-4 sm:px-8 lg:px-12">
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="inline-block rounded-full bg-white px-3.5 py-1 text-[11px] font-medium text-slate-600 shadow-xs border border-slate-200/70 mb-3">
            Our Services
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#0b1528] leading-snug">
            Travel planning services for every kind of meaningful escape.
          </h2>
        </div>

        {/* Full-width Accordion Rows (exact screenshot layout) */}
        <div className="flex flex-col gap-3">
          {PLANNING_SERVICES.map((service, idx) => {
            const isOpen = idx === openIdx;
            if (isOpen) {
              return (
                <div
                  key={service.id}
                  className="rounded-2xl bg-white p-5 sm:p-7 shadow-md border border-slate-200/70 transition-all"
                >
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                    <div className="md:col-span-7">
                      <button
                        type="button"
                        onClick={() => setOpenIdx(idx)}
                        className="flex items-center gap-2 text-left cursor-pointer"
                      >
                        <Minus className="h-3.5 w-3.5 text-slate-400" />
                        <h3 className="font-display text-base sm:text-lg font-semibold text-[#0b1528]">
                          {service.title}
                        </h3>
                      </button>
                      <p className="mt-2.5 pl-5 text-xs sm:text-sm text-slate-500 leading-relaxed max-w-md">
                        {service.description}
                      </p>
                      <div className="mt-5 pl-5">
                        <a
                          href={getWhatsAppUrl(
                            `Hi Anand Tours & Travels, I'd like to enquire about ${service.title}.`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2.5 rounded-full bg-[#1a4fff] pl-4 pr-1.5 py-1.5 text-xs font-semibold text-white transition hover:bg-[#061326]"
                        >
                          <span>{service.cta}</span>
                          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#1a4fff]">
                            <ArrowRight className="h-3.5 w-3.5" />
                          </span>
                        </a>
                      </div>
                    </div>

                    <div className="md:col-span-5 flex md:justify-end">
                      <div className="h-40 w-full md:w-64 overflow-hidden rounded-xl">
                        <img
                          src={service.image}
                          alt={service.title}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <button
                key={service.id}
                type="button"
                onClick={() => setOpenIdx(idx)}
                className="flex w-full items-center justify-between rounded-xl bg-white/55 px-5 py-4 text-left border border-slate-200/70 hover:bg-white transition cursor-pointer"
              >
                <span className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-[#0b1528]">
                  <Plus className="h-3.5 w-3.5 text-slate-400" />
                  {service.title}
                </span>
                <Plus className="h-3.5 w-3.5 text-slate-400" />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function TestimonialsSection() {
  const [idx, setIdx] = useState(0);
  const current = TESTIMONIALS[idx];

  const next = () => setIdx((i) => (i + 1) % TESTIMONIALS.length);

  return (
    <section className="py-16 sm:py-24 bg-[#eef1f6]">
      <div className="mx-auto max-w-5xl px-4 sm:px-8 lg:px-12">
        <div className="text-center max-w-md mx-auto mb-10">
          <span className="inline-block rounded-full bg-white px-3.5 py-1 text-[11px] font-medium text-slate-600 shadow-xs border border-slate-200/70 mb-3">
            Testimonials
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#0b1528]">
            From first idea to finished itinerary.
          </h2>
        </div>

        {/* Split White Testimonial Card (exact screenshot layout) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
          <div className="md:col-span-4 overflow-hidden rounded-2xl bg-white p-2 shadow-sm border border-slate-200/60">
            <img
              src="/images/pondicherry-promenade.jpg"
              alt={current.name}
              className="h-56 md:h-full w-full rounded-xl object-cover"
            />
          </div>

          <div className="md:col-span-8 rounded-2xl bg-white p-6 sm:p-8 shadow-sm border border-slate-200/60 flex flex-col justify-between">
            <div className="flex items-start justify-between gap-4">
              <p className="text-sm sm:text-base font-medium leading-relaxed text-[#0b1528]">
                &ldquo;{current.quote}&rdquo;
              </p>
              <button
                type="button"
                aria-label="Next testimonial"
                onClick={next}
                className="shrink-0 flex h-8 w-8 items-center justify-center rounded-full bg-[#eef1f6] text-[#0b1528] hover:bg-[#1a4fff] hover:text-white transition cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-8 pt-4 border-t border-slate-100">
              <p className="font-display text-xs font-bold text-[#0b1528]">
                {current.name}
              </p>
              <p className="text-[11px] text-slate-400 mt-0.5">
                {current.location}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

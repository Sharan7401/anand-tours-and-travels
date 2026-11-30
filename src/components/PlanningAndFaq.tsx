"use client";

import { useState } from "react";
import { ArrowRight, ChevronRight, Minus, Play, Plus, Star, X } from "lucide-react";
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
                          className="bg-anand-gradient inline-flex items-center gap-2.5 rounded-full pl-4 pr-1.5 py-1.5 text-xs font-semibold text-white transition shadow-md"
                        >
                          <span>{service.cta}</span>
                          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#ff4d00]">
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
  const [videoOpen, setVideoOpen] = useState(false);
  const current = TESTIMONIALS[idx];

  const next = () => setIdx((i) => (i + 1) % TESTIMONIALS.length);

  return (
    <section className="py-16 sm:py-24 bg-[#eef1f6]">
      <div className="mx-auto max-w-5xl px-4 sm:px-8 lg:px-12">
        <div className="text-center max-w-md mx-auto mb-10">
          <span className="inline-block rounded-full bg-white px-3.5 py-1 text-[11px] font-medium text-[#1a4fff] shadow-xs border border-slate-200/70 mb-3">
            Video Testimonials
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#0b1528]">
            From first idea to finished itinerary.
          </h2>
        </div>

        {/* Split Video Testimonial Card */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
          <button
            type="button"
            onClick={() => setVideoOpen(true)}
            className="group relative md:col-span-4 overflow-hidden rounded-2xl bg-[#061326] p-2 shadow-lg border border-slate-200/60 text-left cursor-pointer"
          >
            <div className="relative h-60 md:h-full w-full overflow-hidden rounded-xl">
              <img
                src="/images/pondicherry-promenade.jpg"
                alt={current.name}
                className="h-full w-full object-cover opacity-85 transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#061326]/90 via-[#061326]/20 to-transparent" />
              <span className="absolute top-3 left-3 rounded-full bg-[#061326]/75 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur-md">
                ▶ 0:48 Story
              </span>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="bg-anand-gradient flex h-12 w-12 items-center justify-center rounded-full text-white shadow-2xl transition group-hover:scale-110">
                  <Play className="h-5 w-5 fill-current ml-0.5" />
                </span>
              </div>
              <div className="absolute bottom-3 left-3 right-3 text-white">
                <p className="font-display text-xs font-bold">{current.name}</p>
                <p className="text-[10px] text-white/75">{current.location}</p>
              </div>
            </div>
          </button>

          <div className="md:col-span-8 rounded-2xl bg-white p-6 sm:p-8 shadow-sm border border-slate-200/60 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 mb-4">
                <div className="flex items-center gap-1 text-[#ff4d00]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <button
                  type="button"
                  aria-label="Next testimonial"
                  onClick={next}
                  className="shrink-0 flex h-8 w-8 items-center justify-center rounded-full bg-[#eef1f6] text-[#0b1528] hover:bg-[#1a4fff] hover:text-white transition cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
              <p className="text-sm sm:text-base font-medium leading-relaxed text-[#0b1528]">
                &ldquo;{current.quote}&rdquo;
              </p>
            </div>

            <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between">
              <div>
                <p className="font-display text-xs font-bold text-[#0b1528]">
                  {current.name}
                </p>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  {current.location}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setVideoOpen(true)}
                className="text-xs font-semibold text-[#1a4fff] hover:underline cursor-pointer"
              >
                Watch Story →
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Video Story Preview Modal */}
      {videoOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#061326]/85 p-4 backdrop-blur-sm">
          <div className="relative w-full max-w-lg rounded-3xl bg-[#0c1d38] p-6 text-white border border-white/15 shadow-2xl">
            <button
              type="button"
              onClick={() => setVideoOpen(false)}
              className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#ff7a1a]">
              Traveler Story • {current.location}
            </p>
            <h3 className="mt-1 font-display text-lg font-bold">
              {current.name}
            </h3>
            <div className="mt-4 relative h-56 overflow-hidden rounded-2xl">
              <img
                src="/images/kerala-munnar.jpg"
                alt={current.name}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-[#061326]/45 flex items-center justify-center p-6 text-center">
                <p className="text-sm font-medium text-white leading-relaxed">
                  &ldquo;{current.quote}&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

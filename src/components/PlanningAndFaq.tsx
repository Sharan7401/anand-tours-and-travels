"use client";

import { useState } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  Minus,
  Plus,
  Star,
} from "lucide-react";
import {
  FAQS,
  PLANNING_SERVICES,
  TESTIMONIALS,
  getWhatsAppUrl,
} from "@/data/anandData";

export function ServicesAccordion() {
  const [openIdx, setOpenIdx] = useState(0);
  const activeService = PLANNING_SERVICES[openIdx];

  return (
    <section id="services" className="py-16 sm:py-24 bg-[#f4f6fb]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block rounded-full bg-white px-3.5 py-1 text-xs font-semibold text-[#1a4fff] shadow-sm border border-slate-200/70 mb-3">
            Our Services
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#071426]">
            Travel planning services for every kind of meaningful escape.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Accordion */}
          <div className="lg:col-span-7 flex flex-col gap-3">
            {PLANNING_SERVICES.map((service, idx) => {
              const isOpen = idx === openIdx;
              return (
                <div
                  key={service.id}
                  className={`rounded-2xl transition-all border ${
                    isOpen
                      ? "bg-white border-[#1a4fff]/20 shadow-lg"
                      : "bg-white/70 border-slate-200/80 hover:bg-white"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIdx(idx)}
                    className="flex w-full items-center justify-between px-6 py-4 text-left cursor-pointer"
                  >
                    <span className="font-display text-base font-bold text-[#071426]">
                      {service.title}
                    </span>
                    <span
                      className={`flex h-7 w-7 items-center justify-center rounded-full ${
                        isOpen
                          ? "bg-[#1a4fff] text-white"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="h-3.5 w-3.5" />
                      ) : (
                        <Plus className="h-3.5 w-3.5" />
                      )}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5">
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {service.description}
                      </p>
                      <a
                        href={getWhatsAppUrl(
                          `Hi Anand Tours & Travels, I want to enquire about ${service.title}.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#1a4fff] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#071426]"
                      >
                        <span>{service.cta}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Live Preview Image */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-white p-3 shadow-xl border border-slate-200/70">
              <div className="relative h-72 sm:h-80 w-full overflow-hidden rounded-2xl">
                <img
                  src={activeService.image}
                  alt={activeService.title}
                  className="h-full w-full object-cover transition duration-500"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#071426]/85 to-transparent p-5 text-white">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#facc15]">
                    Anand Tours &amp; Travels
                  </p>
                  <p className="font-display text-lg font-bold">
                    {activeService.title}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function TestimonialsSection() {
  const [idx, setIdx] = useState(0);
  const current = TESTIMONIALS[idx];

  const prev = () =>
    setIdx((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setIdx((i) => (i + 1) % TESTIMONIALS.length);

  return (
    <section className="relative overflow-hidden bg-[#071426] py-16 sm:py-24 text-white">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-15"
        style={{ backgroundImage: "url('/images/hero-travel.jpg')" }}
      />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-block rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold text-[#facc15] border border-white/15 mb-3">
            What Our Travelers Say
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
            Real Stories. Happy Travelers.
          </h2>
          <p className="mt-2 text-sm text-white/70">
            From first inquiry to finished itinerary — hear from families,
            colleges, and corporate groups across South India.
          </p>
        </div>

        <div className="mx-auto max-w-3xl rounded-3xl bg-white p-6 sm:p-10 text-[#071426] shadow-2xl">
          <div className="flex items-center gap-1 text-amber-400 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-current" />
            ))}
          </div>
          <p className="text-base sm:text-lg font-medium leading-relaxed text-slate-700">
            &ldquo;{current.quote}&rdquo;
          </p>
          <div className="mt-6 flex items-center justify-between gap-4 border-t border-slate-100 pt-5">
            <div>
              <p className="font-display text-sm font-bold text-[#071426]">
                {current.name}
              </p>
              <p className="text-xs text-slate-500">{current.location}</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={prev}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-600 hover:bg-[#1a4fff] hover:text-white hover:border-[#1a4fff] transition cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next testimonial"
                onClick={next}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-600 hover:bg-[#1a4fff] hover:text-white hover:border-[#1a4fff] transition cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Intro Card (Image 2 FAQ style) */}
          <div className="lg:col-span-4">
            <span className="inline-block rounded-full bg-[#1a4fff]/10 px-3.5 py-1 text-xs font-semibold text-[#1a4fff] mb-3">
              Frequently Asked Questions
            </span>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#071426]">
              Quick Answers
            </h2>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed">
              Everything you need to know about cab rentals, tourist bus
              bookings, and Pondicherry holiday packages.
            </p>
            <div className="mt-6 rounded-3xl bg-[#f4f6fb] p-6 border border-slate-200/70 flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#1a4fff] text-white">
                <HelpCircle className="h-6 w-6" />
              </div>
              <div>
                <p className="font-display text-sm font-bold text-[#071426]">
                  Still have a question?
                </p>
                <a
                  href={getWhatsAppUrl(
                    "Hi Anand Tours & Travels, I have a quick question about booking."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-[#1a4fff] hover:underline"
                >
                  Chat on WhatsApp →
                </a>
              </div>
            </div>
          </div>

          {/* Right Accordion */}
          <div className="lg:col-span-8 flex flex-col gap-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-2xl border border-slate-200 bg-[#f4f6fb]/60 transition"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left cursor-pointer"
                  >
                    <span className="font-display text-sm sm:text-base font-semibold text-[#071426]">
                      {faq.q}
                    </span>
                    <span className="shrink-0 text-[#1a4fff]">
                      {isOpen ? (
                        <Minus className="h-4 w-4" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="px-6 pb-5 text-sm text-slate-600 leading-relaxed">
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

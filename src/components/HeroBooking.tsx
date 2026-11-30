"use client";

import { useState } from "react";
import {
  ArrowRight,
  Calendar,
  Car,
  MapPin,
  Play,
  ShieldCheck,
} from "lucide-react";
import { CONTACT, getWhatsAppUrl } from "@/data/anandData";

const TRIP_TABS = ["Cab Rental", "Bus & Van", "Tour Package"] as const;

const VEHICLES = [
  "Swift Dzire (4+1)",
  "Toyota Etios (4+1)",
  "Innova Crysta (7+1)",
  "Tempo Traveller (12-17)",
  "Luxury Tourist Bus (35-50)",
];

export default function HeroBooking() {
  const [tripType, setTripType] = useState<(typeof TRIP_TABS)[number]>("Cab Rental");
  const [pickup, setPickup] = useState("Pondicherry");
  const [drop, setDrop] = useState("Chennai Airport");
  const [date, setDate] = useState("");
  const [vehicle, setVehicle] = useState("Innova Crysta (7+1)");

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Hi Anand Tours & Travels! I'd like to enquire:\n• Service: ${tripType}\n• Pickup: ${pickup || "Pondicherry"}\n• Drop / Destination: ${drop || "Not specified"}\n• Date: ${date || "Flexible"}\n• Vehicle: ${vehicle}`;
    window.open(getWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="home"
      className="relative min-h-[760px] lg:min-h-[820px] w-full overflow-hidden bg-[#071426] pt-24 pb-12 sm:pb-16 flex flex-col justify-between"
    >
      {/* Background Image + Gradient Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/hero-travel.jpg')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0b4ea2]/65 via-[#071426]/45 to-[#071426]/95" />

      {/* Oversized Translucent Background Display Wordmark (Image 1 signature) */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-2 sm:pt-4"
      >
        <p className="font-display text-[17vw] sm:text-[14vw] lg:text-[175px] font-extrabold leading-[0.82] tracking-tighter text-white/30 text-center">
          ANAND
        </p>
      </div>

      {/* Main Hero Content */}
      <div className="relative z-20 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 -mt-4 sm:-mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          {/* Left Editorial Headline */}
          <div className="lg:col-span-7 text-white">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-widest text-white backdrop-blur-md border border-white/20 mb-4">
              <ShieldCheck className="h-3.5 w-3.5 text-[#facc15]" />
              <span>Pondicherry • Safe • Comfortable • On Time</span>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl lg:text-[54px] font-bold leading-[1.08] tracking-tight">
              Tailored journeys &amp; reliable fleet across South India.
            </h1>
            <p className="mt-4 max-w-xl text-sm sm:text-base text-white/85 leading-relaxed">
              From Pondicherry city cabs and Chennai airport transfers to
              50-seater luxury tourist buses and all-inclusive Goa &amp; Kerala
              holiday packages.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#packages"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-xs sm:text-sm font-semibold text-[#071426] shadow-lg transition hover:bg-[#facc15]"
              >
                <span>Explore Tour Packages</span>
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#1a4fff] text-white">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </a>
              <a
                href={`tel:+${CONTACT.phoneRaw}`}
                className="inline-flex items-center gap-2 rounded-full bg-white/15 px-5 py-3 text-xs sm:text-sm font-semibold text-white backdrop-blur-md border border-white/25 transition hover:bg-white/25"
              >
                Call {CONTACT.phoneDisplay}
              </a>
            </div>
          </div>

          {/* Right Floating Story Card (Image 1) */}
          <div className="lg:col-span-5 flex lg:justify-end">
            <a
              href="#destinations"
              className="group w-full max-w-[270px] rounded-3xl bg-white/95 p-3.5 text-[#071426] shadow-2xl backdrop-blur-md transition hover:-translate-y-1"
            >
              <div className="flex items-center justify-between px-1 pb-2.5">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#1a4fff]">
                    Plan your next trip
                  </p>
                  <p className="text-[11px] text-slate-500">
                    Cabs, Buses &amp; Packages
                  </p>
                </div>
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
              </div>
              <div className="relative h-36 w-full overflow-hidden rounded-2xl">
                <img
                  src="/images/pondicherry-promenade.jpg"
                  alt="Pondicherry Promenade and Heritage Town"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-[#1a4fff] shadow-lg transition group-hover:scale-110">
                    <Play className="h-4 w-4 fill-current ml-0.5" />
                  </span>
                </div>
              </div>
            </a>
          </div>
        </div>

        {/* Bottom Inline Booking Bar (Image 2 signature) */}
        <form
          onSubmit={handleBook}
          className="mt-10 rounded-3xl bg-white p-4 sm:p-5 shadow-2xl border border-slate-200/80"
        >
          {/* Trip Type Tabs */}
          <div className="flex flex-wrap items-center gap-2 border-b border-slate-100 pb-3.5 mb-4">
            {TRIP_TABS.map((tab) => {
              const active = tripType === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setTripType(tab)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                    active
                      ? "bg-[#071426] text-white shadow-sm"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
            <span className="ml-auto hidden sm:inline text-xs font-medium text-slate-500">
              Instant confirmation via WhatsApp • Heritage Town, Pondicherry
            </span>
          </div>

          {/* Fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end">
            <label className="block rounded-2xl bg-[#f4f6fb] px-3.5 py-2.5 border border-slate-200/70">
              <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                <MapPin className="h-3.5 w-3.5 text-[#1a4fff]" />
                Pickup
              </span>
              <input
                type="text"
                value={pickup}
                onChange={(e) => setPickup(e.target.value)}
                placeholder="Pondicherry"
                className="mt-1 w-full bg-transparent text-sm font-semibold text-[#071426] focus:outline-none"
              />
            </label>

            <label className="block rounded-2xl bg-[#f4f6fb] px-3.5 py-2.5 border border-slate-200/70">
              <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                <MapPin className="h-3.5 w-3.5 text-[#1a4fff]" />
                Drop / Destination
              </span>
              <input
                type="text"
                value={drop}
                onChange={(e) => setDrop(e.target.value)}
                placeholder="Chennai, Goa, Kerala..."
                className="mt-1 w-full bg-transparent text-sm font-semibold text-[#071426] focus:outline-none"
              />
            </label>

            <label className="block rounded-2xl bg-[#f4f6fb] px-3.5 py-2.5 border border-slate-200/70">
              <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                <Calendar className="h-3.5 w-3.5 text-[#1a4fff]" />
                Travel Date
              </span>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="mt-1 w-full bg-transparent text-sm font-semibold text-[#071426] focus:outline-none"
              />
            </label>

            <label className="block rounded-2xl bg-[#f4f6fb] px-3.5 py-2.5 border border-slate-200/70">
              <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                <Car className="h-3.5 w-3.5 text-[#1a4fff]" />
                Vehicle
              </span>
              <select
                value={vehicle}
                onChange={(e) => setVehicle(e.target.value)}
                className="mt-1 w-full bg-transparent text-sm font-semibold text-[#071426] focus:outline-none"
              >
                {VEHICLES.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </label>

            <button
              type="submit"
              className="flex h-[58px] w-full items-center justify-center gap-2 rounded-2xl bg-[#facc15] px-5 text-sm font-bold text-[#071426] shadow-md transition hover:bg-[#eab308] cursor-pointer"
            >
              <span>Check Availability</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

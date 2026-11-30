"use client";

import { useRef, useState } from "react";
import {
  ArrowRight,
  BadgeIndianRupee,
  Calendar,
  Car,
  ChevronLeft,
  ChevronRight,
  Headphones,
  HelpCircle,
  Mail,
  MapPin,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import {
  CONTACT,
  DESTINATIONS,
  POPULAR_ROUTES,
  TESTIMONIALS,
  getWhatsAppUrl,
} from "@/data/anandData";

export interface VehicleOption {
  id: string;
  name: string;
  seats: string;
  luggage: string;
  features: string[];
  rate: string;
  rating: string;
  image: string;
}

interface TransportBookingPageProps {
  mode: "bus" | "cabs";
  eyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  whyTitle: string;
  whySubtitle: string;
  fleetTitle: string;
  fleetSubtitle: string;
  ctaBannerTitle: string;
  ctaButtonLabel: string;
  vehicles: VehicleOption[];
  faqs: { q: string; a: string }[];
}

const PILLARS = [
  {
    icon: ShieldCheck,
    title: "Safe & Reliable",
    desc: "Verified local drivers and regularly inspected vehicles.",
  },
  {
    icon: Sparkles,
    title: "Comfortable Seats",
    desc: "Spacious AC cabins, push-back seats & clean interiors.",
  },
  {
    icon: BadgeIndianRupee,
    title: "Best Prices",
    desc: "Transparent Pondicherry tariffs with zero hidden charges.",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    desc: "Instant WhatsApp & phone dispatch anytime you travel.",
  },
];

const MORE_SERVICES = [
  {
    title: "Instant WhatsApp & Phone Booking",
    desc: "Book your cab or tourist bus in under 60 seconds with transparent confirmation.",
  },
  {
    title: "Punctual Airport & Station Pickups",
    desc: "On-time transfers between Pondicherry and Chennai, Bangalore, or Trichy.",
  },
  {
    title: "Flexible Outstation & Multi-Day Plans",
    desc: "Customizable itineraries for weddings, college tours, and family holidays.",
  },
  {
    title: "Zero Hidden Charges",
    desc: "Clear per-km and package quotes upfront before your trip begins.",
  },
];

export default function TransportBookingPage({
  mode,
  eyebrow,
  heroTitle,
  heroSubtitle,
  whyTitle,
  whySubtitle,
  fleetTitle,
  fleetSubtitle,
  ctaBannerTitle,
  ctaButtonLabel,
  vehicles,
  faqs,
}: TransportBookingPageProps) {
  const [tripType, setTripType] = useState<"One Way" | "Round Trip">("One Way");
  const [from, setFrom] = useState("Pondicherry");
  const [to, setTo] = useState(mode === "bus" ? "Kodaikanal / Munnar" : "Chennai Airport");
  const [date, setDate] = useState("");
  const [selectedVehicle, setSelectedVehicle] = useState(vehicles[0]?.name || "");
  const [activeCutoutIdx, setActiveCutoutIdx] = useState(0);
  const stripRef = useRef<HTMLDivElement>(null);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [submitting, setSubmitting] = useState(false);
  const [bookingReceipt, setBookingReceipt] = useState<{
    bookingId: string;
    whatsappUrl: string;
    mailtoUrl: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          serviceType: mode === "bus" ? "Bus & Van" : "Cab Rental",
          itemTitle: `${tripType} - ${selectedVehicle}`,
          from,
          to,
          date,
          vehicle: selectedVehicle,
          name: customerName || "Website Guest",
          phone: customerPhone || CONTACT.phoneDisplay,
        }),
      });
      const data = await res.json();
      if (data.ok) {
        setBookingReceipt({
          bookingId: data.bookingId,
          whatsappUrl: data.whatsappUrl,
          mailtoUrl: data.mailtoUrl,
        });
      }
    } finally {
      setSubmitting(false);
    }
  };

  const activeCutout = vehicles[activeCutoutIdx] || vehicles[0];

  const scrollStrip = (dir: -1 | 1) => {
    if (stripRef.current) {
      stripRef.current.scrollBy({ left: dir * 280, behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-[#eef1f6] text-[#0b1528]">
      {/* Consistent Glassmorphic Navbar across all pages */}
      <Navbar />

      {/* Hero with Inline Booking Widget */}
      <section className="relative bg-[#061326] text-white pt-28 pb-16 sm:pt-32 sm:pb-20 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-45"
          style={{
            backgroundImage:
              mode === "bus"
                ? "url('/images/hero-travel.jpg')"
                : "url('/images/fleet-innova.jpg')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#061326]/95 via-[#061326]/70 to-[#061326]/35" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
          <div className="max-w-xl">
            <p className="text-[11px] font-bold uppercase tracking-widest text-[#ff7a1a]">
              {eyebrow}
            </p>
            <h1 className="mt-2 font-display text-3xl sm:text-5xl font-bold leading-[1.1] tracking-tight">
              {heroTitle}
            </h1>
            <p className="mt-3 text-sm sm:text-base text-white/80 leading-relaxed">
              {heroSubtitle}
            </p>
          </div>

          {/* Inline Booking Card */}
          <form
            id="booking-form"
            onSubmit={handleSubmit}
            className="mt-8 rounded-2xl bg-white p-4 sm:p-6 text-[#0b1528] shadow-2xl"
          >
            <div className="flex flex-wrap items-center gap-2 border-b border-slate-100 pb-3 mb-4">
              {(["One Way", "Round Trip"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setTripType(tab)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    tripType === tab
                      ? "bg-[#061326] text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {tab}
                </button>
              ))}
              <span className="ml-auto text-[11px] font-medium text-slate-500">
                Instant WhatsApp Confirmation • {CONTACT.phoneDisplay}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 items-end">
              <label className="block rounded-xl bg-[#f4f6fb] px-3 py-2 border border-slate-200/70">
                <span className="flex items-center gap-1 text-[10px] font-bold uppercase text-slate-500">
                  <MapPin className="h-3 w-3 text-[#1a4fff]" /> From
                </span>
                <input
                  type="text"
                  value={from}
                  onChange={(e) => setFrom(e.target.value)}
                  className="mt-1 w-full bg-transparent text-xs font-semibold focus:outline-none"
                />
              </label>

              <label className="block rounded-xl bg-[#f4f6fb] px-3 py-2 border border-slate-200/70">
                <span className="flex items-center gap-1 text-[10px] font-bold uppercase text-slate-500">
                  <MapPin className="h-3 w-3 text-[#1a4fff]" /> To
                </span>
                <input
                  type="text"
                  value={to}
                  onChange={(e) => setTo(e.target.value)}
                  className="mt-1 w-full bg-transparent text-xs font-semibold focus:outline-none"
                />
              </label>

              <label className="block rounded-xl bg-[#f4f6fb] px-3 py-2 border border-slate-200/70">
                <span className="flex items-center gap-1 text-[10px] font-bold uppercase text-slate-500">
                  <Calendar className="h-3 w-3 text-[#1a4fff]" /> Date
                </span>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="mt-1 w-full bg-transparent text-xs font-semibold focus:outline-none"
                />
              </label>

              <label className="block rounded-xl bg-[#f4f6fb] px-3 py-2 border border-slate-200/70">
                <span className="flex items-center gap-1 text-[10px] font-bold uppercase text-slate-500">
                  <Car className="h-3 w-3 text-[#1a4fff]" /> Vehicle
                </span>
                <select
                  value={selectedVehicle}
                  onChange={(e) => setSelectedVehicle(e.target.value)}
                  className="mt-1 w-full bg-transparent text-xs font-semibold focus:outline-none"
                >
                  {vehicles.map((v) => (
                    <option key={v.id} value={v.name}>
                      {v.name}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block rounded-xl bg-[#f4f6fb] px-3 py-2 border border-slate-200/70">
                <span className="flex items-center gap-1 text-[10px] font-bold uppercase text-slate-500">
                  <Phone className="h-3 w-3 text-[#1a4fff]" /> Your Mobile
                </span>
                <input
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="+91 98xxx xxxxx"
                  className="mt-1 w-full bg-transparent text-xs font-semibold focus:outline-none"
                />
              </label>

              <button
                type="submit"
                disabled={submitting}
                className="bg-anand-gradient h-[52px] w-full rounded-xl px-4 text-xs font-bold text-white shadow-md transition cursor-pointer disabled:opacity-60"
              >
                {submitting ? "Booking..." : ctaButtonLabel}
              </button>
            </div>

            {bookingReceipt && (
              <div className="mt-4 rounded-xl bg-emerald-50 border border-emerald-200 p-3.5 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs font-semibold text-emerald-900">
                  Booking Ref <span className="font-bold">{bookingReceipt.bookingId}</span> created!
                </p>
                <div className="flex items-center gap-2">
                  <a
                    href={bookingReceipt.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg bg-emerald-600 px-3 py-1.5 text-[11px] font-bold text-white"
                  >
                    Confirm on WhatsApp
                  </a>
                  <a
                    href={bookingReceipt.mailtoUrl}
                    className="bg-anand-gradient rounded-lg px-3 py-1.5 text-[11px] font-bold text-white"
                  >
                    Send Email
                  </a>
                </div>
              </div>
            )}

            <div className="mt-3 flex flex-wrap items-center gap-3">
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Your Name (optional)"
                className="rounded-lg bg-[#f4f6fb] px-3 py-1.5 text-xs border border-slate-200/70 focus:outline-none"
              />
              <span className="text-[11px] text-slate-500">
                Or call directly at{" "}
                <a
                  href={`tel:+${CONTACT.phoneRaw}`}
                  className="font-semibold text-[#1a4fff]"
                >
                  {CONTACT.phoneDisplay}
                </a>
              </span>
            </div>
          </form>
        </div>
      </section>

      {/* Why Choose Us + 4 Pillars (Image 2) */}
      <section className="py-14 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-10">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-wider text-[#1a4fff]">
                Why Choose Us
              </p>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#0b1528]">
                {whyTitle}
              </h2>
              <p className="mt-2 text-sm text-slate-600 max-w-xl">
                {whySubtitle}
              </p>
            </div>
            <div className="lg:col-span-5 flex lg:justify-end">
              <div className="relative h-44 w-full max-w-sm overflow-hidden rounded-2xl shadow-md">
                <img
                  src="/images/hero-travel.jpg"
                  alt="Anand Tours Fleet"
                  className="h-full w-full object-cover"
                />
                <span className="absolute bottom-3 left-3 rounded-full bg-[#1a4fff] px-3 py-1 text-[11px] font-semibold text-white">
                  Comfort on Every Mile
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PILLARS.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.title}
                  className="rounded-2xl bg-[#f4f6fb] p-5 border border-slate-200/70"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#1a4fff] shadow-xs mb-3">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="font-display text-sm font-bold text-[#0b1528]">
                    {p.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                    {p.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Top Popular Routes (Image 2) */}
      <section className="py-14 bg-[#f4f6fb]">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#1a4fff]">
                Popular Routes
              </p>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#0b1528]">
                Top {mode === "bus" ? "Bus" : "Cab"} Routes From Pondicherry
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {POPULAR_ROUTES.map((r) => (
              <a
                key={r.to}
                href={getWhatsAppUrl(
                  `Hi Anand Tours & Travels, I'd like to book ${mode === "bus" ? "a bus/van" : "a cab"} from ${r.from} to ${r.to}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl bg-white p-3 border border-slate-200/70 shadow-xs hover:shadow-lg transition"
              >
                <div className="h-36 w-full overflow-hidden rounded-xl">
                  <img
                    src={r.image}
                    alt={`${r.from} to ${r.to}`}
                    className="h-full w-full object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>
                <div className="p-2.5">
                  <p className="font-display text-sm font-bold text-[#0b1528]">
                    {r.from} → {r.to}
                  </p>
                  <div className="mt-2 flex items-center justify-between text-xs">
                    <span className="font-bold text-[#1a4fff]">{r.price}</span>
                    <span className="text-slate-500">{r.duration}</span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Scrollable Cutout Fleet Selector */}
      <section className="py-14 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#1a4fff]">
                Interactive Fleet Showcase
              </p>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#0b1528]">
                {fleetTitle}
              </h2>
              <p className="mt-1 text-sm text-slate-600">{fleetSubtitle}</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Scroll fleet left"
                onClick={() => scrollStrip(-1)}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#eef1f6] text-[#0b1528] hover:bg-[#1a4fff] hover:text-white transition cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Scroll fleet right"
                onClick={() => scrollStrip(1)}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#eef1f6] text-[#0b1528] hover:bg-[#1a4fff] hover:text-white transition cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Big Featured Cutout Stage */}
          {activeCutout && (
            <div className="mb-8 rounded-3xl bg-gradient-to-br from-[#eef1f6] via-white to-[#dce9ff]/60 p-6 sm:p-8 border border-slate-200/80 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 flex items-center justify-center rounded-2xl bg-white p-6 shadow-inner">
                <img
                  src={activeCutout.image}
                  alt={activeCutout.name}
                  className="h-56 sm:h-64 w-full object-contain mix-blend-multiply transition duration-500"
                />
              </div>
              <div className="lg:col-span-6">
                <span className="inline-flex items-center gap-1 rounded-full bg-[#1a4fff]/10 px-3 py-1 text-[11px] font-bold text-[#1a4fff]">
                  <Star className="h-3 w-3 fill-current" />
                  {activeCutout.rating} Rated • Selected Vehicle
                </span>
                <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-[#0b1528]">
                  {activeCutout.name}
                </h3>
                <p className="mt-1 text-sm font-semibold text-[#ff4d00]">
                  {activeCutout.seats} • {activeCutout.luggage}
                </p>
                <p className="mt-2 text-sm text-slate-600">{activeCutout.rate}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {activeCutout.features.map((f) => (
                    <span
                      key={f}
                      className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-700 border border-slate-200"
                    >
                      {f}
                    </span>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href="#booking-form"
                    onClick={() => setSelectedVehicle(activeCutout.name)}
                    className="bg-anand-gradient inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-bold text-white shadow-md transition"
                  >
                    <span>Book {activeCutout.name}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* Horizontal Scrollable Cutout Strip */}
          <div
            ref={stripRef}
            className="flex gap-4 overflow-x-auto pb-3 snap-x snap-mandatory scroll-smooth"
          >
            {vehicles.map((v, idx) => {
              const isSelected = idx === activeCutoutIdx;
              return (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => {
                    setActiveCutoutIdx(idx);
                    setSelectedVehicle(v.name);
                  }}
                  className={`snap-start shrink-0 w-64 rounded-2xl p-4 text-left transition cursor-pointer border ${
                    isSelected
                      ? "bg-[#eef1f6] border-[#1a4fff] shadow-lg"
                      : "bg-[#f8fafc] border-slate-200/70 hover:bg-white hover:shadow-md"
                  }`}
                >
                  <div className="h-32 w-full rounded-xl bg-white flex items-center justify-center p-2 mb-3">
                    <img
                      src={v.image}
                      alt={v.name}
                      className="h-full w-full object-contain mix-blend-multiply"
                    />
                  </div>
                  <p className="font-display text-sm font-bold text-[#0b1528] truncate">
                    {v.name}
                  </p>
                  <p className="text-[11px] font-semibold text-[#1a4fff] mt-0.5">
                    {v.seats} • {v.luggage}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Dark Navy Mid-Page CTA Banner (Image 2) */}
      <section className="bg-[#061326] py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#ff7a1a]">
              Start Your Journey Today
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold">
              {ctaBannerTitle}
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-white/75">
              Fast. Safe. Transparent. Available 24/7 in Pondicherry.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href="#booking-form"
                className="bg-anand-gradient rounded-full px-6 py-2.5 text-xs font-bold text-white shadow-lg transition"
              >
                Book Now →
              </a>
              <a
                href={`tel:+${CONTACT.phoneRaw}`}
                className="rounded-full bg-white/10 px-5 py-2.5 text-xs font-semibold text-white border border-white/20"
              >
                {CONTACT.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6 sm:gap-10 text-center">
            <div>
              <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#ff7a1a]">
                15K+
              </p>
              <p className="text-[11px] text-white/70 mt-1">Happy Travelers</p>
            </div>
            <div>
              <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#ff7a1a]">
                25+
              </p>
              <p className="text-[11px] text-white/70 mt-1">Vehicles</p>
            </div>
            <div>
              <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#ff7a1a]">
                50+
              </p>
              <p className="text-[11px] text-white/70 mt-1">Destinations</p>
            </div>
          </div>
        </div>
      </section>

      {/* More Than Just a Ride (Image 2) */}
      <section className="py-14 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-wider text-[#1a4fff]">
              Our Services
            </p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#0b1528]">
              More Than Just a Ride
            </h2>
            <div className="mt-6 space-y-4">
              {MORE_SERVICES.map((s) => (
                <div
                  key={s.title}
                  className="rounded-2xl bg-[#f4f6fb] p-4 border border-slate-200/70"
                >
                  <h3 className="font-display text-sm font-bold text-[#0b1528]">
                    {s.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-600">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl shadow-xl">
              <img
                src="/images/pondicherry-promenade.jpg"
                alt="More Destinations More Stories"
                className="h-80 w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Explore Popular Destinations (Image 2) */}
      <section className="py-14 bg-[#f4f6fb]">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <h2 className="font-display text-2xl font-bold text-[#0b1528] mb-6">
            Explore Popular Destinations
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {DESTINATIONS.slice(0, 4).map((d) => (
              <div
                key={d.id}
                className="rounded-2xl bg-white p-3 border border-slate-200/70 shadow-xs"
              >
                <img
                  src={d.image}
                  alt={d.title}
                  className="h-36 w-full rounded-xl object-cover"
                />
                <div className="p-2">
                  <p className="font-display text-sm font-bold text-[#0b1528]">
                    {d.title}
                  </p>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    {d.location}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials + FAQ (Image 2) */}
      <section className="bg-[#061326] py-14 text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-8 text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-[#facc15]">
            What Our Travelers Say
          </p>
          <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold">
            Real Stories. Happy Travelers.
          </h2>
          <div className="mt-8 rounded-2xl bg-white p-6 sm:p-8 text-[#0b1528] text-left shadow-2xl">
            <p className="text-sm sm:text-base font-medium text-slate-700 leading-relaxed">
              &ldquo;{TESTIMONIALS[mode === "bus" ? 1 : 2].quote}&rdquo;
            </p>
            <p className="mt-4 font-display text-xs font-bold text-[#0b1528]">
              {TESTIMONIALS[mode === "bus" ? 1 : 2].name} —{" "}
              <span className="font-normal text-slate-500">
                {TESTIMONIALS[mode === "bus" ? 1 : 2].location}
              </span>
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[#1a4fff]">
              FAQ
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#0b1528]">
              Quick Answers
            </h2>
            <div className="mt-4 rounded-2xl bg-[#f4f6fb] p-4 flex items-center gap-3">
              <HelpCircle className="h-6 w-6 text-[#1a4fff]" />
              <span className="text-xs text-slate-600">
                Need custom group pricing? Call {CONTACT.phoneDisplay}
              </span>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-2.5">
            {faqs.map((f, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={f.q}
                  className="rounded-xl border border-slate-200 bg-[#f4f6fb]/60"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between px-5 py-3.5 text-left text-xs sm:text-sm font-semibold text-[#0b1528] cursor-pointer"
                  >
                    <span>{f.q}</span>
                    {isOpen ? (
                      <Minus className="h-4 w-4 text-[#1a4fff]" />
                    ) : (
                      <Plus className="h-4 w-4 text-[#1a4fff]" />
                    )}
                  </button>
                  {isOpen && (
                    <p className="px-5 pb-4 text-xs text-slate-600 leading-relaxed">
                      {f.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-[#061326] text-white py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-xs text-white/75">
          <div>
            <p className="font-display text-sm font-bold text-white">
              {CONTACT.brandName}
            </p>
            <p className="mt-1">{CONTACT.address}</p>
          </div>
          <div className="flex flex-wrap gap-5">
            <a href={`tel:+${CONTACT.phoneRaw}`} className="flex items-center gap-1.5 hover:text-white">
              <Phone className="h-3.5 w-3.5 text-[#facc15]" />
              {CONTACT.phoneDisplay}
            </a>
            <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-1.5 hover:text-white">
              <Mail className="h-3.5 w-3.5 text-[#facc15]" />
              {CONTACT.email}
            </a>
          </div>
        </div>
      </footer>

      <a
        href={getWhatsAppUrl(
          `Hi Anand Tours & Travels, I want to book a ${mode === "bus" ? "tourist bus / tempo traveller" : "cab"}.`
        )}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-emerald-500 px-4 py-3 text-xs font-bold text-white shadow-2xl hover:bg-emerald-600 transition"
      >
        <MessageCircle className="h-4 w-4 fill-current" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}

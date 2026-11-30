import {
  ArrowRight,
  BadgeIndianRupee,
  Clock,
  Headphones,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import HeroBooking from "@/components/HeroBooking";
import DestinationShowcase from "@/components/DestinationShowcase";
import {
  FaqSection,
  ServicesAccordion,
  TestimonialsSection,
} from "@/components/PlanningAndFaq";
import {
  CONTACT,
  FLEET,
  JOURNEY_TYPES,
  PACKAGES,
  POPULAR_ROUTES,
  getWhatsAppUrl,
} from "@/data/anandData";

const PILLARS = [
  {
    icon: ShieldCheck,
    title: "Safe & Reliable",
    desc: "Verified local drivers and regularly serviced vehicles.",
  },
  {
    icon: Sparkles,
    title: "Comfortable Seats",
    desc: "Clean AC cabins, push-back seats & generous luggage space.",
  },
  {
    icon: BadgeIndianRupee,
    title: "Best Prices",
    desc: "Transparent per-km & package rates with zero hidden fees.",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    desc: "Instant WhatsApp & phone assistance before and during trips.",
  },
];

const WHY_CARDS = [
  {
    num: "01",
    title: "Personal, not packaged-only",
    desc: "Every cab, bus, and holiday itinerary is tailored to your pickup time, group size, and comfort preferences.",
  },
  {
    num: "02",
    title: "Thoughtfully maintained fleet",
    desc: "From Swift Dzire and Innova Crysta to 50-seater tourist buses, our vehicles are inspected before every departure.",
  },
  {
    num: "03",
    title: "Handpicked stays & local experts",
    desc: "Rooted in Heritage Town, Pondicherry — we pair smooth highway transfers with vetted hotels across Goa & Kerala.",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#f4f6fb] text-[#071426]">
      <Navbar />

      <main>
        {/* 1. Hero + Inline Booking Bar */}
        <HeroBooking />

        {/* 2. Editorial About + Stats Row (Image 1) + 4 Pillars (Image 2) */}
        <section className="py-16 sm:py-24 bg-[#f4f6fb]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-3">
                <div className="overflow-hidden rounded-3xl bg-white p-2 shadow-md border border-slate-200/70">
                  <img
                    src="/images/pondicherry-promenade.jpg"
                    alt="Pondicherry Heritage Town"
                    className="h-44 w-full rounded-2xl object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-6">
                <p className="font-display text-xl sm:text-2xl font-semibold leading-snug text-[#071426]">
                  Anand Tours and Travels creates seamless road journeys and
                  curated holidays from Pondicherry{" "}
                  <span className="text-slate-500 font-normal">
                    for families, colleges, and travelers who value safety,
                    comfort, and punctual service.
                  </span>
                </p>
                <a
                  href="#contact"
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-[#071426] shadow-sm border border-slate-200 hover:bg-[#071426] hover:text-white transition"
                >
                  <span>Visit Heritage Town Office</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="lg:col-span-3 hidden lg:block">
                <div className="overflow-hidden rounded-3xl bg-white p-2 shadow-md border border-slate-200/70">
                  <img
                    src="/images/kerala-munnar.jpg"
                    alt="Munnar Kerala Hills"
                    className="h-44 w-full rounded-2xl object-cover"
                  />
                </div>
              </div>
            </div>

            {/* 3-Card Stat Row (Image 1 signature with vibrant electric blue middle card) */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="rounded-3xl bg-white p-7 shadow-sm border border-slate-200/70 flex flex-col justify-between">
                <div className="flex justify-end">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#f4f6fb] text-[#071426]">
                    <Users className="h-4 w-4" />
                  </span>
                </div>
                <div className="mt-6">
                  <p className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-[#071426]">
                    15K+
                  </p>
                  <p className="mt-2 text-[11px] font-semibold uppercase tracking-widest text-slate-500">
                    Happy Travelers Served
                  </p>
                </div>
              </div>

              <div className="rounded-3xl bg-[#1a4fff] p-7 text-white shadow-xl shadow-[#1a4fff]/25 flex flex-col justify-between">
                <div className="flex justify-end">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/20 text-white">
                    <Sparkles className="h-4 w-4" />
                  </span>
                </div>
                <div className="mt-6">
                  <p className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight">
                    25+
                  </p>
                  <p className="mt-2 text-[11px] font-semibold uppercase tracking-widest text-white/80">
                    AC Cabs, Vans &amp; Tourist Buses
                  </p>
                </div>
              </div>

              <div className="rounded-3xl bg-white p-7 shadow-sm border border-slate-200/70 flex flex-col justify-between">
                <div className="flex justify-end">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#f4f6fb] text-[#071426]">
                    <Clock className="h-4 w-4" />
                  </span>
                </div>
                <div className="mt-6">
                  <p className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-[#071426]">
                    24/7
                  </p>
                  <p className="mt-2 text-[11px] font-semibold uppercase tracking-widest text-slate-500">
                    Pondicherry &amp; Outstation Dispatch
                  </p>
                </div>
              </div>
            </div>

            {/* 4-Pillar Trust Strip (Image 2) */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="rounded-2xl bg-white p-5 border border-slate-200/70 shadow-sm flex items-start gap-3.5"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1a4fff]/10 text-[#1a4fff]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-sm font-bold text-[#071426]">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-xs text-slate-500 leading-relaxed">
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. Interactive Destination Showcase (Image 1) */}
        <DestinationShowcase />

        {/* 4. Popular Routes from Pondicherry (Image 2) */}
        <section id="routes" className="py-16 sm:py-20 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
              <div>
                <span className="inline-block rounded-full bg-[#1a4fff]/10 px-3.5 py-1 text-xs font-semibold text-[#1a4fff] mb-2">
                  Popular Routes
                </span>
                <h2 className="font-display text-3xl font-bold tracking-tight text-[#071426]">
                  Top Cab &amp; Bus Routes
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Direct outstation and airport transfers starting from
                  Pondicherry.
                </p>
              </div>
              <a
                href={getWhatsAppUrl(
                  "Hi Anand Tours & Travels, I'd like a quote for an outstation route from Pondicherry."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-[#1a4fff] hover:underline flex items-center gap-1"
              >
                Request Custom Route <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {POPULAR_ROUTES.map((route) => (
                <a
                  key={route.to}
                  href={getWhatsAppUrl(
                    `Hi Anand Tours & Travels, I want to book ${route.from} to ${route.to} (${route.price}).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-3xl bg-[#f4f6fb] p-3 border border-slate-200/70 transition hover:bg-white hover:shadow-xl"
                >
                  <div className="h-40 w-full overflow-hidden rounded-2xl">
                    <img
                      src={route.image}
                      alt={`${route.from} to ${route.to}`}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-3">
                    <p className="font-display text-sm font-bold text-[#071426]">
                      {route.from} → {route.to}
                    </p>
                    <div className="mt-2 flex items-center justify-between text-xs">
                      <span className="font-bold text-[#1a4fff]">
                        {route.price}
                      </span>
                      <span className="text-slate-500">{route.duration}</span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Our Fleet - Choose from the Best (Image 2 + Client's Actual Fleet) */}
        <section id="fleet" className="py-16 sm:py-24 bg-[#f4f6fb]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
              <div>
                <span className="inline-block rounded-full bg-white px-3.5 py-1 text-xs font-semibold text-[#1a4fff] shadow-sm border border-slate-200/70 mb-2">
                  Our Fleet
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#071426]">
                  Choose from the Best
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Well-maintained AC sedans, 7-seater MPVs, Tempo Travellers,
                  and 50-seater tourist buses.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {FLEET.map((item) => (
                <div
                  key={item.id}
                  className="rounded-3xl bg-white p-4 shadow-sm border border-slate-200/70 flex flex-col justify-between transition hover:shadow-xl"
                >
                  <div>
                    <div className="relative h-48 w-full overflow-hidden rounded-2xl">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute top-3 left-3 rounded-full bg-[#071426]/80 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                        {item.category}
                      </span>
                      <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-[#071426]">
                        <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                        {item.rating}
                      </span>
                    </div>

                    <div className="mt-4 px-1">
                      <h3 className="font-display text-lg font-bold text-[#071426]">
                        {item.name}
                      </h3>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {item.rateHint}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-2">
                        <span className="rounded-full bg-[#f4f6fb] px-3 py-1 text-[11px] font-semibold text-slate-700">
                          {item.seats}
                        </span>
                        <span className="rounded-full bg-[#f4f6fb] px-3 py-1 text-[11px] font-semibold text-slate-700">
                          {item.luggage}
                        </span>
                        {item.features.map((feat) => (
                          <span
                            key={feat}
                            className="rounded-full bg-[#1a4fff]/8 px-3 py-1 text-[11px] font-semibold text-[#1a4fff]"
                          >
                            {feat}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <a
                    href={getWhatsAppUrl(
                      `Hi Anand Tours & Travels, I'd like to book the ${item.name}. Please share availability and tariff.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#071426] px-4 py-3 text-xs font-semibold text-white transition hover:bg-[#1a4fff]"
                  >
                    <span>Book {item.name.split(" ")[0]} Now</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Dark Navy Curated Travel Packages (Image 1 signature dark showcase) */}
        <section
          id="packages"
          className="bg-[#071426] py-16 sm:py-24 text-white"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="inline-block rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold text-white/90 border border-white/15 mb-4">
                Our Packages
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
                Curated Travel Packages With Room for Personal Details.
              </h2>
              <p className="mt-3 text-sm text-white/70">
                Complete holiday packages from Pondicherry with accommodation,
                private AC vehicles, and flexible sightseeing.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {PACKAGES.map((pkg) => (
                <div
                  key={pkg.code}
                  className="group rounded-3xl bg-[#0d1f3a] p-4 sm:p-5 border border-white/10 flex flex-col sm:flex-row gap-5 items-stretch transition hover:border-[#1a4fff]/60"
                >
                  <div className="relative h-48 sm:h-auto sm:w-44 shrink-0 overflow-hidden rounded-2xl">
                    <img
                      src={pkg.image}
                      alt={pkg.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-2.5 left-2.5 rounded-full bg-[#071426]/85 px-2.5 py-1 text-[10px] font-bold text-[#facc15]">
                      {pkg.code}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between py-1">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-white/60">
                        {pkg.duration} • {pkg.route}
                      </p>
                      <h3 className="mt-1.5 font-display text-lg font-bold text-white leading-snug">
                        {pkg.title}
                      </h3>
                      <p className="mt-2 text-xs text-white/70 leading-relaxed">
                        {pkg.highlights}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                      <div>
                        {pkg.originalPrice !== "Custom" && (
                          <span className="text-xs text-white/45 line-through mr-2">
                            {pkg.originalPrice}
                          </span>
                        )}
                        <span className="font-display text-xl font-extrabold text-[#facc15]">
                          {pkg.price}
                        </span>
                      </div>
                      <a
                        href={getWhatsAppUrl(
                          `Hi Anand Tours & Travels, I'm interested in "${pkg.title}" (${pkg.code}). Please share the full itinerary.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#071426] transition hover:bg-[#facc15]"
                      >
                        <span>Explore</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Services Accordion (Image 1) */}
        <ServicesAccordion />

        {/* 8. 6-Card Journey Grid (Image 1) */}
        <section className="py-16 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#071426] max-w-md">
                Choose the kind of journey you want to remember.
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 max-w-sm">
                From airport pickups to 50-seater wedding and college coaches,
                we tailor every trip around your schedule.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {JOURNEY_TYPES.map((j) => (
                <a
                  key={j.title}
                  href={getWhatsAppUrl(
                    `Hi Anand Tours & Travels, I'd like to enquire about ${j.title}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-3xl bg-[#f4f6fb] p-4 border border-slate-200/70 flex items-center gap-4 transition hover:bg-white hover:shadow-lg"
                >
                  <img
                    src={j.image}
                    alt={j.title}
                    className="h-24 w-24 shrink-0 rounded-2xl object-cover"
                  />
                  <div>
                    <h3 className="font-display text-sm font-bold text-[#071426] group-hover:text-[#1a4fff] transition">
                      {j.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                      {j.desc}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 9. Soft Blue Gradient Split Feature (Image 1) */}
        <section className="py-16 bg-[#f4f6fb]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-[32px] bg-gradient-to-br from-[#dce9ff] via-[#eef4ff] to-[#cfe0ff] p-6 sm:p-10 lg:p-12 border border-white shadow-lg">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5">
                  <span className="inline-block rounded-full bg-white px-3.5 py-1 text-xs font-semibold text-[#1a4fff] mb-4">
                    Why Choose Anand
                  </span>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#071426] leading-tight">
                    Trusted by Pondicherry Families &amp; Groups.
                  </h2>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                    Every journey starts with clean vehicles, verified local
                    drivers, and straightforward pricing.
                  </p>
                  <a
                    href={getWhatsAppUrl(
                      "Hi Anand Tours & Travels, please help me plan my upcoming trip."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#071426] px-5 py-3 text-xs font-semibold text-white transition hover:bg-[#1a4fff]"
                  >
                    <span>Chat With Our Team</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>

                <div className="lg:col-span-7 flex flex-col gap-3.5">
                  {WHY_CARDS.map((card) => (
                    <div
                      key={card.num}
                      className="rounded-2xl bg-white p-5 shadow-sm border border-white flex items-start gap-4"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1a4fff] text-xs font-bold text-white">
                        {card.num}
                      </span>
                      <div>
                        <h3 className="font-display text-sm font-bold text-[#071426]">
                          {card.title}
                        </h3>
                        <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                          {card.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 10. Mid-Page Dark Banner CTA (Image 2) */}
        <section className="relative overflow-hidden bg-[#0a1e3c] py-14 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#facc15]">
                Start Your Journey Today
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold">
                Book Your Cab or Bus in Minutes
              </h2>
              <p className="mt-2 text-sm text-white/75">
                Fast. Safe. Transparent. Available 24/7 in Pondicherry &amp;
                across South India.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={getWhatsAppUrl(
                    "Hi Anand Tours & Travels, I'd like to book a cab / bus right now."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#facc15] px-6 py-3 text-xs font-bold text-[#071426] hover:bg-yellow-300 transition"
                >
                  <span>Book on WhatsApp</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={`tel:+${CONTACT.phoneRaw}`}
                  className="inline-flex items-center gap-2 rounded-full bg-white/10 px-6 py-3 text-xs font-semibold text-white border border-white/20 hover:bg-white/20 transition"
                >
                  <Phone className="h-3.5 w-3.5" />
                  {CONTACT.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-6 sm:gap-10 text-center">
              <div>
                <p className="font-display text-3xl font-extrabold text-[#facc15]">
                  15K+
                </p>
                <p className="mt-1 text-xs text-white/70">Happy Travelers</p>
              </div>
              <div>
                <p className="font-display text-3xl font-extrabold text-[#facc15]">
                  25+
                </p>
                <p className="mt-1 text-xs text-white/70">Cabs &amp; Buses</p>
              </div>
              <div>
                <p className="font-display text-3xl font-extrabold text-[#facc15]">
                  50+
                </p>
                <p className="mt-1 text-xs text-white/70">Destinations</p>
              </div>
            </div>
          </div>
        </section>

        {/* 11. Testimonials & FAQ */}
        <TestimonialsSection />
        <FaqSection />
      </main>

      {/* 12. Dark Navy Footer (Image 2) */}
      <footer id="contact" className="bg-[#071426] text-white pt-16 pb-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1a4fff] text-xs font-extrabold text-white">
                  AT
                </span>
                <span className="font-display text-base font-bold">
                  {CONTACT.brandName}
                </span>
              </div>
              <p className="mt-4 text-xs text-white/70 leading-relaxed">
                Pondicherry&apos;s trusted partner for cab rentals, tourist
                buses, Tempo Travellers, and curated South India tour packages
                with accommodation.
              </p>
            </div>

            <div>
              <h3 className="font-display text-sm font-bold mb-4">
                Quick Links
              </h3>
              <ul className="space-y-2.5 text-xs text-white/70">
                <li>
                  <a href="#home" className="hover:text-white transition">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#fleet" className="hover:text-white transition">
                    Our Fleet
                  </a>
                </li>
                <li>
                  <a href="#routes" className="hover:text-white transition">
                    Popular Routes
                  </a>
                </li>
                <li>
                  <a href="#packages" className="hover:text-white transition">
                    Tour Packages
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display text-sm font-bold mb-4">Services</h3>
              <ul className="space-y-2.5 text-xs text-white/70">
                <li>Pondicherry Cab &amp; Taxi Rental</li>
                <li>50-Seater Luxury Tourist Bus</li>
                <li>Tempo Traveller Group Tours</li>
                <li>Goa &amp; Kerala Holiday Packages</li>
              </ul>
            </div>

            <div>
              <h3 className="font-display text-sm font-bold mb-4">
                Contact Us
              </h3>
              <ul className="space-y-3 text-xs text-white/75">
                <li className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 shrink-0 text-[#facc15] mt-0.5" />
                  <span>{CONTACT.address}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#facc15]" />
                  <a
                    href={`tel:+${CONTACT.phoneRaw}`}
                    className="hover:text-white"
                  >
                    {CONTACT.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-[#facc15]" />
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="hover:text-white break-all"
                  >
                    {CONTACT.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
            <p>
              © 2026 Anand Tours and Travels, Pondicherry.
              All rights reserved.
            </p>
            <p>Heritage Town • Puducherry 605001</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href={getWhatsAppUrl(
          "Hi Anand Tours & Travels, I'd like to enquire about a booking."
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-emerald-500 px-4 py-3 text-xs font-bold text-white shadow-2xl transition hover:bg-emerald-600 hover:scale-105"
      >
        <MessageCircle className="h-4 w-4 fill-current" />
        <span className="hidden sm:inline">WhatsApp Us</span>
      </a>
    </div>
  );
}

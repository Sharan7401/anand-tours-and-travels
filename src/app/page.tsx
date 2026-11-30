import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  Grid,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Plus,
  ShieldCheck,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import HeroBooking from "@/components/HeroBooking";
import DestinationShowcase from "@/components/DestinationShowcase";
import GsapHomepageAnimator from "@/components/GsapHomepageAnimator";
import {
  ServicesAccordion,
  TestimonialsSection,
} from "@/components/PlanningAndFaq";
import {
  CONTACT,
  JOURNEY_TYPES,
  PACKAGES,
  getWhatsAppUrl,
} from "@/data/anandData";

const WHY_CARDS = [
  {
    num: "01",
    title: "Personal, not packaged-only",
    desc: "Every cab, bus, and holiday itinerary is tailored to your pickup time, group size, and comfort preferences.",
  },
  {
    num: "02",
    title: "Thoughtfully planned details",
    desc: "From Swift Dzire and Innova Crysta to 50-seater tourist buses, every vehicle is inspected before departure.",
  },
  {
    num: "03",
    title: "Handpicked stays and experiences",
    desc: "Rooted in Heritage Town, Pondicherry — we pair smooth highway transfers with vetted hotels across Goa & Kerala.",
  },
];

const GALLERY_IMAGES = [
  { src: "/images/hero-travel.jpg", alt: "South India Highway Coach" },
  { src: "/images/pondicherry-promenade.jpg", alt: "Pondicherry French Quarter" },
  { src: "/images/kerala-munnar.jpg", alt: "Munnar Tea Hills", featured: true },
  { src: "/images/fleet-innova.jpg", alt: "Executive Cab Fleet" },
  { src: "/images/pondicherry-promenade.jpg", alt: "Coastal Sunrise" },
];

export default function HomePage() {
  return (
    <GsapHomepageAnimator>
    <div className="min-h-screen bg-[#eef1f6] text-[#0b1528]">
      <Navbar />

      <main>
        {/* 1. Hero (Screenshot Section 1) */}
        <HeroBooking />

        {/* 2. About Editorial + 3 Stat Cards (Screenshot Section 2) */}
        <section className="about-section py-16 sm:py-24 bg-[#eef1f6]">
          <div className="mx-auto max-w-6xl px-4 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Square-Rounded Photo */}
              <div className="about-reveal lg:col-span-3">
                <div className="overflow-hidden rounded-2xl bg-white p-1.5 shadow-sm">
                  <img
                    src="/images/pondicherry-promenade.jpg"
                    alt="Pondicherry Promenade"
                    className="h-44 w-full rounded-xl object-cover"
                  />
                </div>
              </div>

              {/* Center Editorial Paragraph + Read Our Story */}
              <div className="about-reveal lg:col-span-6 lg:px-4">
                <p className="font-display text-lg sm:text-xl font-medium leading-relaxed text-[#0b1528]">
                  Anand Tours creates personalized travel experiences for clients
                  who value thoughtful{" "}
                  <span className="text-slate-400">
                    planning, handpicked stays, reliable AC cabs &amp; buses,
                    and a journey designed around the way they actually want to
                    travel.
                  </span>
                </p>
                <a
                  href="#packages"
                  className="mt-5 inline-flex items-center gap-2.5 rounded-full bg-white pl-4 pr-1.5 py-1.5 text-xs font-semibold text-[#0b1528] shadow-sm border border-slate-200/70 transition hover:bg-[#061326] hover:text-white"
                >
                  <span>Read Our Story</span>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#1a4fff] text-white">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </a>
              </div>

              {/* Right Staggered Lower Photo */}
              <div className="about-reveal lg:col-span-3 lg:mt-16">
                <div className="overflow-hidden rounded-2xl bg-white p-1.5 shadow-sm">
                  <img
                    src="/images/kerala-munnar.jpg"
                    alt="Munnar Kerala Hills"
                    className="h-40 w-full rounded-xl object-cover"
                  />
                </div>
              </div>
            </div>

            {/* 3-Card Stat Row (White | Electric Blue | White) */}
            <div className="stats-grid mt-14 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="stat-card rounded-2xl bg-white p-6 shadow-xs border border-slate-200/60 flex flex-col justify-between min-h-[155px]">
                <div className="flex justify-end">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#0b1528] text-white">
                    <ShieldCheck className="h-3.5 w-3.5" />
                  </span>
                </div>
                <div>
                  <p
                    data-count-target="15"
                    data-count-suffix="K+"
                    className="font-display text-4xl font-semibold tracking-tight text-[#0b1528]"
                  >
                    15K+
                  </p>
                  <p className="mt-1.5 text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                    Happy Clients Served
                  </p>
                </div>
              </div>

              <div className="stat-card rounded-2xl bg-[#1a4fff] p-6 text-white shadow-lg shadow-[#1a4fff]/20 flex flex-col justify-between min-h-[155px]">
                <div className="flex justify-end">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-[#1a4fff]">
                    <Compass className="h-3.5 w-3.5" />
                  </span>
                </div>
                <div>
                  <p
                    data-count-target="25"
                    data-count-suffix="+"
                    className="font-display text-4xl font-semibold tracking-tight"
                  >
                    25+
                  </p>
                  <p className="mt-1.5 text-[10px] font-semibold uppercase tracking-widest text-white/75">
                    AC Cabs, Vans &amp; Buses
                  </p>
                </div>
              </div>

              <div className="stat-card rounded-2xl bg-white p-6 shadow-xs border border-slate-200/60 flex flex-col justify-between min-h-[155px]">
                <div className="flex justify-end">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#0b1528] text-white">
                    <Grid className="h-3.5 w-3.5" />
                  </span>
                </div>
                <div>
                  <p
                    data-count-target="50"
                    data-count-suffix="+"
                    className="font-display text-4xl font-semibold tracking-tight text-[#0b1528]"
                  >
                    50+
                  </p>
                  <p className="mt-1.5 text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                    South India Destinations
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Destinations For Unforgettable Journeys (Screenshot Section 3) */}
        <DestinationShowcase />

        {/* 4. Dark Navy Curated Travel Packages (Screenshot Section 4) */}
        <section
          id="packages"
          className="bg-[#061326] py-16 sm:py-24 text-white"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-8 lg:px-12">
            <div className="text-center max-w-xl mx-auto mb-12">
              <span className="inline-block rounded-full bg-white/10 px-3.5 py-1 text-[11px] font-medium text-white/85 border border-white/15 mb-4">
                Our Packages
              </span>
              <h2 className="font-display text-2xl sm:text-4xl font-semibold tracking-tight leading-snug">
                Curated Travel Packages With Room for Personal Details.
              </h2>
              <p className="mt-3 text-xs text-white/60 leading-relaxed">
                Choose from carefully designed Pondicherry, Goa, and Kerala
                journeys, then customize the pace, vehicle, and stays around
                your preferences.
              </p>
            </div>

            {/* 2x2 Dark Glassmorphic Package Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {PACKAGES.map((pkg) => (
                <Link
                  key={pkg.code}
                  href={`/packages/${pkg.slug}`}
                  className="package-card group rounded-2xl bg-[#0c1d38] p-3.5 border border-white/10 flex flex-col sm:flex-row gap-4 items-stretch transition hover:border-[#1a4fff]/60"
                >
                  <div className="h-44 sm:h-auto sm:w-44 shrink-0 overflow-hidden rounded-xl">
                    <img
                      src={pkg.image}
                      alt={pkg.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between py-1">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-display text-sm sm:text-base font-semibold text-white leading-snug">
                          {pkg.title}
                        </h3>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-white/50 group-hover:text-white transition" />
                      </div>
                      <p className="mt-2 text-[11px] text-white/60 leading-relaxed">
                        {pkg.highlights}
                      </p>
                    </div>

                    <div className="mt-4 flex items-end justify-between gap-2 pt-3 border-t border-white/10">
                      <div>
                        <span className="inline-block rounded-full bg-[#ff4d00]/20 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[#ff7a1a] mb-1">
                          Special Offer
                        </span>
                        <div className="flex items-baseline gap-2">
                          {pkg.originalPrice !== "Custom" && (
                            <span className="text-xs font-medium text-white/45 line-through">
                              {pkg.originalPrice}
                            </span>
                          )}
                          <span className="font-display text-2xl font-extrabold text-[#ff7a1a]">
                            {pkg.price === "Best Quote" ? pkg.price : `Only ${pkg.price}`}
                          </span>
                        </div>
                      </div>
                      <span className="text-[11px] font-medium text-white/60">
                        {pkg.duration}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            <div className="mt-10 flex justify-center">
              <Link
                href="/packages"
                className="bg-anand-gradient inline-flex items-center gap-2.5 rounded-full pl-5 pr-2 py-2 text-xs font-semibold text-white shadow-lg transition"
              >
                <span>Explore All Packages</span>
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#ff4d00]">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            </div>
          </div>
        </section>

        {/* 5. Travel Planning Services Accordion (Screenshot Section 5) */}
        <ServicesAccordion />

        {/* 6. Choose the kind of journey you want to remember (Screenshot Section 6) */}
        <section className="py-16 sm:py-20 bg-[#eef1f6]">
          <div className="mx-auto max-w-6xl px-4 sm:px-8 lg:px-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#0b1528] max-w-sm leading-snug">
                Choose the kind of journey you want to remember.
              </h2>
              <p className="text-xs text-slate-500 max-w-xs leading-relaxed">
                From airport cabs and family road trips to 50-seater tourist
                buses, explore experiences tailored around your group.
              </p>
            </div>

            <div className="journey-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {JOURNEY_TYPES.map((j) => (
                <a
                  key={j.title}
                  href={getWhatsAppUrl(
                    `Hi Anand Tours & Travels, I'd like to enquire about ${j.title}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="journey-card group rounded-2xl bg-white p-4 shadow-xs border border-slate-200/60 flex flex-col justify-between transition hover:shadow-lg"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="rounded-full bg-[#eef1f6] px-2.5 py-1 text-[10px] font-medium text-slate-600">
                      Pondicherry Fleet
                    </span>
                    <img
                      src={j.image}
                      alt={j.title}
                      className="h-16 w-24 rounded-xl object-cover"
                    />
                  </div>
                  <div className="mt-4">
                    <h3 className="font-display text-sm font-bold text-[#0b1528] group-hover:text-[#1a4fff] transition">
                      {j.title}
                    </h3>
                    <p className="mt-1.5 text-[11px] text-slate-500 leading-relaxed">
                      {j.desc}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Soft Sky-Blue Gradient Split (Screenshot Section 7) */}
        <section className="why-section py-10 bg-[#eef1f6]">
          <div className="mx-auto max-w-6xl px-4 sm:px-8 lg:px-12">
            <div className="rounded-3xl bg-gradient-to-br from-[#9cc8fa] via-[#cde3ff] to-[#e5f0ff] p-6 sm:p-10 lg:p-12 shadow-sm">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5">
                  <span className="inline-block rounded-full bg-white/80 px-3 py-1 text-[10px] font-semibold text-[#0b1528] mb-4">
                    Why Choose Us
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#0b1528] leading-snug">
                    Choose The Kind Of Journey You Want To Remember.
                  </h2>
                  <a
                    href="#packages"
                    className="bg-anand-gradient mt-6 inline-flex items-center gap-2.5 rounded-full pl-4 pr-1.5 py-1.5 text-xs font-semibold text-white shadow-md transition"
                  >
                    <span>Explore Packages</span>
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#ff4d00]">
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </a>
                </div>

                <div className="lg:col-span-7 flex flex-col gap-3">
                  {WHY_CARDS.map((card) => (
                    <div
                      key={card.num}
                      className="why-card rounded-2xl bg-white p-5 shadow-xs flex flex-col justify-between"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#1a4fff] text-[10px] font-bold text-white">
                          {card.num}
                        </span>
                        <Plus className="h-3.5 w-3.5 text-slate-400" />
                      </div>
                      <h3 className="font-display text-sm font-bold text-[#0b1528]">
                        {card.title}
                      </h3>
                      <p className="mt-1 text-[11px] text-slate-500 leading-relaxed">
                        {card.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 8. Moments that make the journey feel personal (Screenshot Section 8) */}
        <section className="py-16 sm:py-20 bg-[#eef1f6] overflow-hidden">
          <div className="mx-auto max-w-6xl px-4 sm:px-8 lg:px-12">
            <div className="text-center max-w-md mx-auto mb-12">
              <span className="inline-block rounded-full bg-white px-3.5 py-1 text-[11px] font-medium text-slate-600 shadow-xs border border-slate-200/70 mb-3">
                Our Gallery
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#0b1528]">
                Moments that make the journey feel personal.
              </h2>
            </div>

            <div className="gallery-strip flex items-center justify-center gap-3 sm:gap-4">
              {GALLERY_IMAGES.map((img, i) => {
                const isCenter = i === 2;
                const isMid = i === 1 || i === 3;
                return (
                  <div
                    key={i}
                    className={`gallery-card relative overflow-hidden rounded-2xl transition ${
                      isCenter
                        ? "h-56 sm:h-64 w-52 sm:w-60 shrink-0 ring-4 ring-white shadow-2xl z-10"
                        : isMid
                        ? "h-44 sm:h-52 w-32 sm:w-44 shrink-0 opacity-90"
                        : "hidden sm:block h-36 w-28 shrink-0 opacity-75"
                    }`}
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="h-full w-full object-cover"
                    />
                    {isCenter && (
                      <div className="absolute inset-x-3 bottom-3 rounded-full bg-white/95 py-1.5 px-3 text-center text-[10px] font-semibold text-[#0b1528] shadow">
                        Pondicherry • Kerala • Goa
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 9. Testimonials (Screenshot Section 9) */}
        <TestimonialsSection />
      </main>

      {/* 10. Clean Dark Navy Footer with Anand Pondicherry Contact */}
      <footer id="contact" className="bg-[#061326] text-white py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-white/10">
            <div>
              <p className="font-display text-base font-bold">
                {CONTACT.brandName}
              </p>
              <p className="mt-2 text-xs text-white/65 leading-relaxed">
                Pondicherry cab rentals, Tempo Travellers, 50-seater luxury
                tourist buses, and curated South India holiday packages.
              </p>
            </div>

            <div className="space-y-2 text-xs text-white/75">
              <p className="font-semibold text-white">Heritage Town Office</p>
              <p className="flex items-start gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-[#1a4fff] mt-0.5" />
                <span>{CONTACT.address}</span>
              </p>
            </div>

            <div className="space-y-2 text-xs text-white/75">
              <p className="font-semibold text-white">Direct Booking</p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-[#1a4fff]" />
                <a href={`tel:+${CONTACT.phoneRaw}`} className="hover:text-white">
                  {CONTACT.phoneDisplay}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-[#1a4fff]" />
                <a href={`mailto:${CONTACT.email}`} className="hover:text-white">
                  {CONTACT.email}
                </a>
              </p>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-white/50">
            <p>© 2026 Anand Tours and Travels, Pondicherry.</p>
            <p>Heritage Town • Puducherry 605001</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href={getWhatsAppUrl(
          "Hi Anand Tours & Travels, I'd like to enquire about a trip."
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-emerald-500 px-4 py-3 text-xs font-bold text-white shadow-2xl transition hover:bg-emerald-600 hover:scale-105"
      >
        <MessageCircle className="h-4 w-4 fill-current" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </div>
    </GsapHomepageAnimator>
  );
}

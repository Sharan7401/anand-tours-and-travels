import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";
import { CONTACT, PACKAGES } from "@/data/anandData";

export default function PackagesPage() {
  return (
    <div className="min-h-screen bg-[#061326] text-white">
      <Navbar />

      {/* Header Banner */}
      <section className="relative pt-32 pb-16 px-4 sm:px-8 lg:px-12 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-25"
          style={{ backgroundImage: "url('/images/kerala-munnar.jpg')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1a4fff]/40 via-[#061326]/80 to-[#061326]" />

        <div className="relative z-10 mx-auto max-w-6xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1 text-[11px] font-semibold text-white/90 border border-white/15 mb-4">
            <Sparkles className="h-3.5 w-3.5 text-[#ff7a1a]" />
            Curated Tour Packages • Pondicherry Departures
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
            Unbeatable Holiday Packages With Stay &amp; AC Transport
          </h1>
          <p className="mt-3 max-w-2xl mx-auto text-sm text-white/70">
            Explore full day-by-day itineraries for Goa, Kerala, Mahabalipuram,
            and custom group tours—all backed by Anand&apos;s Pondicherry fleet.
          </p>
        </div>
      </section>

      {/* Packages Grid with Big Selling-Point Pricing */}
      <section className="pb-24 px-4 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-6">
          {PACKAGES.map((pkg) => (
            <Link
              key={pkg.slug}
              href={`/packages/${pkg.slug}`}
              className="group rounded-3xl bg-[#0c1d38] p-5 border border-white/10 flex flex-col justify-between transition hover:border-[#ff4d00]/70 hover:-translate-y-1 shadow-xl"
            >
              <div>
                <div className="relative h-56 w-full overflow-hidden rounded-2xl">
                  <img
                    src={pkg.image}
                    alt={pkg.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="bg-anand-gradient absolute top-3 left-3 rounded-full px-3 py-1 text-[10px] font-bold text-white shadow">
                    {pkg.code}
                  </span>
                  <span className="absolute top-3 right-3 rounded-full bg-[#061326]/85 px-3 py-1 text-[10px] font-semibold text-white backdrop-blur-md">
                    {pkg.duration}
                  </span>
                </div>

                <div className="mt-4">
                  <p className="flex items-center gap-1.5 text-[11px] font-semibold text-[#ff7a1a]">
                    <MapPin className="h-3.5 w-3.5" />
                    {pkg.route}
                  </p>
                  <h2 className="mt-1 font-display text-xl font-bold text-white flex items-start justify-between gap-2">
                    <span>{pkg.title}</span>
                    <ArrowUpRight className="h-5 w-5 shrink-0 text-white/50 group-hover:text-white transition" />
                  </h2>
                  <p className="mt-2 text-xs text-white/70 leading-relaxed">
                    {pkg.highlights}
                  </p>
                </div>
              </div>

              {/* Big Selling Point Cost Strip */}
              <div className="mt-6 pt-4 border-t border-white/10 flex items-end justify-between gap-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-white/50">
                    Limited Offer Price
                  </p>
                  <div className="flex items-baseline gap-2.5 mt-0.5">
                    {pkg.originalPrice !== "Custom" && (
                      <span className="text-sm font-semibold text-white/45 line-through">
                        {pkg.originalPrice}
                      </span>
                    )}
                    <span className="font-display text-3xl font-extrabold text-[#ff7a1a]">
                      {pkg.price}
                    </span>
                  </div>
                </div>
                <span className="bg-anand-gradient inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold text-white">
                  View Itinerary <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <footer className="border-t border-white/10 py-8 text-center text-xs text-white/50">
        © 2026 {CONTACT.brandName} • {CONTACT.address}
      </footer>
    </div>
  );
}

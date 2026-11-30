import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  Check,
  MapPin,
  Phone,
  Sparkles,
  X,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import PackageBookButton from "@/components/PackageBookButton";
import { CONTACT, PACKAGES } from "@/data/anandData";

export function generateStaticParams() {
  return PACKAGES.map((p) => ({ slug: p.slug }));
}

export default async function PackageItineraryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pkg = PACKAGES.find((p) => p.slug === slug);
  if (!pkg) notFound();

  return (
    <div className="min-h-screen bg-[#eef1f6] text-[#0b1528]">
      <Navbar />

      {/* Editorial Itinerary Hero */}
      <section className="relative bg-[#061326] pt-28 pb-16 text-white overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-35"
          style={{ backgroundImage: `url('${pkg.image}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#061326] via-[#061326]/70 to-[#1a4fff]/40" />

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-8">
          <Link
            href="/#packages"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/80 hover:text-white transition mb-6"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to All Packages
          </Link>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="rounded-full bg-[#1a4fff] px-3 py-1 text-[11px] font-bold text-white">
                  {pkg.code}
                </span>
                <span className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                  {pkg.duration}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                  <MapPin className="h-3 w-3 text-[#ff7a1a]" />
                  {pkg.route}
                </span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl font-bold leading-tight tracking-tight">
                {pkg.title}
              </h1>
              <p className="mt-3 text-sm sm:text-base text-white/80 leading-relaxed">
                {pkg.highlights}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {pkg.activities.map((act) => (
                  <span
                    key={act}
                    className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-[11px] font-medium text-white/90 border border-white/15"
                  >
                    <Sparkles className="h-3 w-3 text-[#ff7a1a]" />
                    {act}
                  </span>
                ))}
              </div>
            </div>

            {/* Price & Instant Booking Card */}
            <div className="rounded-2xl bg-white p-5 sm:p-6 text-[#0b1528] shadow-2xl min-w-[260px]">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Starting Package Price
              </p>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="font-display text-3xl font-extrabold text-[#1a4fff]">
                  {pkg.price}
                </span>
                {pkg.originalPrice !== "Custom" && (
                  <span className="text-xs text-slate-400 line-through">
                    {pkg.originalPrice}
                  </span>
                )}
              </div>
              <p className="mt-1 text-[11px] text-slate-500">
                Includes AC transport &amp; accommodation
              </p>
              <div className="mt-4">
                <PackageBookButton title={pkg.title} route={pkg.route} />
              </div>
              <a
                href={`tel:+${CONTACT.phoneRaw}`}
                className="mt-3 flex items-center justify-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#1a4fff]"
              >
                <Phone className="h-3.5 w-3.5" />
                Or call {CONTACT.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Main Itinerary Content */}
      <main className="mx-auto max-w-6xl px-4 sm:px-8 py-14 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left: Overview + Day-by-Day Timeline */}
        <div className="lg:col-span-8 space-y-10">
          <div className="rounded-3xl bg-white p-6 sm:p-8 shadow-sm border border-slate-200/70">
            <h2 className="font-display text-xl font-bold text-[#0b1528] mb-3">
              Trip Overview
            </h2>
            <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
              {pkg.overview.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-white p-6 sm:p-8 shadow-sm border border-slate-200/70">
            <div className="flex items-center gap-2 mb-6">
              <Calendar className="h-5 w-5 text-[#1a4fff]" />
              <h2 className="font-display text-xl font-bold text-[#0b1528]">
                Day-by-Day Trip Outline
              </h2>
            </div>

            <div className="space-y-5 border-l-2 border-[#1a4fff]/25 pl-5">
              {pkg.days.map((d) => (
                <div key={d.day} className="relative">
                  <span className="absolute -left-[27px] top-1 h-3 w-3 rounded-full bg-[#1a4fff] ring-4 ring-white" />
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#ff4d00]">
                    {d.day}
                  </p>
                  <h3 className="font-display text-base font-bold text-[#0b1528] mt-0.5">
                    {d.title}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {d.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Includes / Excludes + Quick Book */}
        <div className="lg:col-span-4 space-y-6">
          <div className="rounded-3xl bg-white p-6 shadow-sm border border-slate-200/70">
            <h3 className="font-display text-base font-bold text-[#0b1528] mb-4">
              Trip Includes
            </h3>
            <ul className="space-y-2.5 text-xs text-slate-600">
              {pkg.includes.map((inc) => (
                <li key={inc} className="flex items-start gap-2">
                  <Check className="h-4 w-4 shrink-0 text-emerald-500 mt-0.5" />
                  <span>{inc}</span>
                </li>
              ))}
            </ul>

            <h3 className="font-display text-base font-bold text-[#0b1528] mt-6 mb-4 pt-5 border-t border-slate-100">
              Trip Excludes
            </h3>
            <ul className="space-y-2.5 text-xs text-slate-500">
              {pkg.excludes.map((exc) => (
                <li key={exc} className="flex items-start gap-2">
                  <X className="h-4 w-4 shrink-0 text-slate-400 mt-0.5" />
                  <span>{exc}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl bg-[#061326] p-6 text-white shadow-xl">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#ff7a1a]">
              Customizations Available
            </p>
            <h3 className="mt-1 font-display text-lg font-bold">
              Want to tweak dates or upgrade to Innova Crysta?
            </h3>
            <p className="mt-2 text-xs text-white/75 leading-relaxed">
              Submit your inquiry and receive a personalized itinerary &amp;
              tariff by email or WhatsApp.
            </p>
            <div className="mt-5">
              <PackageBookButton
                title={pkg.title}
                route={pkg.route}
                label="Customize & Book"
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

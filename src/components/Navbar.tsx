"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Menu, X } from "lucide-react";
import BookingModal from "@/components/BookingModal";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Cabs", href: "/cabs" },
  { label: "Bus", href: "/bus" },
  { label: "Packages", href: "/#packages" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <>
    <header className="absolute top-5 left-0 right-0 z-50 px-4 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        {/* Left Brand Logo Only */}
        <Link href="/" className="flex items-center">
          <img
            src="/images/old-site/logo.png"
            alt="Anand Tours and Travels"
            className="h-9 sm:h-10 w-auto rounded-lg bg-white/95 px-2 py-1 shadow-md object-contain"
          />
        </Link>

        {/* Center Frosted Glass Pill Nav */}
        <nav className="hidden md:flex items-center gap-1.5">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full bg-white/20 px-4 py-1.5 text-xs font-medium text-white backdrop-blur-md border border-white/25 transition hover:bg-white/35"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right Orange Gradient Pill CTA */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setBookingOpen(true)}
            className="bg-anand-gradient flex items-center gap-2.5 rounded-full pl-4 pr-1.5 py-1.5 text-xs font-semibold text-white shadow-lg transition cursor-pointer"
          >
            <span>Book a Trip</span>
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#ff4d00]">
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </button>

          <button
            type="button"
            aria-label="Toggle Menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex md:hidden h-9 w-9 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md border border-white/25"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="mt-3 rounded-2xl bg-[#061326]/95 p-4 text-white backdrop-blur-xl border border-white/15 shadow-2xl md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-4 py-2.5 text-sm font-medium text-white/90 hover:bg-white/10"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
    <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} />
    </>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Menu, X } from "lucide-react";
import { CONTACT, getWhatsAppUrl } from "@/data/anandData";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Cabs", href: "/cabs" },
  { label: "Bus", href: "/bus" },
  { label: "Packages", href: "/#packages" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="absolute top-5 left-0 right-0 z-50 px-4 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        {/* Left Brand Logo + Wordmark */}
        <Link
          href="/"
          className="flex items-center gap-2 font-display text-base sm:text-lg font-bold tracking-tight text-white drop-shadow-sm"
        >
          <img
            src="/images/old-site/logo.png"
            alt="Anand Travels Logo"
            className="h-8 w-auto rounded-md bg-white/90 p-0.5 object-contain"
          />
          <span>{CONTACT.shortName}</span>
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

        {/* Right White Pill CTA with Blue Circle Arrow */}
        <div className="flex items-center gap-2">
          <a
            href={getWhatsAppUrl(
              "Hi Anand Tours & Travels, I would like to book a cab / bus / tour package."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 rounded-full bg-white pl-4 pr-1.5 py-1.5 text-xs font-semibold text-[#0b1528] shadow-lg transition hover:bg-[#eef4ff]"
          >
            <span>Book a Trip</span>
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#1a4fff] text-white">
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </a>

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
  );
}

"use client";

import { useState } from "react";
import { ArrowUpRight, Menu, Phone, X } from "lucide-react";
import { CONTACT, getWhatsAppUrl } from "@/data/anandData";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Fleet", href: "#fleet" },
  { label: "Routes", href: "#routes" },
  { label: "Packages", href: "#packages" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        {/* Brand */}
        <a
          href="#home"
          className="flex items-center gap-2.5 rounded-full bg-[#071426]/65 px-4 py-2 text-white backdrop-blur-md border border-white/15 shadow-lg"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1a4fff] text-xs font-extrabold tracking-tight text-white">
            AT
          </span>
          <span className="font-display text-sm font-bold tracking-tight">
            {CONTACT.shortName}
          </span>
        </a>

        {/* Center Glassmorphic Pill Nav */}
        <nav className="hidden md:flex items-center gap-1 rounded-full bg-[#071426]/55 px-2 py-1.5 backdrop-blur-md border border-white/15 shadow-lg">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-1.5 text-xs font-medium text-white/90 transition hover:bg-white/15 hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right CTA */}
        <div className="flex items-center gap-2">
          <a
            href={`tel:+${CONTACT.phoneRaw}`}
            className="hidden lg:flex items-center gap-1.5 rounded-full bg-[#071426]/55 px-3.5 py-2 text-xs font-medium text-white backdrop-blur-md border border-white/15 hover:bg-[#071426]/80 transition"
          >
            <Phone className="h-3.5 w-3.5 text-[#facc15]" />
            <span>{CONTACT.phoneDisplay}</span>
          </a>
          <a
            href={getWhatsAppUrl(
              "Hi Anand Tours & Travels, I would like to book a cab / tour package."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#071426] shadow-lg transition hover:bg-[#facc15]"
          >
            <span>Book Now</span>
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#1a4fff] text-white">
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </a>

          <button
            type="button"
            aria-label="Toggle Menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex md:hidden h-9 w-9 items-center justify-center rounded-full bg-[#071426]/70 text-white backdrop-blur-md border border-white/15"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="mt-2 mx-auto max-w-7xl rounded-2xl bg-[#071426]/95 p-4 text-white backdrop-blur-xl border border-white/15 shadow-2xl md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-4 py-2.5 text-sm font-medium text-white/90 hover:bg-white/10"
              >
                {item.label}
              </a>
            ))}
            <a
              href={`tel:+${CONTACT.phoneRaw}`}
              className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-[#1a4fff] px-4 py-2.5 text-sm font-semibold text-white"
            >
              <Phone className="h-4 w-4" />
              Call {CONTACT.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

"use client";

import { useState } from "react";
import { CheckCircle2, Mail, MessageCircle, X } from "lucide-react";

interface BookingModalProps {
  open: boolean;
  onClose: () => void;
  defaultServiceType?: string;
  defaultItemTitle?: string;
  defaultVehicle?: string;
  defaultTo?: string;
}

interface BookingResult {
  bookingId: string;
  emailSent: boolean;
  mailtoUrl: string;
  whatsappUrl: string;
  summary: {
    bookingId: string;
    serviceType: string;
    itemTitle: string;
    from: string;
    to: string;
    date: string;
    vehicle: string;
    name: string;
    phone: string;
  };
}

export default function BookingModal({
  open,
  onClose,
  defaultServiceType = "Cab Rental",
  defaultItemTitle = "Pondicherry Trip",
  defaultVehicle = "Innova Crysta (7+1)",
  defaultTo = "Chennai Airport",
}: BookingModalProps) {
  const [serviceType, setServiceType] = useState(defaultServiceType);
  const [from, setFrom] = useState("Pondicherry");
  const [to, setTo] = useState(defaultTo);
  const [date, setDate] = useState("");
  const [vehicle, setVehicle] = useState(defaultVehicle);
  const [passengers, setPassengers] = useState("4");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<BookingResult | null>(null);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          serviceType,
          itemTitle: defaultItemTitle,
          from,
          to,
          date,
          vehicle,
          passengers,
          name,
          phone,
          email,
          notes,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Could not submit booking.");
      } else {
        setResult(data);
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#061326]/75 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-lg rounded-3xl bg-white p-6 sm:p-7 text-[#0b1528] shadow-2xl max-h-[90vh] overflow-y-auto">
        <button
          type="button"
          aria-label="Close booking modal"
          onClick={() => {
            setResult(null);
            onClose();
          }}
          className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {result ? (
          <div className="text-center py-2">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 mb-3">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-[#1a4fff]">
              Booking Request Recorded
            </p>
            <h3 className="mt-1 font-display text-2xl font-bold text-[#0b1528]">
              Ref: {result.bookingId}
            </h3>
            <p className="mt-2 text-xs text-slate-500">
              {result.emailSent
                ? "Confirmation email sent to Anand Tours & Travels."
                : "Your booking reference is ready. Send it directly via WhatsApp or Email below:"}
            </p>

            <div className="mt-5 rounded-2xl bg-[#eef1f6] p-4 text-left text-xs space-y-1.5">
              <p>
                <span className="font-semibold">Service:</span>{" "}
                {result.summary.serviceType} ({result.summary.itemTitle})
              </p>
              <p>
                <span className="font-semibold">Route:</span>{" "}
                {result.summary.from} → {result.summary.to}
              </p>
              <p>
                <span className="font-semibold">Date:</span>{" "}
                {result.summary.date}
              </p>
              <p>
                <span className="font-semibold">Vehicle:</span>{" "}
                {result.summary.vehicle}
              </p>
              <p>
                <span className="font-semibold">Contact:</span>{" "}
                {result.summary.name} ({result.summary.phone})
              </p>
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={result.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl bg-emerald-500 py-3 text-xs font-bold text-white hover:bg-emerald-600 transition"
              >
                <MessageCircle className="h-4 w-4 fill-current" />
                Send on WhatsApp
              </a>
              <a
                href={result.mailtoUrl}
                className="bg-anand-gradient flex items-center justify-center gap-2 rounded-xl py-3 text-xs font-bold text-white transition"
              >
                <Mail className="h-4 w-4" />
                Send via Email
              </a>
            </div>
          </div>
        ) : (
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-[#1a4fff]">
              Anand Tours &amp; Travels • Pondicherry
            </p>
            <h3 className="mt-1 font-display text-xl font-bold text-[#0b1528]">
              Book {defaultItemTitle}
            </h3>

            <form onSubmit={handleSubmit} className="mt-4 space-y-3">
              <div className="grid grid-cols-3 gap-2">
                {["Cab Rental", "Bus & Van", "Tour Package"].map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setServiceType(type)}
                    className={`rounded-xl py-2 text-xs font-semibold transition cursor-pointer ${
                      serviceType === type
                        ? "bg-[#1a4fff] text-white"
                        : "bg-[#eef1f6] text-slate-600"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Full Name *"
                  className="rounded-xl bg-[#eef1f6] px-3.5 py-2.5 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#1a4fff]"
                />
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Mobile / WhatsApp Number *"
                  className="rounded-xl bg-[#eef1f6] px-3.5 py-2.5 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#1a4fff]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address (for receipt)"
                  className="rounded-xl bg-[#eef1f6] px-3.5 py-2.5 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#1a4fff]"
                />
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="rounded-xl bg-[#eef1f6] px-3.5 py-2.5 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#1a4fff]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={from}
                  onChange={(e) => setFrom(e.target.value)}
                  placeholder="Pickup Location"
                  className="rounded-xl bg-[#eef1f6] px-3.5 py-2.5 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#1a4fff]"
                />
                <input
                  type="text"
                  value={to}
                  onChange={(e) => setTo(e.target.value)}
                  placeholder="Drop / Destination"
                  className="rounded-xl bg-[#eef1f6] px-3.5 py-2.5 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#1a4fff]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <select
                  value={vehicle}
                  onChange={(e) => setVehicle(e.target.value)}
                  className="rounded-xl bg-[#eef1f6] px-3.5 py-2.5 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#1a4fff]"
                >
                  <option>Swift Dzire (4+1)</option>
                  <option>Toyota Etios (4+1)</option>
                  <option>Tata Zest (4+1)</option>
                  <option>Hyundai Verna (4+1)</option>
                  <option>Toyota Innova (7+1)</option>
                  <option>Innova Crysta (7+1)</option>
                  <option>Tempo Traveller (12-16 Seater)</option>
                  <option>Mini Bus (21 &amp; 25 Seater)</option>
                  <option>Luxury Tourist Bus (35-50 Seater)</option>
                </select>
                <input
                  type="number"
                  min="1"
                  value={passengers}
                  onChange={(e) => setPassengers(e.target.value)}
                  placeholder="Passengers"
                  className="rounded-xl bg-[#eef1f6] px-3.5 py-2.5 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#1a4fff]"
                />
              </div>

              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Any special requests (pickup time, hotel preference, etc.)"
                className="w-full rounded-xl bg-[#eef1f6] px-3.5 py-2.5 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#1a4fff]"
              />

              {error && (
                <p className="text-xs font-semibold text-red-600">{error}</p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="bg-anand-gradient w-full rounded-xl py-3 text-xs font-bold text-white shadow-lg transition disabled:opacity-60 cursor-pointer"
              >
                {submitting ? "Creating Booking..." : "Confirm Booking Request"}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

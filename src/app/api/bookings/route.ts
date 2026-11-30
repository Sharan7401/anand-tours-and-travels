import { NextResponse } from "next/server";
import { CONTACT, getWhatsAppUrl } from "@/data/anandData";

interface BookingPayload {
  serviceType?: string;
  itemTitle?: string;
  from?: string;
  to?: string;
  date?: string;
  vehicle?: string;
  passengers?: string;
  name?: string;
  phone?: string;
  email?: string;
  notes?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as BookingPayload;
    const name = (body.name || "").trim();
    const phone = (body.phone || "").trim();

    if (!name || !phone) {
      return NextResponse.json(
        { ok: false, error: "Please provide your name and phone number." },
        { status: 400 }
      );
    }

    const bookingId = `ANAND-${Math.floor(100000 + Math.random() * 900000)}`;
    const serviceType = body.serviceType || "Trip Booking";
    const itemTitle = body.itemTitle || "Custom Inquiry";
    const from = body.from || "Pondicherry";
    const to = body.to || "As discussed";
    const date = body.date || "Flexible";
    const vehicle = body.vehicle || "To be assigned";
    const passengers = body.passengers || "Not specified";
    const customerEmail = body.email || "Not provided";
    const notes = body.notes || "None";

    const summaryText = [
      `Booking Reference: ${bookingId}`,
      `Service: ${serviceType} (${itemTitle})`,
      `Customer: ${name}`,
      `Phone: ${phone}`,
      `Email: ${customerEmail}`,
      `Route: ${from} -> ${to}`,
      `Date: ${date}`,
      `Vehicle: ${vehicle}`,
      `Passengers: ${passengers}`,
      `Notes: ${notes}`,
    ].join("\n");

    let emailSent = false;
    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey) {
      try {
        const res = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${resendKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: "Anand Tours Bookings <onboarding@resend.dev>",
            to: [CONTACT.email],
            subject: `[${bookingId}] New ${serviceType} Booking from ${name}`,
            text: summaryText,
          }),
        });
        emailSent = res.ok;
      } catch {
        emailSent = false;
      }
    }

    const mailtoUrl = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
      `[${bookingId}] ${serviceType} Booking - ${name}`
    )}&body=${encodeURIComponent(summaryText)}`;

    const whatsappUrl = getWhatsAppUrl(
      `Hi Anand Tours & Travels! My Booking Ref is *${bookingId}*.\n${summaryText}`
    );

    return NextResponse.json({
      ok: true,
      bookingId,
      emailSent,
      mailtoUrl,
      whatsappUrl,
      summary: {
        bookingId,
        serviceType,
        itemTitle,
        from,
        to,
        date,
        vehicle,
        name,
        phone,
      },
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid booking request payload." },
      { status: 400 }
    );
  }
}

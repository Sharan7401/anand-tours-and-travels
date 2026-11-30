import TransportBookingPage, {
  VehicleOption,
} from "@/components/TransportBookingPage";

const BUS_VEHICLES: VehicleOption[] = [
  {
    id: "tempo-12",
    name: "Tempo Traveller (12 Seater)",
    seats: "12 + 1 Seats",
    luggage: "10 Bags",
    features: ["Full AC", "Push-Back", "Music System"],
    rate: "Ideal for family outings & weekend hill trips",
    rating: "4.9",
    image: "/images/hero-travel.jpg",
  },
  {
    id: "tempo-17",
    name: "Luxury Tempo Traveller (17 Seater)",
    seats: "17 + 1 Seats",
    luggage: "15 Bags",
    features: ["Dual AC", "LED TV", "Charging Ports"],
    rate: "Popular for corporate offsites & temple tours",
    rating: "4.9",
    image: "/images/hero-travel.jpg",
  },
  {
    id: "mini-bus-35",
    name: "Executive Mini Bus (35 Seater)",
    seats: "35 Seats",
    luggage: "Large Bay",
    features: ["AC / Non-AC", "Air Suspension", "PA Mic"],
    rate: "Built for wedding guests & school excursions",
    rating: "4.8",
    image: "/images/hero-travel.jpg",
  },
  {
    id: "tourist-bus-50",
    name: "Luxury Tourist Bus (50 Seater)",
    seats: "50 Seats",
    luggage: "Full Luggage Bay",
    features: ["AC Coach", "Recliner Seats", "Long-Distance"],
    rate: "Best for college IV tours & pan-South India trips",
    rating: "5.0",
    image: "/images/hero-travel.jpg",
  },
];

const BUS_FAQS = [
  {
    q: "How do I book a Tempo Traveller or 50-seater tourist bus in Pondicherry?",
    a: "Use the booking bar above to pick your route, travel date, and bus size, then submit to send an instant pre-filled booking request on WhatsApp or call +91 77087 52882.",
  },
  {
    q: "Do you provide buses for college industrial visits and wedding guest transport?",
    a: "Yes! We regularly supply 12–17 seater Tempo Travellers and 35–50 seater luxury coaches for colleges, corporate offsites, pilgrimages, and marriage functions.",
  },
  {
    q: "Are both AC and Non-AC tourist buses available?",
    a: "Yes, we offer both AC and Non-AC tourist coaches with push-back seating, music systems, and experienced highway drivers.",
  },
  {
    q: "Can we book multi-day outstation bus tours from Pondicherry?",
    a: "Absolutely. We operate multi-day bus tours from Pondicherry to Kerala, Goa, Ooty, Kodaikanal, Tirupati, Rameswaram, and Bangalore.",
  },
];

export default function BusPage() {
  return (
    <TransportBookingPage
      mode="bus"
      eyebrow="SAFE • COMFORTABLE • ON TIME"
      heroTitle="Your Journey, Our Priority."
      heroSubtitle="Book spacious Tempo Travellers and 35–50 seater luxury tourist buses in Pondicherry for weddings, college tours, corporate offsites, and pilgrimages."
      whyTitle="Travel Smarter with Anand Tourist Buses"
      whySubtitle="Spacious AC coaches, verified long-distance drivers, and transparent group tariffs from Heritage Town, Pondicherry."
      fleetTitle="Choose from the Best"
      fleetSubtitle="Travel in style with our Tempo Travellers, mini-buses, and 50-seater luxury tourist coaches."
      ctaBannerTitle="Book Your Tourist Bus in Minutes"
      ctaButtonLabel="Book a Bus"
      vehicles={BUS_VEHICLES}
      faqs={BUS_FAQS}
    />
  );
}

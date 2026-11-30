import TransportBookingPage, {
  VehicleOption,
} from "@/components/TransportBookingPage";

const BUS_VEHICLES: VehicleOption[] = [
  {
    id: "tempo-16",
    name: "Tempo Traveller (12–16 Seater)",
    seats: "12–16 Seats",
    luggage: "12 Bags",
    features: ["Full AC", "Push-Back", "120 km/hr"],
    rate: "Ideal for family outings, temple & weekend hill trips",
    rating: "4.9",
    image: "/images/old-site/tempo-traveller.jpg",
  },
  {
    id: "mini-bus-21",
    name: "Mini Bus (21 & 25 Seater)",
    seats: "21–25 Seats",
    luggage: "18 Bags",
    features: ["AC / Non-AC", "Push-Back", "Music System"],
    rate: "Popular for wedding guests & corporate offsites",
    rating: "4.9",
    image: "/images/old-site/bus-banner.png",
  },
  {
    id: "coach-35",
    name: "AC Tourist Bus (35 Seater)",
    seats: "35 Seats",
    luggage: "Large Bay",
    features: ["AC Coach", "Air Suspension", "PA Mic"],
    rate: "Built for school excursions & group holiday tours",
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
    q: "Do you provide buses for college industrial visits, temple tours, and weddings?",
    a: "Yes! We supply 12–16 seater Tempo Travellers, 21 & 25 seater Mini Buses, and 35–50 seater luxury coaches for colleges, temple tours, corporate offsites, and marriage functions.",
  },
  {
    q: "Are both AC and Non-AC tourist buses available?",
    a: "Yes, we offer both AC and Non-AC tourist coaches with push-back seating, music systems, and experienced highway drivers.",
  },
  {
    q: "What are your Tariff General Terms?",
    a: "Starting & closing km/hrs are calculated garage to garage. Usage beyond 7hrs & 12hrs is billed at 10hrs & 15hrs rates. Rates include fuel and driver; toll, parking, and entry fees are additional, and driver batta is on a calendar day basis.",
  },
];

export default function BusPage() {
  return (
    <TransportBookingPage
      mode="bus"
      eyebrow="SAFE • COMFORTABLE • ON TIME"
      heroTitle="Your Journey, Our Priority."
      heroSubtitle="Book spacious 12–16 seater Tempo Travellers, 21 & 25 seater Mini Buses, and 35–50 seater luxury tourist buses in Pondicherry for weddings, college tours, and temple trips."
      whyTitle="Travel Smarter with Anand Tourist Buses"
      whySubtitle="Spacious AC coaches, verified long-distance drivers, and transparent group tariffs from Heritage Town, Pondicherry."
      fleetTitle="Choose from Our Bus & Van Fleet"
      fleetSubtitle="Travel in style with our Tempo Travellers, Mini Buses (21 & 25 Seater), and 50-seater luxury tourist coaches."
      ctaBannerTitle="Book Your Tourist Bus in Minutes"
      ctaButtonLabel="Book a Bus"
      vehicles={BUS_VEHICLES}
      faqs={BUS_FAQS}
    />
  );
}
